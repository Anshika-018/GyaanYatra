import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

const Dashboard = ({ navigation, route }) => {
  // Get user data from navigation params (passed from signup/login)
  const { userName, userClass } = route.params || { 
    userName: 'Student Name', 
    userClass: 'Class 10' 
  };

  const handleSubjectSelection = () => {
    // Navigate to subject selection screen based on user's class
    navigation.navigate('SubjectSelection', { 
      userClass: userClass,
      userName: userName 
    });
  };

  const handleProgress = () => {
    // Navigate to progress screen (to be implemented)
    navigation.navigate('Progress', { 
      userName: userName,
      userClass: userClass 
    });
  };

  const handleSettings = () => {
    // Navigate to settings screen (to be implemented)
    navigation.navigate('Settings', { 
      userName: userName,
      userClass: userClass 
    });
  };

  const handleLogout = () => {
    // Navigate back to signup page
    navigation.reset({
      index: 0,
      routes: [{ name: 'Signup' }],
    });
  };

  return (
    <ImageBackground
      source={require('./assets/background_books.jpg')} // Your background image
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>GYAANYATRA</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <Text style={styles.profileLabel}>Name:</Text>
            <View style={styles.inputField}>
              <Text style={styles.inputText}>{userName}</Text>
            </View>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileLabel}>Class:</Text>
            <View style={styles.inputField}>
              <Text style={styles.inputText}>{userClass}</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Navigation Icons */}
        <View style={styles.iconContainer}>
          <View style={styles.iconRow}>
            {/* Subject Selection */}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleSubjectSelection}
            >
              <View style={styles.iconWrapper}>
                <Icon name="school" size={30} color="#2c5aa0" />
              </View>
              <Text style={styles.iconLabel}>Subjects</Text>
            </TouchableOpacity>

            {/* Progress */}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleProgress}
            >
              <View style={styles.iconWrapper}>
                <Icon name="trending-up" size={30} color="#2c5aa0" />
              </View>
              <Text style={styles.iconLabel}>Progress</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.iconRow}>
            {/* Settings */}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleSettings}
            >
              <View style={styles.iconWrapper}>
                <Icon name="settings" size={30} color="#2c5aa0" />
              </View>
              <Text style={styles.iconLabel}>Settings</Text>
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleLogout}
            >
              <View style={styles.iconWrapper}>
                <Icon name="exit-to-app" size={30} color="#2c5aa0" />
              </View>
              <Text style={styles.iconLabel}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c5aa0',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  profileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 25,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  profileInfo: {
    marginBottom: 20,
  },
  profileLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c5aa0',
    marginBottom: 8,
  },
  inputField: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  inputText: {
    fontSize: 16,
    color: '#495057',
    fontWeight: '500',
  },
  editButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignSelf: 'center',
    marginTop: 10,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
  },
  iconWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  iconLabel: {
    color: '#2c5aa0',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
});

export default Dashboard;
