import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Login/LoginScreen';
import RegisterEmployee from '../screens/RegisterEmployee/RegisterEmployee';
import { database } from '../database';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import DashboardScreen from '../screens/Dashboard/Dashboard';
import { LOGGEDIN_KEY } from '../utils/LoggedInKey';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AttendanceScreen from '../screens/Attendance/Attendance'

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Employee'| 'Dashboard' | null>(null);
  const navigation = useNavigation();

  const checkEmployeeExistsorLoggedIn = async () => {
    const employees = await database
      .get('employees')
      .query()
      .fetch();
    console.log('Existing Employees:', employees);
    const isLoggedIn = await AsyncStorage.getItem(LOGGEDIN_KEY.IS_LOGGED_IN);
    if (isLoggedIn === 'true') {
      setInitialRoute('Dashboard');
      return;
    }
    if (employees.length > 0) {
      setInitialRoute('Login');
    } else {
      setInitialRoute('Employee');
    }
  };
  
  useEffect(() => {
    checkEmployeeExistsorLoggedIn();
  }, [navigation]);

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
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />
        <Stack.Screen
          name="Attendance"
          component={AttendanceScreen}
        />
      </Stack.Navigator>

  );
}

export default RootNavigator;