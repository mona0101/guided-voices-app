import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function WelcomePage() {
  const router = useRouter();
  const { width, height } = Dimensions.get('window');

  return (
    <View style={styles.container}>
      {/* Back Arrow */}
      <TouchableOpacity style={styles.backArrow} onPress={() => router.back()}>
        <MaterialIcons name="arrow-back-ios" size={24} color="black" />
      </TouchableOpacity>

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/images/logo.png')} // Adjust this path to your logo's location
          style={[styles.logo, { width: width * 0.8, height: height * 0.4 }]}
        />
      </View>
    <Text style={styles.title}>GuidedVoices</Text>
      {/* Welcome Text Section */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Welcome! Who are you?</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { width: width * 0.85 }]} // Increased button width
          onPress={() => router.push('../../auth/parentSignup')} // Navigate to Parent Signup
        >
          <Text style={styles.buttonText}>I am a Parent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { width: width * 0.85 }]} // Increased button width
        //  onPress={() => router.push('../../auth/therapistSignup')} // Navigate to Therapist Signup
        >
          <Text style={styles.buttonText}>I am a Teacher from a Center</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { width: width * 0.85 }]} // Increased button width
         // onPress={() => router.push('../../auth/centerSignup')} // Navigate to Center Signup
        >
          <Text style={styles.buttonText}>I am a Therapist</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start', // Start content from the top
    padding: 20,
  },
  backArrow: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  logo: {
    resizeMode: 'contain', // Keep the logo in its aspect ratio
  },
  title: {
    fontSize: 35, // Adjust size as needed
    fontWeight: 'bold', // Bold text
    color: '#333', // Adjust color if needed
    textAlign: 'center', // Center the text
    marginTop:-105, // Move title up
    marginEnd: 22, // Add space between title and email input field
    marginBottom:50,
  
  },
  welcomeContainer: {
    marginTop: 10, // Space between the logo and the welcome text
    alignItems: 'center', // Center the text horizontally
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 30, // Space between welcome text and buttons
    width: '100%',
    alignItems: 'center', // Center buttons horizontally
  },
  button: {
    backgroundColor: '#ffff',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#BDBFC1',
  },
  buttonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
});
