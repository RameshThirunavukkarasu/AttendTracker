import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

import { database } from '../../database';
import styles from './styles';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const navigation = useNavigation();

  const getEmployees = async () => {
    try {
      const data = await database
        .get('employees')
        .query()
        .fetch();

      setEmployees(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('IS_LOGGED_IN');

    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const handleEdit = employee => {
    console.log('Edit', employee);
  };

  const handleAttendance = employee => {
    console.log('Attendance', employee);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>

      <Text>Employee Id : {item.employeeId}</Text>
      <Text>Email : {item.email}</Text>
      <Text>Mobile : {item.mobile}</Text>
      <Text>Office : {item.officeLocation}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEdit(item)}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.attendanceButton}
          onPress={() => handleAttendance(item)}>
          <Text style={styles.buttonText}>Mark Attendance</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>

        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logout}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={employees}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

    </SafeAreaView>
  );
};

export default Dashboard;