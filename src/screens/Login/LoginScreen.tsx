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

const LoginScreen = () => {
  const navigation = useNavigation();

  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!employeeId || !password) {
      Toast.error('Validation', 'Please enter Employee ID and Password');
      return;
    }

    console.log({
      employeeId,
      password,
    });

    Toast.success('Success', 'Login Successful');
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