import React, { useCallback, useState } from 'react';
import {View,Text,TouchableOpacity,FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { database } from '../../database';
import styles from './styles';
import Toast from '../../components/ToastMessage/ToastMessage';

const AttendaceScreen = () => {
  const [selectedTab, setSelectedTab] = useState<'IN' | 'OUT'>('IN');
  const [attendanceList, setAttendanceList] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadAttendance = async () => {
    try {
      const employees = await database
        .get('employees')
        .query()
        .fetch();

      const attendance = await database
        .get('attendance')
        .query()
        .fetch();

      const latestAttendance = employees.map(employee => {
        const latest = attendance
          .filter(a => a.employeeId === employee.employeeId)
          .sort((a, b) => b.createdAt - a.createdAt)[0];

        return {
          employee,
          attendance: latest,
        };
      });

      setAttendanceList(latestAttendance);
    } catch (e) {
      console.log(e);
    }
  };

  const checkedIn = attendanceList.filter(
    item => item.attendance && !item.attendance.checkOut,
  );

  const checkedOut = attendanceList.filter(
    item => item.attendance && item.attendance.checkOut,
  );

  const data =
    selectedTab === 'IN'
      ? checkedIn
      : checkedOut;

  const formatDate = (value: number) => {
    return new Date(value).toLocaleString();
  };

  const handleEndReached = ()=>{
    if (attendanceList.length > 0) {
        console.log('Reached End');
        Toast.info('End', "You've seen all employees");
    }
  }

    const renderFooter = () => (
        <View style={styles.listFooter}>
            <Text style={styles.footerText}>
                No more employees to load...
            </Text>
        </View>
    );
    const renderEmptyComponent = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                No Employees Found
            </Text>
        </View>
    );

  const renderItem = ({ item }) => {
    const employee = item.employee;
    const attendance = item.attendance;

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.name}>
            {employee.name}
          </Text>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: attendance.checkOut
                  ? 'red'
                  : 'green',
              },
            ]}>
            <Text style={styles.statusText}>
              {attendance.checkOut
                ? 'Checked Out'
                : 'Checked In'}
            </Text>
          </View>
        </View>

        <Text style={styles.label}>
          Employee Id :
          <Text style={styles.value}>
            {employee.employeeId}
          </Text>
        </Text>

        <Text style={styles.label}>
          Email :
          <Text style={styles.value}>
            {employee.email}
          </Text>
        </Text>

        <Text style={styles.label}>
          Mobile :
          <Text style={styles.value}>
            {employee.mobile}
          </Text>
        </Text>

        <Text style={styles.label}>
          Check In :
          <Text style={styles.value}>
            {formatDate(attendance.checkIn)}
          </Text>
        </Text>

        {attendance.checkOut && (
          <Text style={styles.label}>
            Check Out :
            <Text style={styles.value}>
              {formatDate(attendance.checkOut)}
            </Text>
          </Text>
        )}
      </View>
    );
  };

    useFocusEffect(
        useCallback(() => {
            loadAttendance();
        }, []),
    );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Attendance
      </Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab,selectedTab === 'IN' &&styles.activeTab]}
          onPress={() => setSelectedTab('IN')}>
          <Text style={[styles.tabText,selectedTab === 'IN' &&styles.activeTabText]}>
            Checked In
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab,selectedTab === 'OUT' &&styles.activeTab,]}
          onPress={() => setSelectedTab('OUT')}>
          <Text style={[styles.tabText,selectedTab === 'OUT' &&styles.activeTabText]}>
            Checked Out
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.employee.id}
        renderItem={renderItem}
        refreshing={refreshing}
        onEndReached={handleEndReached}
        ListEmptyComponent={renderEmptyComponent}
        ListFooterComponent={data.length > 0 ? renderFooter : null}
        onEndReachedThreshold={0.3}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default AttendaceScreen;