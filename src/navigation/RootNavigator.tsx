import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Login/LoginScreen';
import RegisterEmployee from '../screens/RegisterEmployee/RegisterEmployee';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* <Stack.Screen
        name="Login"
        component={LoginScreen}
      /> */}

      <Stack.Screen
        name="Employee"
        component={RegisterEmployee}
      />
    </Stack.Navigator>
  );
}

export default RootNavigator;