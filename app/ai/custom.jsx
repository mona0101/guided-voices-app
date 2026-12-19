import React, { useState, useRef } from 'react';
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
  ScrollView,
  Animated,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function ActivityGuideScreen() {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [stepsVisible, setStepsVisible] = useState(false);
  const [selectedActivityType, setSelectedActivityType] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [filteredData, setFilteredData] = useState([
    { key: 'Story', value: 'Story' },
    { key: 'Fun games', value: 'Fun games' },
    { key: 'Vocabulary building', value: 'Vocabulary building' },
  ]);
  const [steps, setSteps] = useState([]); // State to store the generated steps
  const animatedHeight = useRef(new Animated.Value(0)).current;

  const slideDown = () => {
    setDropdownVisible(true);
    Animated.timing(animatedHeight, {
      toValue: 200, // Adjust height as needed
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const slideUp = () => {
    Animated.timing(animatedHeight, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setDropdownVisible(false));
  };

  const handleSelect = (value) => {
    setSelectedActivityType(value);
    slideUp();
  };

  const handleGeneratePress = async () => {
    if (!topic || !selectedActivityType) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch(`${SERVER_URL}/create_activity`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: topic,
          activity_type: selectedActivityType,
        }),
      });

      // Log the response for debugging
      console.log('Response status:', response.status);
      const responseText = await response.text();
      console.log('Response text:', responseText);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = JSON.parse(responseText);
      if (data.activity) {
        // Split the response into steps (assuming steps are separated by newlines)
        const stepsArray = data.activity.split('\n').filter(step => step.trim() !== '');
        setSteps(stepsArray); // Update the steps state
        setStepsVisible(true); // Show the steps container
      }
    } catch (error) {
      console.error('Error generating activity:', error);
      alert('Failed to generate activity. Please check the console for details.');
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
              

              {/* Title Container */}
              <View style={styles.titleContainer}>
                <Text style={styles.mainTitle}>Custom Activity{'\n'} Guide</Text>
              </View>

              {/* Input Section */}
              <View style={styles.inputContainer}>
                <Text style={styles.grayText}>
                  Enter the activity topic you'd like a {'\n'} step-by-step guide for to do with{'\n'} your child.
                </Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Topic..."
                  placeholderTextColor="#AAA"
                  value={topic}
                  onChangeText={setTopic}
                />
                <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Activity Type</Text>

                {/* Dropdown Picker */}
                <View style={styles.pickerContainer}>
                  <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => (dropdownVisible ? slideUp() : slideDown())}
                  >
                    <Text style={styles.dropdownButtonText}>
                      {selectedActivityType || 'Select an activity type...'}
                    </Text>
                    <MaterialIcons
                      name={dropdownVisible ? 'arrow-drop-up' : 'arrow-drop-down'}
                      size={24}
                      color="gray"
                    />
                  </TouchableOpacity>

                  {dropdownVisible && (
                    <Animated.View style={[styles.dropdownList, { maxHeight: animatedHeight }]}>
                      <ScrollView nestedScrollEnabled>
                        {filteredData.map((item) => (
                          <TouchableOpacity
                            key={item.key}
                            style={styles.dropdownItem}
                            onPress={() => handleSelect(item.value)}
                          >
                            <Text style={styles.dropdownItemText}>{item.value}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </Animated.View>
                  )}
                </View>

                {/* Generate Button */}
                <TouchableOpacity style={styles.generateButton} onPress={handleGeneratePress}>
                  <Text style={styles.generateButtonText}>Generate</Text>
                </TouchableOpacity>
              </View>

              {/* Steps Section */}
              {stepsVisible && (
                <View style={styles.stepsBox}>
                  <ScrollView>
                    {steps.map((step, index) => (
                      <Text key={index} style={styles.stepText}>
                        {step}
                      </Text>
                    ))}
                  </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
  },
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  backArrow: {
    padding: -10,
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
  inputContainer: {
    marginTop: height * 0.05,
    width: '100%',
    alignItems: 'center',
  },
  grayText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#808080',
    textAlign: 'center',
  },
  textInput: {
    backgroundColor: '#FFF',
    width: width * 0.8,
    paddingVertical: 12,
    borderRadius: 30,
    borderColor: '#CCC',
    borderWidth: 1,
    textAlign: 'center',
    marginBottom: 20,
  },
  pickerContainer: {
    width: width * 0.8,
    marginBottom: 15,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginTop: 20,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#000',
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 30,
    marginTop: 10,
    overflow: 'hidden',
    backgroundColor: '#ECEDF1',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEDF1',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
  },
  generateButton: {
    backgroundColor: '#FF8C00',
    width: width * 0.8,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateButtonText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: 'bold',
  },
  stepsBox: {
    backgroundColor: '#F0F4FF',
    borderRadius: 20,
    padding: 15,
    marginHorizontal: width * 0.05,
    elevation: 3,
    width: width * 0.9,
    maxHeight: height * 0.4, // Adjust height as needed
  },
  stepText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
});