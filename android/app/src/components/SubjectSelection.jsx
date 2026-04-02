import React, { useRef } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  Animated,
  Vibration
} from 'react-native';

const { width } = Dimensions.get('window');

const SubjectSelection = ({ route, navigation }) => {
  const selectedClass = route?.params?.selectedClass ?? 10;

  // Animation refs
  const backScale = useRef(new Animated.Value(1)).current;
  const cardScales = useRef(
    Array(10).fill().map(() => new Animated.Value(1))
  ).current;

  const getSubjectsForClass = (classNumber) => {
    if (classNumber >= 6 && classNumber <= 8) {
      return ['MATHS', 'SCIENCE', 'S.S.T', 'HINDI', 'ENGLISH'];
    } else if (classNumber >= 9 && classNumber <= 10) {
      return [
        'MATHS', 'HINDI', 'ENGLISH', 'BIOLOGY', 'CHEMISTRY', 'PHYSICS',
        'HISTORY', 'GEOGRAPHY', 'CIVICS', 'ECONOMICS'
      ];
    }
    return [];
  };

  
  

  // UPDATED: Navigate to Chapter screen with subject data
  const handleSubjectPress = (subject) => {
    console.log(`Navigating to chapters for: ${subject}`);
    navigation.navigate('ChapterSelection', {
      subject: subject,
      selectedClass: selectedClass,
     
      

      // Pass any additional data needed for chapter screen
    });
  };

  const subjects = getSubjectsForClass(selectedClass);



  const handleCardPressIn = (idx) => {
    Animated.spring(cardScales[idx], { 
      toValue: 0.96, 
      useNativeDriver: true,
      tension: 200,
      friction: 7
    }).start();
    Vibration.vibrate(13);
  };

  const handleCardPressOut = (idx) => {
    Animated.spring(cardScales[idx], { 
      toValue: 1, 
      useNativeDriver: true,
      tension: 200,
      friction: 7
    }).start();
  };

  return (
    <ImageBackground
      source={require('./gyanyatra.jpg')}
      style={styles.bg}
      resizeMode="cover"
    >
      <ScrollView>
      <SafeAreaView style={styles.main}>
    
        {/* Title */}
        <Text style={styles.title}>Select a Subject</Text>

        {/* UPDATED: Subjects Grid - Now navigates to Chapter screen */}
        <View style={styles.grid}>
          {subjects.map((subject, idx) => (
            <View key={subject} style={styles.cardWrapper}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.cardTouchable}
                onPress={() => handleSubjectPress(subject)}
                onPressIn={() => handleCardPressIn(idx)}
                onPressOut={() => handleCardPressOut(idx)}
                hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
              >
                <Animated.View
                  style={[
                    styles.card,
                    { transform: [{ scale: cardScales[idx] }] }
                  ]}
                >
                  <View style={styles.cardInner}>
                    <Text style={styles.subject}>{subject}</Text>
                  </View>
                </Animated.View>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  main: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingBottom: 50,
  },
  scrollView: {
  flex: 1,
  width: '100%',
},
scrollContainer: {
  flexGrow: 1,
  alignItems: 'center',
  paddingTop: 20,
  paddingBottom: 100, // Prevents content from being cut off at bottom
  paddingHorizontal: 20,
},
  header: {
    width: '100%',
    alignItems: 'flex-start',
    paddingTop: 18,
    paddingLeft: 20,
    zIndex: 1000,
  },
 
  title: {
    fontFamily: 'serif',
    marginTop: 150,
    marginBottom: 8,
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    textAlign: 'center',
    color: '#000000ff',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: 16,
    elevation: 3,
  },
  grid: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  cardWrapper: {
    marginBottom: 25,
    width: width * 0.7,
  },
  cardTouchable: {
    width: '100%',
  },
  card: {
    width: '100%',
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.97)',
    elevation: 7,
    shadowColor: '#276fbf',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
  },
  subject: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#000000ff',
    textTransform: 'uppercase',
    textShadowColor: '#b9dafe',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
});

export default SubjectSelection;
