import React, { useEffect, useState } from 'react';
import {
  Text,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';
import CustomTextInput from '../../components/CustomTextInput/CustomTextInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import Toast from '../../components/ToastMessage/ToastMessage';
import { useNavigation } from '@react-navigation/native';
import { database } from '../../database';

const RegisterEmployee = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [officeLocation, setOfficeLocation] = useState('');

  const navigation = useNavigation();

    const validateForm = () => {
        if (!employeeId || !name || !email || !mobile || !password || !confirmPassword || !officeLocation) {
            Toast.error(
                'Error',
                'Please fill all the fields.'
            );
            return false;
        }
        if (password !== confirmPassword) {
            Toast.error(
                'Error',
                'Passwords do not match.'
            );
            return false;
        }
        return true;
    };

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }
        await database.write(async () => {
            await database.get('employees').create((emp: any) => {
                emp.employeeId = employeeId;
                emp.name = name;
                emp.email = email;
                emp.mobile = mobile;
                emp.password = password;
                emp.officeLocation = officeLocation;
            });

        });
        Toast.success(
            'Success',
            'Employee registered successfully.'
        );
        navigation.replace('Login');
    };

  return (
      <SafeAreaView style={{ flex: 1 }}>
          <ScrollView
              style={styles.container}
              contentContainerStyle={styles.content}>
              <Text style={styles.heading}>Employee Registration</Text>

              <CustomTextInput
                  placeholder="Employee ID"
                  value={employeeId}
                  onChangeText={setEmployeeId}
              />

              <CustomTextInput
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
              />

              <CustomTextInput
                  placeholder="Email"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
              />

              <CustomTextInput
                  placeholder="Mobile Number"
                  keyboardType="phone-pad"
                  value={mobile}
                  onChangeText={setMobile}
              />

              <CustomTextInput
                  placeholder="Password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
              />

              <CustomTextInput
                  placeholder="Confirm Password"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
              />

              <CustomTextInput
                  placeholder="Office Location"
                  value={officeLocation}
                  onChangeText={setOfficeLocation}
              />

              <CustomButton
                  title="Sign Up"
                  onPress={handleRegister}>
              </CustomButton>

              <View style={styles.footer}>
                  <Text style={styles.footerText}>
                      Already have an account?
                  </Text>

                  <TouchableOpacity
                      onPress={() => navigation.replace('Login')}>
                      <Text style={styles.loginText}>
                          Login
                      </Text>
                  </TouchableOpacity>
              </View>

          </ScrollView>
      </SafeAreaView>
  );
};

export default RegisterEmployee;