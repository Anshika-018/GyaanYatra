// import React from 'react';
// import Signup from './android/app/src/components/Signup';
// export default function App() {
//   return (
//     <Signup />
//   );
// }

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Signup from './android/app/src/components/Signup';
import Signin from './android/app/src/components/Signin';
import LoginScreen from './android/app/src/components/LoginScreen';
import SubjectSelection from './android/app/src/components/SubjectSelection';
import ChapterSelection from './android/app/src/components/ChapterSelection'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Signin" component={Signin} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SubjectSelection" component={SubjectSelection} />
        <Stack.Screen name="ChapterSelection" component={ChapterSelection} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}