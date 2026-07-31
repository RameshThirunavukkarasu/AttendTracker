import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { database } from '../../database';
import styles from './styles';
import CustomButton from '../../components/CustomButton/CustomButton';
import { Alert } from 'react-native';
import Toast from '../../components/ToastMessage/ToastMessage';
import { LOGGEDIN_KEY } from '../../utils/LoggedInKey';

const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation<any>();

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
    try {
        await AsyncStorage.removeItem(LOGGEDIN_KEY.IS_LOGGED_IN);

        const employees = await database
        .get('employees')
        .query()
        .fetch();

        const initialRoute =
        employees.length > 0 ? 'Login' : 'Employee';

        navigation.reset({
        index: 0,
        routes: [{ name: initialRoute }],
        });
    } catch (error) {
        console.log(error);
    }
    };

    const handleDeleteEmployee = (employee) => {
        Alert.alert(
            'Delete Employee',
            `Delete ${employee.name}?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await database.write(async () => {
                                await employee.destroyPermanently();
                            });

                            setEmployees(prev =>
                                prev.filter(emp => emp.id !== employee.id)
                            );

                            Toast.success(
                                'Success',
                                'Employee Deleted'
                            );

                            getEmployees();
                        } catch (error) {
                            console.log(error);
                        }
                    },
                },
            ],
        );
    };

    const handleDeleteAll = () => {
        Alert.alert(
            'Delete All',
            'Are you sure you want to delete all employees?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const employees = await database
                                .get('employees')
                                .query()
                                .fetch();

                            await database.write(async () => {
                                for (const employee of employees) {
                                    await employee.destroyPermanently();
                                }
                            });

                            setEmployees([]);

                            Toast.success(
                                'Success',
                                'All Employees Deleted'
                            );

                            getEmployees();
                        } catch (error) {
                            console.log(error);
                        }
                    },
                },
            ],
        );
    };

    const renderEmptyComponent = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                No Employees Found
            </Text>
        </View>
    );

    const onRefresh = async () => {
        setRefreshing(true);

        try {
            await getEmployees();
            Toast.success('Success', 'Employees refreshed');
        } catch (error) {
            console.log(error);
        } finally {
            setRefreshing(false);
        }
    };

    const renderFooter = () => (
        <View style={styles.listFooter}>
            <Text style={styles.footerText}>
                No more employees to load...
            </Text>
        </View>
    );

    const handleEndReached = () => {
        if (employees.length > 0) {
            console.log('Reached End');
            Toast.info('End', "You've seen all employees");
        }
    };


    const handleAttendance = employee => {
        console.log('Attendance', employee);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.name}>{item.name}</Text>

                <TouchableOpacity onPress={() => handleDeleteEmployee(item)}>
                    <Text style={styles.delete}>Delete</Text>
                </TouchableOpacity>
            </View>
            <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                <Text>Employee Id : {item.employeeId}</Text>
                <Text>Email : {item.email}</Text>
            </View>
            <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                <Text>Mobile : {item.mobile}</Text>
                <Text>Office : {item.officeLocation}</Text>
            </View>
            <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                <Text>Latitude : {item.officeLatitude}</Text>
                <Text>Longitude : {item.officeLongitude}</Text>
            </View>
            <Text>Radius : {item.officeRadius}</Text>

            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={styles.editButton}
                    onPress={() =>
                        navigation.navigate('Employee', {
                            employee: item,
                            isEdit: true,
                            fromDashboard: true,
                        })
                    }>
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

    useFocusEffect(
        React.useCallback(() => {
            getEmployees();
        }, [])
    );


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
                ListEmptyComponent={renderEmptyComponent}
                onRefresh={onRefresh}
                refreshing={refreshing}
                ListFooterComponent={employees.length > 0 ? renderFooter : null}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.3}
                showsVerticalScrollIndicator={false}
            />
            <View style={styles.footer}>
                <CustomButton
                    title="Add Employee"
                    style={[styles.footerButton, { backgroundColor: 'blue' }]}
                    onPress={() =>
                        navigation.navigate('Employee', {
                            isEdit: false,
                            fromDashboard: true,
                        })
                    }
                />
                <CustomButton
                    title="Delete All"
                    style={[styles.footerButton, { backgroundColor: 'red' }]}
                    onPress={handleDeleteAll}
                />
            </View>

        </SafeAreaView>
    );
};

export default Dashboard;