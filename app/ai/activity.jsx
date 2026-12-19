import React from 'react';
import {
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  View,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function PracticeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('ai/chat')}>
          <Image
            source={require('../../assets/images/bot.png')}
            style={styles.logoImage}
          />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>What will you practice today?</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('ai/visulalStart')}
        >
          <Text style={styles.buttonText}>Visual learning</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
         // onPress={() => router.push('/practice/pronunciation')}
        >
          <Text style={styles.buttonText}>Pronunciation Practice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
        //  onPress={() => router.push('/practice/sound-matching')}
        >
          <Text style={styles.buttonText}>Sentence Formation </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.customButton]}
         onPress={() => router.push('/ai/custom')}
        >
          <Text style={[styles.buttonText, styles.customButtonText]}>
          Custom Activity Guide
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    marginTop: -height * 0.05, // Moves content slightly upwards
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: height * 0.04,
    color: '#2E3A59',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FFF',
    width: width * 0.8,
    paddingVertical: height * 0.02,
    borderRadius: width * 0.1,
    alignItems: 'center',
    marginVertical: height * 0.015,
    borderColor: '#CCC',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: width * 0.045,
    color: '#2E3A59',
    fontWeight: 'bold',
  },
  customButton: {
    borderColor: '#FF8C00',
    borderWidth: 2, // Orange border stands out
  },
  customButtonText: {
    color: '#FF8C00',
  },
});
