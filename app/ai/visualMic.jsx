import React, { useEffect, useState } from 'react';
import { SERVER_URL } from '../../constants/config';
import {
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  View,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Audio } from 'expo-av';
import axios from 'axios';

const { width, height } = Dimensions.get('window');

export default function VisualMicScreen() {
  const router = useRouter();
  const { imageUrl, revisedPrompt, imageDescription } = useLocalSearchParams();
  const [imageUri, setImageUri] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(true); // Add image loading state
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [sound, setSound] = useState(null);
  const [recordedUri, setRecordedUri] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [comparisonResult, setComparisonResult] = useState(null);

  useEffect(() => {
    console.log('Received imageUrl:', imageUrl);
    if (imageUrl) {
      setImageUri(imageUrl);
      setIsImageLoading(false); // Image is ready
    }
  }, [imageUrl]);

  const startRecording = async () => {
    try {
      console.log('Requesting permissions..');
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      console.log('Starting recording..');

      // Custom recording options for WAV format
      const recordingOptions = {
        android: {
          extension: '.wav',
          outputFormat: Audio.RECORDING_OPTION_ANDROID_OUTPUT_FORMAT_PCM,
          audioEncoder: Audio.RECORDING_OPTION_ANDROID_AUDIO_ENCODER_PCM,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 16,
        },
        ios: {
          extension: '.wav',
          outputFormat: Audio.RECORDING_OPTION_IOS_OUTPUT_FORMAT_LINEARPCM,
          audioQuality: Audio.RECORDING_OPTION_IOS_AUDIO_QUALITY_HIGH,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 16,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
      };

      const { recording } = await Audio.Recording.createAsync(recordingOptions);
      setRecording(recording);
      setIsRecording(true);
      console.log('Recording started');
    } catch (err) {
      console.error('Failed to start recording', err);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  const stopRecording = async () => {
    console.log('Stopping recording..');
    setRecording(undefined);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    console.log('Recording stopped and stored at', uri);
    setIsRecording(false);
    setRecordedUri(uri);

    // Send the recording and description to the Flask backend
    await uploadRecording(uri);

    // Load the sound
    const { sound } = await recording.createNewLoadedSoundAsync();
    setSound(sound);
  };

  const uploadRecording = async (uri) => {
    try {
      // Create a FormData object
      const formData = new FormData();
      formData.append('file', {
        uri: uri,
        name: 'recorded.wav',
        type: 'audio/wav',
      });
      formData.append('description', imageDescription); // Use imageDescription instead of revisedPrompt

      // Send the file and description to the Flask backend
      const response = await axios.post(
        `${SERVER_URL}/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log('Recording and description uploaded:', response.data);
      Alert.alert('Success', 'Recording uploaded successfully!');
    } catch (err) {
      console.error('Failed to upload recording and description', err);
      Alert.alert('Error', 'Failed to upload recording. Please try again.');
    }
  };

  const playSound = async () => {
    console.log('Playing sound');
    await sound.playAsync();
  };

  const analyzeRecording = async () => {
    try {
      setIsLoading(true); // Show loading indicator

      // Call the backend to get the comparison result
      const response = await axios.post(
        `${SERVER_URL}/analyze`
      );

      console.log('Comparison result:', response.data);
      setComparisonResult(response.data.comparison_prompt); // Set the comparison result
      Alert.alert('Success', 'Recording analyzed successfully!');
    } catch (err) {
      console.error('Failed to analyze recording', err);
      Alert.alert('Error', 'Failed to analyze recording. Please try again.');
    } finally {
      setIsLoading(false); // Hide loading indicator
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
              {/* Top Bar */}
              <View style={styles.topBar}>
                <TouchableOpacity style={styles.backArrow} onPress={() => router.back()}>
                  <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>
              </View>

              {/* Title */}
              <View style={styles.titleContainer}>
                <Text style={styles.mainTitle}>Visual Learning</Text>
              </View>

              {/* Display Image */}
              {isImageLoading ? (
                <ActivityIndicator size="large" color="#FF9500" /> // Show loading indicator
              ) : imageUri ? (
                <Image
                  source={{ uri: imageUri }}
                  style={styles.image}
                  onLoadEnd={() => setIsImageLoading(false)} // Hide loading indicator when image is loaded
                />
              ) : (
                <Text style={styles.placeholderText}>No image generated yet.</Text>
              )}

              {/* Microphone Button */}
              <View style={styles.micButtonContainer}>
                <TouchableOpacity
                  style={styles.micButton}
                  onPress={isRecording ? stopRecording : startRecording}
                >
                  <MaterialIcons name={isRecording ? 'stop' : 'mic'} size={40} color="white" />
                </TouchableOpacity>
              </View>

              {/* Play Button */}
              {sound && (
                <TouchableOpacity style={styles.playButton} onPress={playSound}>
                  <Text style={styles.playButtonText}>Play Recording</Text>
                </TouchableOpacity>
              )}

              {/* Analyze Button */}
              <TouchableOpacity style={styles.analyzeButton} onPress={analyzeRecording}>
                <Text style={styles.analyzeButtonText}>Analyze</Text>
              </TouchableOpacity>

              {/* Loading Indicator */}
              {isLoading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#FF9500" />
                  <Text style={styles.loadingText}>Processing...</Text>
                </View>
              )}

              {/* Display Feedback */}
              {feedback && (
                <View style={styles.feedbackContainer}>
                  <Text style={styles.feedbackText}>Feedback: {feedback}</Text>
                </View>
              )}

              {/* Display Comparison Result */}
              {comparisonResult && (
                <View style={styles.comparisonContainer}>
                  <Text style={styles.comparisonText}>Comparison Result: {'\n'}{comparisonResult}</Text>
                </View>
              )}
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: width * 0.05,
    paddingBottom: 20,
  },
  topBar: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  backArrow: {
    padding: 10,
  },
  titleContainer: {
    marginTop: height * 0.05,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#292B2E',
    textAlign: 'center',
  },
  image: {
    width: width * 0.8,
    height: height * 0.4,
    borderRadius: 40,
    marginTop: height * 0.05,
    alignSelf: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: '#808080',
    textAlign: 'center',
    marginTop: height * 0.05,
  },
  micButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micButton: {
    backgroundColor: '#FF9500',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  playButton: {
    backgroundColor: '#fff',
    width: width * 0.8,
    height: height * 0.06,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
    marginTop: 20,
    borderWidth: 1, // Add border width
    borderColor: 'gray', // Set border color to gray
  },
  playButtonText: {
    color: '#000', // Fixed color value
    fontSize: 20,
    fontWeight: 'bold',
  },
  analyzeButton: {
    backgroundColor: '#FF9500',
    width: width * 0.8,
    height: height * 0.06,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  analyzeButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#FF9500',
    marginTop: 10,
  },
  feedbackContainer: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: width * 0.8,
    alignSelf: 'center',
  },
  feedbackText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  comparisonContainer: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: width * 0.8,
    alignSelf: 'center',
  },
  comparisonText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
  },
});