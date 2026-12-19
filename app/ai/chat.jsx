import React, { useState } from 'react';
import { SERVER_URL } from '../../constants/config';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

const serverUrl = SERVER_URL;

const MiddleButtons = ({ onButtonPress }) => {
  const buttons = [
    { id: 1, text: 'How can I encourage my child to communicate more?' },
    { id: 2, text: 'What should I do if my child gets frustrated when speaking?' },
    { id: 3, text: 'How can I help my child use words\n they already know?' },
    { id: 4, text: 'What’s the best way to respond if \nmy child stutters?' },
  ];

  return (
    <View style={styles.middleButtonsContainer}>
      {/* Add the title "Frequently Asked Questions" */}
      <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
      {buttons.map((button) => (
        <TouchableOpacity
          key={button.id}
          style={styles.middleButton}
          onPress={() => onButtonPress(button.text)}
        >
          <Text style={styles.middleButtonText}>{button.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function App() {
  const [userInput, setUserInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [error, setError] = useState('');
  const [showMessage, setShowMessage] = useState(true);
  const router = useRouter();

  // Unique user ID (can be generated or retrieved from a session)
  const userId = "default_user";

  const handleAsk = async () => {
    if (!userInput.trim()) return;

    const newMessages = [...chatMessages, { role: 'user', content: userInput }];
    setChatMessages(newMessages);
    setUserInput('');
    setShowMessage(false);

    try {
      console.log("Sending request to backend...");
      const res = await axios.post(`${serverUrl}/ask`, { 
        user_input: userInput,
        user_id: userId,  // Include the user ID in the request
      });
      console.log("Response received:", res.data);
      const botResponse = res.data.response;
      setChatMessages([...newMessages, { role: 'bot', content: botResponse }]);
      setError('');
    } catch (error) {
      console.error("Error during request:", error);
      setError('There was an error with your request.');
    }
  };

  const handleMicPress = () => {
    console.log('Mic button pressed!');
  };

  const handlePlayPress = (text) => {
    console.log(`Play text: ${text}`);
  };

  const handleMiddleButtonPress = (text) => {
    setUserInput(text);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* Top Bar */}
            <View style={styles.topBar}>
              <TouchableOpacity style={styles.menuButton}>
                <Text style={styles.menuIcon}>☰</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('ai/activity')}>
                <Image source={require('../../assets/images/puzzle.png')} style={styles.logoImage} />
              </TouchableOpacity>
            </View>

            {/* Scrollable Content */}
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              keyboardShouldPersistTaps="handled"
            >
              {/* Middle Buttons */}
              {showMessage && <MiddleButtons onButtonPress={handleMiddleButtonPress} />}

              {/* Chat Messages */}
              <View style={styles.chatContainer}>
                {chatMessages.map((message, index) => (
                  <View
                    key={index}
                    style={[
                      styles.messageBubble,
                      message.role === 'user' ? styles.userBubble : styles.botBubble,
                    ]}
                  >
                    {message.role === 'bot' && (
                      <TouchableOpacity
                        style={styles.loudspeakerIconWrapper}
                        onPress={() => handlePlayPress(message.content)}
                      >
                        <MaterialCommunityIcons name="volume-high" size={24} color="#3651D4" />
                      </TouchableOpacity>
                    )}
                    <Text style={styles.messageText}>{message.content}</Text>
                  </View>
                ))}
                {error && <Text style={styles.errorText}>{error}</Text>}
              </View>
            </ScrollView>

            {/* Input Field */}
            <View style={styles.inputArea}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[styles.inputField, { height: Math.max(height * 0.05, userInput.length > 50 ? height * 0.1 : height * 0.05) }]}
                  placeholder="Ask your AI speech therapist"
                  value={userInput}
                  onChangeText={setUserInput}
                  onSubmitEditing={handleAsk}
                  multiline={true}
                  textAlignVertical="top"
                  placeholderTextColor="#BDBFC1"
                />
                <TouchableOpacity onPress={handleMicPress} style={styles.iconWrapper}>
                  <Image source={require('../../assets/images/small blue mic.png')} style={styles.icon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleAsk} style={styles.iconWrapper}>
                  <Image source={require('../../assets/images/small blue arrow.png')} style={styles.icon} />
                </TouchableOpacity>
              </View>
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
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: width * 0.04,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  menuButton: {
    padding: width * 0.02,
  },
  menuIcon: {
    fontSize: width * 0.08,
    color: '#333',
  },
  logoImage: {
    width: width * 0.1,
    height: width * 0.1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  chatContainer: {
    flex: 1,
    padding: width * 0.05,
  },
  messageBubble: {
    maxWidth: '100%', // Take full width of the screen
    marginVertical: height * 0.01,
    padding: width * 0.04,
    borderRadius: 30,
    position: 'relative',
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#BEC9FF',
    maxWidth: '80%', // User bubble takes only half the screen width
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    width: '100%', // Bot bubble takes full width of the screen
  },
  messageText: {
    fontSize: width * 0.04,
    color: '#000',
    lineHeight: height * 0.03, // Add line height for better readability
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginVertical: height * 0.01,
  },
  inputArea: {
    padding: width * 0.03,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#fff',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: width * 0.05,
    backgroundColor: '#fff',
    paddingHorizontal: width * 0.03,
  },
  inputField: {
    flex: 1,
    paddingHorizontal: width * 0.02,
    fontSize: width * 0.04,
  },
  iconWrapper: {
    paddingHorizontal: width * 0.01,
  },
  icon: {
    width: width * 0.072,
    height: width * 0.072,
  },
  loudspeakerIconWrapper: {
    position: 'absolute',
    top: -25,
    left: 12,
  },
  middleButtonsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  faqTitle: {
    fontSize: width * 0.05,
    color: '#63676E',
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  middleButton: {
    backgroundColor: '#ECEEF1',
    padding: 15,
    borderRadius: 50,
    marginVertical: height * 0.01,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleButtonText: {
    fontSize: width * 0.04,
    color: '#000',
    textAlign: 'center',
  },
});