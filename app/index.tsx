import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Image,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter
import { Ionicons } from '@expo/vector-icons'; // Import Ionicons for password visibility toggle

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false); // State to track 'Remember Me' checkbox
  const [secureText, setSecureText] = useState(true); // State to toggle password visibility
  const router = useRouter(); // Initialize the router

  const { width, height } = Dimensions.get('window');

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo.png')}
            style={[styles.logo, { width: width * 0.8, height: height * 0.4 }]}
          />
        </View>
        <Text style={styles.title}>GuidedVoices</Text>
        {/* Input Fields Section */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { width: width * 0.8 }]}
            placeholder="Email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, { width: width * 0.8 }]}
              placeholder="Password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secureText}
            />
            <TouchableOpacity
              style={styles.passwordIcon}
              onPress={() => setSecureText(!secureText)} // Toggle password visibility
            >
              <Ionicons
                name={secureText ? 'eye-off' : 'eye'}
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Remember Me Checkbox */}
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setRememberMe(!rememberMe)} // Toggle 'Remember Me'
          >
            <View
              style={[styles.checkboxBox, rememberMe && styles.checkboxChecked]}
            />
            <Text style={styles.checkboxText}>Remember Me</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, { width: width * 0.8}]}
          onPress={() => router.push('/ai/chat')} // Navigate to the chat page
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={[styles.button, styles.signUpButton, { width: width * 0.8 }]} // Apply custom styles for Sign Up
          onPress={() => router.push('/auth/types')} // Navigate to the Sign Up page
        >
          <Text style={[styles.buttonText, styles.signUpButtonText]}>Sign Up</Text>
        </TouchableOpacity>

        {/* Forgot Password Link */}
        <TouchableOpacity
          style={styles.forgotPasswordContainer}
          //onPress={() => router.push('/forgot-password')} // Navigate to Forgot Password page
        >
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    resizeMode: 'contain',
  },
  inputContainer: {
    marginBottom: 15,
    alignItems: 'center',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
  },
  title: {
    fontSize: 35, // Adjust size as needed
    fontWeight: 'bold', // Bold text
    color: '#333', // Adjust color if needed
    textAlign: 'center', // Center the text
    marginTop:-90, // Move title up
    marginEnd: 20, // Add space between title and email input field
    marginBottom:50,
  
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  passwordIcon: {
    position: 'absolute',
    right: 10,
  },
  checkboxContainer: {
    marginBottom: 20,
    alignItems: 'flex-start', // Align checkbox to the left
    width: '80%', // Adjust width as needed
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: '#DCDEE1',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#3651D4',
  },
  checkboxText: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    
    backgroundColor: '#3651D4',
    padding: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 5,
    
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  signUpButton: {
    backgroundColor: '#fff', // White background
    borderWidth: 1, // Black border
    borderColor: '#BDBFC1', // Black border color
    elevation: 0, // Remove shadow
  },
  signUpButtonText: {
    color: '#000', // Black text color
  },
  forgotPasswordContainer: {
    marginTop: 15,
  },
  forgotPasswordText: {
    fontSize: 16,
    color: '#3651D4',
    fontWeight: '500',
  },
});
