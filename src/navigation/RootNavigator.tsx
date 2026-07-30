import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Login/LoginScreen';
import RegisterEmployee from '../screens/RegisterEmployee/RegisterEmployee';
import { database } from '../database';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Employee' | null>(null);
  const navigation = useNavigation();

  const checkEmployeeExists = async () => {
    const employees = await database
      .get('employees')
      .query()
      .fetch();
      console.log('Existing Employees:', employees.length);
    if (employees.length > 0) {
      setInitialRoute('Login');
    } else {
      setInitialRoute('Employee');
    }
  };
  
  useEffect(() => {
    checkEmployeeExists();
  }, [navigation]);

  console.log('Initial Route:', initialRoute);
  return (
    !initialRoute ? <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <ActivityIndicator size="large" />
    </View> :
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Employee"
          component={RegisterEmployee}
        />
      </Stack.Navigator>

  );
}

export default RootNavigator;