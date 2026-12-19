import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  useWindowDimensions,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [childAge, setChildAge] = useState(7);
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.content}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backArrow}
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back-ios" size={24} color="black" />
          </TouchableOpacity>

          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={[styles.logo, { width: width * 0.8, height: height * 0.4 }]}
            />
            <Text style={styles.title}>GuidedVoices</Text>
            <Text style={styles.logoText}>Parent</Text>
          </View>

          {/* Input Fields Section */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { width: width * 0.8 }]}
              placeholder="Name"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={[styles.input, { width: width * 0.8 }]}
              placeholder="Email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <TextInput
              style={[styles.input, { width: width * 0.8 }]}
              placeholder="Password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {/* Child Age Field */}
            <Text style={styles.childAgeLabel}>Child’s Age</Text>
            <View style={styles.childAgeContainer}>
              <TouchableOpacity
                style={styles.ageButton}
                onPress={() => setChildAge(Math.max(0, childAge - 1))}
              >
                <Text style={styles.ageButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.childAgeText}>{childAge}</Text>
              <TouchableOpacity
                style={styles.ageButton}
                onPress={() => setChildAge(Math.min(18, childAge + 1))}
              >
                <Text style={styles.ageButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            style={[styles.button, { width: width * 0.8 }]}
            onPress={() => router.push('auth/parentInfo')}
          >
            <Text style={[styles.buttonText, { fontSize: width * 0.05 }]}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 10,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  backArrow: {
    position: 'absolute',
    top: 50,
    left: 10,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  logo: {
    resizeMode: 'contain',
  },
  logoText: {
    marginTop: 5,
    fontSize: 24,
    fontWeight: 'bold',
    color: 'gray',
  },
  inputContainer: {
    alignItems: 'center',
    marginTop: -15,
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
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: -85,
    marginBottom: 50,
  },
  childAgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  ageButton: {
    backgroundColor: '#fff',
    borderRadius: 50,
    width: 90,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  ageButtonText: {
    color: '#333',
    fontSize: 24,
    fontWeight: 'bold',
  },
  childAgeText: {
    fontSize: 18,
    marginHorizontal: 10,
    color: '#333',
  },
  childAgeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  button: {
    backgroundColor: '#3651D4',
    padding: 12,
    borderRadius: 50,
    alignItems: 'center',
    marginVertical: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
