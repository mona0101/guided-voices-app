import React, { useState } from 'react';
import { SERVER_URL } from '../../constants/config';
import {
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  View,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import axios from 'axios';

const { width, height } = Dimensions.get('window');

export default function PracticeScreen() {
  const router = useRouter();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Add loading state

  // Trigger image generation
  const generateImage = async () => {
    setIsLoading(true); // Show loading state
    try {
      const response = await axios.post(
        `${SERVER_URL}/generate-image`,
        { prompt: inputText }
      );

      const generatedImageUrl = response.data?.image_url;
      const revisedPrompt = response.data?.revised_prompt;

      if (generatedImageUrl && revisedPrompt) {
        router.push({
          pathname: '/ai/visualMic',
          params: { imageUrl: generatedImageUrl, revisedPrompt: revisedPrompt },
        });
      } else {
        console.error("Error: image_url or revised_prompt is missing in the response");
      }
    } catch (error) {
      console.error('Error generating image:', error);
      Alert.alert('Error', 'Failed to generate image. Please try again.');
    } finally {
      setIsLoading(false); // Hide loading state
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
          <View style={styles.container}>
            {/* Top Bar */}
            <View style={styles.topBar}>
              <TouchableOpacity style={styles.backArrow} onPress={() => router.back()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
              </TouchableOpacity>
            </View>

            {/* Title Container */}
            <View style={styles.titleContainer}>
              <Text style={styles.mainTitle}>Visual Learning</Text>
            </View>

            {/* Content Section */}
            <View style={styles.contentContainer}>
              {/* Description */}
              <Text style={styles.grayText}>
                Describe or name the image you'd like to show your child to {'\n'}help them learn.
              </Text>

              {/* Input */}
              <TextInput
                style={styles.inputContainer}
                placeholder="Type (Optional)"
                placeholderTextColor="#AAA"
                value={inputText}
                onChangeText={setInputText}
                returnKeyType="done"
              />

              {/* Generate Button */}
              <TouchableOpacity
                style={[styles.startButton, isLoading && styles.disabledButton]} // Apply disabled style
                onPress={generateImage}
                disabled={isLoading} // Disable button while loading
              >
                <Text style={styles.startButtonText}>Start Practice</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  container: {
    flex: 1,
    paddingHorizontal: width * 0.05,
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
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: height * 0.22,
  },
  grayText: {
    fontSize: 20,
    color: '#808080',
    textAlign: 'center',
    marginBottom: height * 0.03,
    lineHeight: 20,
  },
  inputContainer: {
    backgroundColor: '#F5F5F5',
    width: width * 0.8,
    height: height * 0.06,
    borderRadius: 30,
    paddingHorizontal: 15,
    borderColor: '#CCC',
    borderWidth: 1,
    textAlign: 'left',
    marginBottom: height * 0.17,
  },
  startButton: {
    backgroundColor: '#FF9500',
    width: width * 0.8,
    height: height * 0.06,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc', // Change button color when disabled
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});