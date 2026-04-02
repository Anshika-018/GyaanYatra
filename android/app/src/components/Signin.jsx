import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Signin = ({ route,navigation }) => {
  const [username, setUsername] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [usernameError, setUsernameError] = useState('');

  // Get the selectedClass from route params
  const selectedClass = route?.params?.selectedClass ?? 10;
  const userInfo = route?.params?.userInfo || {};

  // Regex for username validation: starts with letter or underscore, then alphanumeric and underscore only
  const usernameRegex = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

  const validateUsername = (text) => {
    if (!text) {
      setUsernameError('Username is required');
      return false;
    }
    
    if (text.length < 3) {
      setUsernameError('Username must be at least 3 characters');
      return false;
    }

    if (!usernameRegex.test(text)) {
      if (!/^[a-zA-Z_]/.test(text)) {
        setUsernameError('Username must start with a letter or underscore');
      } else {
        setUsernameError('Username can only contain letters, numbers, and underscores');
      }
      return false;
    }

    setUsernameError('');
    return true;
  };

  const handleUsernameChange = (text) => {
    // Filter out any invalid characters while typing
    const filteredText = text.replace(/[^a-zA-Z0-9_]/g, '');
    
    // If first character is not letter or underscore, don't allow it
    if (filteredText.length > 0 && !/^[a-zA-Z_]/.test(filteredText)) {
      return;
    }
    
    setUsername(filteredText);
    
    // Real-time validation
    if (filteredText.length > 0) {
      validateUsername(filteredText);
    } else {
      setUsernameError('');
    }
  };

  const handleSignIn = () => {
    const isUsernameValid = validateUsername(username);
    
    if (isUsernameValid) {
      console.log('Username:', username);
      console.log('Selected Class:', selectedClass);
      
      // Pass both username and selectedClass to SubjectSelection
      navigation.navigate('SubjectSelection', {
        selectedClass: selectedClass,
        userInfo: {
          ...userInfo,
          username: username
        }
      });
    }
  };

  const handleLoginPress = () => {
    // Navigate to login screen for existing accounts
    navigation.navigate('LoginScreen'); // Replace 'Login' with your actual login screen name
    console.log('Navigate to Login screen');
  };

  const isFormValid = username.length >= 3 && usernameRegex.test(username) && !usernameError;

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('../components/gyanyatra.jpg')} // Make sure to place the background image in your assets folder
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentContainer}>
            {/* Main Form Container */}
            <View style={styles.formContainer}>

                <View style={styles.classDisplay}>

              </View>
              
              {/* Username Input Section */}
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    isFocused && styles.textInputFocused,
                    usernameError && styles.textInputError
                  ]}
                  value={username}
                  onChangeText={handleUsernameChange}
                  placeholder="Enter your username"
                  placeholderTextColor="#888"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => {
                    setIsFocused(false);
                    if (username) {
                      validateUsername(username);
                    }
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  maxLength={20}
                />
                
                {/* Username Requirements */}
                <Text style={styles.requirementsText}>
                  Must start with letter or underscore. Only letters, numbers, and underscores allowed.
                </Text>
                
                {/* Error Message */}
                {usernameError ? (
                  <Text style={styles.errorText}>{usernameError}</Text>
                ) : null}
                
                {/* Success Indicator */}
                {username && !usernameError && username.length >= 3 ? (
                  <Text style={styles.successText}></Text>
                ) : null}
              </View>

              {/* Sign In Button */}
              <TouchableOpacity 
                style={[
                  styles.signInButton,
                  !isFormValid && styles.signInButtonDisabled
                ]} 
                onPress={handleSignIn}
                activeOpacity={0.8}
                disabled={!isFormValid}
              >
                <Text style={styles.signInButtonText}>Sign in</Text>
              </TouchableOpacity>

              {/* Login Link Section */}
              <View style={styles.loginSection}>
                <Text style={styles.loginPromptText}>
                  Already have an account?
                </Text>
                <TouchableOpacity 
                  onPress={handleLoginPress}
                  activeOpacity={0.7}
                  style={styles.loginButton}
                >
                  <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </ScrollView>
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
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 50,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  inputSection: {
    marginBottom: 32,
    
  },
  inputLabel: {
    fontFamily:'serif',
    
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000ff',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  textInput: {
    
    width: '100%',
    height: 52,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E8E8E8',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#2C3E50',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textInputFocused: {
    borderColor: '#4A9B8E',
    shadowColor: '#4A9B8E',
    shadowOpacity: 0.3,
  },
  textInputError: {
    borderColor: '#E74C3C',
    shadowColor: '#E74C3C',
    shadowOpacity: 0.3,
  },
  requirementsText: {
    fontSize: 15,
    color: '#000000ff',
    marginTop: 6,
    lineHeight: 16,
  },
  errorText: {
    fontSize: 13,
    color: '#E74C3C',
    marginTop: 6,
    fontWeight: '500',
  },
  successText: {
    fontSize: 13,
    color: '#27AE60',
    marginTop: 6,
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: '#4a9b8e',
   

    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    shadowColor: '#4A9B8E',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  signInButtonDisabled: {
    backgroundColor: '#4a9b8e',

    shadowOpacity: 0.1,
  },
  signInButtonText: {
    fontFamily:'serif',
    color: '#fff7f7ff',
    fontSize: 18,
    
    letterSpacing: 0.5,
  },
   loginButtonText: {
    fontFamily:'serif',
    fontSize: 18,
    
    color: '#257167ff',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
  },
  loginButton: {
    paddingVertical: 1,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  loginSection: {
    alignItems: 'center',
  },
  loginPromptText: {
    fontFamily:'serif',
    marginTop:25,
    fontSize: 18,
    color: '#000000ff',
    marginBottom: 3,
    textAlign: 'center',
  },
});

export default Signin;
