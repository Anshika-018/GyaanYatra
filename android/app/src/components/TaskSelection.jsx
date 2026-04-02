import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const ChapterScreen = ({ navigation }) => {
  const menuItems = [
    { id: 1, title: 'BOOKS', onPress: () => console.log('Books pressed') },
    { id: 2, title: 'NOTES', onPress: () => console.log('Notes pressed') },
    { id: 3, title: 'QUIZ', onPress: () => console.log('Quiz pressed') },
    { id: 4, title: 'SUBJECTIVE QUIZ', onPress: () => console.log('Subjective Quiz pressed') },
  ];

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <ImageBackground
        source={require('./gyanyatra.jpg')} // Use your background image path
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.overlay}>
          {/* Chapter Header */}
          <View style={styles.chapterHeader}>
            <Text style={styles.chapterTitle}>CHAPTER</Text>
          </View>

          {/* Menu Items */}
          <View style={styles.menuContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuButton}
                onPress={item.onPress}
                activeOpacity={0.8}
              >
                <Text style={styles.menuText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  backButton: {
    marginTop:40,
    marginLeft:20,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    backgroundColor: '#ffffffff',
    elevation: 5,
    shadowColor: '#276fbf',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },
  backArrow: {
    textAlign: 'center',          // Additional horizontal centering
    textAlignVertical: 'center',  // Additional vertical centering for Android
    includeFontPadding: false,    // Removes default font padding
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000ff',
    letterSpacing: 2,
    lineHeight: 20,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Slight overlay for better text readability
    paddingHorizontal: 20,
    paddingTop: StatusBar.currentHeight + 60 || 100,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop:120,
  },
  chapterHeader: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    letterSpacing: 1,
    fontFamily:'serif',
  },
  menuContainer: {
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
  },
  menuButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginVertical: 8,
    borderRadius: 8,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000ff',
    textAlign: 'center',
    letterSpacing: 0.5,

  },
});

export default ChapterScreen;
