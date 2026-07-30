import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Toast from '../../components/ToastMessage/ToastMessage';
import CustomTextInput from '../../components/CustomTextInput/CustomTextInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import styles from './styles';
import { database } from '../../database';
import { Q } from '@nozbe/watermelondb';
import { LOGGEDIN_KEY } from '../../utils/LoggedInKey';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = () => {
  const navigation = useNavigation();

  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!employeeId.trim() || !password.trim()) {
      Toast.error('Validation', 'Please enter Employee ID and Password');
      return;
    }

    try {
      const employee = await database
        .get('employees')
        .query(
          Q.where('employee_id', employeeId.trim())
        )
        .fetch();

      if (employee.length === 0) {
        Toast.error('Login Failed', 'Employee ID not found');
        return;
      }
      if (employee[0].password !== password) {
        Toast.error('Login Failed', 'Incorrect Password');
        return;
      }
      await AsyncStorage.setItem(
        LOGGEDIN_KEY.IS_LOGGED_IN,
        'true',
      );
      Toast.success('Success', 'Login Successful');

      console.log(employee[0]);

      navigation.replace('Dashboard');

    } catch (error) {
      console.log('Login Error:', error);
      Toast.error('Error', 'Something went wrong');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <Text style={styles.title}>Attend Tracker</Text>
          <Text style={styles.subtitle}>
            Login to continue
          </Text>
        </View>

        <CustomTextInput
          placeholder="Employee ID"
          value={employeeId}
          onChangeText={setEmployeeId}
        />

        <CustomTextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <CustomButton
          title="Login"
          onPress={handleLogin}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Employee')}>
            <Text style={styles.signupText}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;