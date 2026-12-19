import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter for navigation
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Import Ionicons

export default function SecondPage() {
  const [selectedChallenges, setSelectedChallenges] = useState([]);
  const [selectedComfortablePlaces, setSelectedComfortablePlaces] = useState([]);
  const [difficultSounds, setDifficultSounds] = useState('');
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [selectedHearingDifficulties, setSelectedHearingDifficulties] = useState('');
  const [showChallenges, setShowChallenges] = useState(false); // State for challenges visibility
  const [showComfortableOptions, setShowComfortableOptions] = useState(false); // State for toggling the visibility
  const [showDifficultSounds, setShowDifficultSounds] = useState(false); // State for difficult sounds visibility
  const [showActivities, setShowActivities] = useState(false); // State for activities visibility
  const [showHearingDifficulties, setShowHearingDifficulties] = useState(false); // State for hearing difficulties visibility
  const [optionalInputChallenges, setOptionalInputChallenges] = useState(''); // Optional input for challenges
  const [optionalInputComfortable, setOptionalInputComfortable] = useState(''); // Optional input for comfortable place
  const [optionalInputDifficult, setOptionalInputDifficult] = useState(''); // Optional input for difficult sounds
  const [optionalInputActivities, setOptionalInputActivities] = useState(''); // Optional input for activities

  const router = useRouter(); // Initialize the router

  const challenges = [
    'Autism',
    'Down syndrome',
    'Articulation issues',
    'Limited vocabulary',
    'Stuttering',
    'Difficulty forming sentences',
    'Social communication challenges',
    'Comprehension difficulties',
  ];

  const comfortablePlaces = ['2 words only ("Eat apple")', '3 words ("The boy ate")', 'more than 3 words ("The small boy ate\n the red apple").', 'The child cannot arrange words into\n a meaningful sentence yet.'];

  const activities = ['Animals', 'Sports', 'Nature', 'School-related topics'];

  const hearingDifficultiesOptions = ['No difficulties', 'Sometimes has difficulty', 'Often has difficulty', 'No response'];

  const handleCheckboxToggle = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.safeArea}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollView}>
        {/* Top Bar with Back Button */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backArrow} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back-ios" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <Text style={[styles.title, { textAlign: 'left' }]}>
            Let’s Personalize{'\n'}Games for Your Child!
          </Text>
        </View>

        {/* Question 1: Challenges Section */}
        <Text style={styles.sectionTitle}>
          1. What specific challenges does your child face?
          <TouchableOpacity onPress={() => setShowChallenges(prev => !prev)}>
            <Ionicons
              name={showChallenges ? 'chevron-up' : 'chevron-down'} // Icon change based on visibility
              size={20}
              color="#3651D4"
              style={styles.toggleIcon}
            />
          </TouchableOpacity>
        </Text>

        {showChallenges && (
          <View style={styles.checkboxContainer}>
            {challenges.map((challenge, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checkboxRow}
                onPress={() =>
                  handleCheckboxToggle(selectedChallenges, setSelectedChallenges, challenge)
                }
              >
                <View
                  style={[
                    styles.checkbox,
                    selectedChallenges.includes(challenge) && styles.checkboxSelected,
                  ]}
                />
                <Text style={styles.checkboxText}>{challenge}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {showChallenges && (
          <TextInput
            style={styles.input}
            placeholder="Optional: Please add more challenges"
            placeholderTextColor="#999"
            value={optionalInputChallenges}
            onChangeText={setOptionalInputChallenges}
          />
        )}

        {/* Question 2: Comfortable Speaking Section */}
        <Text style={styles.sectionTitle}>
          2. How many words can the child arrange correctly to form a meaningful sentence?
          <TouchableOpacity onPress={() => setShowComfortableOptions(prev => !prev)}>
            <Ionicons
              name={showComfortableOptions ? 'chevron-up' : 'chevron-down'} // Icon change based on visibility
              size={20}
              color="#3651D4"
              style={styles.toggleIcon}
            />
          </TouchableOpacity>
        </Text>

        {showComfortableOptions && (
          <View style={styles.checkboxContainer}>
            {comfortablePlaces.map((place, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checkboxRow}
                onPress={() =>
                  handleCheckboxToggle(selectedComfortablePlaces, setSelectedComfortablePlaces, place)
                }
              >
                <View
                  style={[
                    styles.checkbox,
                    selectedComfortablePlaces.includes(place) && styles.checkboxSelected,
                  ]}
                />
                <Text style={styles.checkboxText}>{place}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {showComfortableOptions && (
          <TextInput
            style={styles.input}
            placeholder="Optional: Add more details"
            placeholderTextColor="#999"
            value={optionalInputComfortable}
            onChangeText={setOptionalInputComfortable}
          />
        )}

        {/* Question 3: Difficult Sounds Section */}
        <Text style={styles.sectionTitle}>
          3. Are there specific sounds or words your child finds difficult to pronounce?
          <TouchableOpacity onPress={() => setShowDifficultSounds(prev => !prev)}>
            <Ionicons
              name={showDifficultSounds ? 'chevron-up' : 'chevron-down'} // Icon change based on visibility
              size={20}
              color="#3651D4"
              style={styles.toggleIcon}
            />
          </TouchableOpacity>
        </Text>

        {showDifficultSounds && (
          <TextInput
            style={styles.input}
            placeholder="Type here..."
            placeholderTextColor="#999"
            value={difficultSounds}
            onChangeText={setDifficultSounds}
          />
        )}

        {/* Question 4: Activities Section */}
        <Text style={styles.sectionTitle}>
          4. What topics or activities does your child enjoy?
          <TouchableOpacity onPress={() => setShowActivities(prev => !prev)}>
            <Ionicons
              name={showActivities ? 'chevron-up' : 'chevron-down'} // Icon change based on visibility
              size={20}
              color="#3651D4"
              style={styles.toggleIcon}
            />
          </TouchableOpacity>
        </Text>

        {showActivities && (
          <View style={styles.checkboxContainer}>
            {activities.map((activity, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checkboxRow}
                onPress={() =>
                  handleCheckboxToggle(selectedActivities, setSelectedActivities, activity)
                }
              >
                <View
                  style={[
                    styles.checkbox,
                    selectedActivities.includes(activity) && styles.checkboxSelected,
                  ]}
                />
                <Text style={styles.checkboxText}>{activity}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {showActivities && (
          <TextInput
            style={styles.input}
            placeholder="Optional: Add more activities"
            placeholderTextColor="#999"
            value={optionalInputActivities}
            onChangeText={setOptionalInputActivities}
          />
        )}

        {/* Question 5: Hearing Difficulties Section */}
        <Text style={styles.sectionTitle}>
          5. Does the child show any signs of hearing difficulties?
          <TouchableOpacity onPress={() => setShowHearingDifficulties(prev => !prev)}>
            <Ionicons
              name={showHearingDifficulties ? 'chevron-up' : 'chevron-down'} // Icon change based on visibility
              size={20}
              color="#3651D4"
              style={styles.toggleIcon}
            />
          </TouchableOpacity>
        </Text>

        {showHearingDifficulties && (
          <View style={styles.checkboxContainer}>
            {hearingDifficultiesOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checkboxRow}
                onPress={() => setSelectedHearingDifficulties(option)}
              >
                <View
                  style={[
                    styles.checkbox,
                    selectedHearingDifficulties === option && styles.checkboxSelected,
                  ]}
                />
                <Text style={styles.checkboxText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Done Button */}
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => {
            router.push('../ai/chat'); // Replace with your desired route
          }}
        >
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    paddingBottom: height * 0.03,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: width * 0.05,
    paddingTop: height * 0.07,
    backgroundColor: '#fff',
  },
  backArrow: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 1,
  },
  header: {
    alignItems: 'center',
    marginVertical: height * 0.06,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#black',
  },
  sectionTitle: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#555',
    marginLeft: width * 0.05,
    marginTop: height * 0.02,
  },
  checkboxContainer: {
    marginLeft: width * 0.05,
    marginTop: height * 0.02,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: height * 0.01,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#888',
    borderRadius: 5,
    marginRight: 10,
  },
  checkboxSelected: {
    backgroundColor: '#3651D4',
  },
  checkboxText: {
    fontSize: width * 0.04,
    color: '#333',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    fontSize: width * 0.04,
    marginBottom: height * 0.02,
    marginLeft: width * 0.05,
    marginRight: width * 0.05,
    marginTop: width * 0.04,
  },
  doneButton: {
    backgroundColor: '#3651D4',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.8,
    alignSelf: 'center',
    marginVertical: 75,
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});