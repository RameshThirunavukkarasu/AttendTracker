import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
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
import requestLocationPermission from '../../utils/requestLocationPermisson';
import Geolocation from 'react-native-geolocation-service';
import { getDistance } from 'geolib';
import AttendanceModal from '../../components/AttendanceModal/AttendanceModal';
import { Q } from '@nozbe/watermelondb';
import {
    authenticateBiometric,
    supportsFaceAuthentication,
} from '../../utils/biometricAuth';

const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showAttendanceModal, setShowAttendanceModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [attendanceAction, setAttendanceAction] = useState('CHECK_IN');
    const navigation = useNavigation<any>();


    const getEmployees = async () => {
        const employeeList = await database
            .get('employees')
            .query()
            .fetch();

        const updatedEmployees = [];

        for (const emp of employeeList) {
            const attendance = await database
                .get('attendance')
                .query(
                    Q.where('employee_id', emp.employeeId),
                    Q.sortBy('created_at', Q.desc),
                )
                .fetch();

            updatedEmployees.push({
                employee: emp,
                attendance: attendance.length ? attendance[0] : null,
            });
        }

        setEmployees(updatedEmployees);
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

    const validateAttendance = async (
        employee,
        currentLocation,
    ) => {
        const distance = getDistance(
            {
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
            },
            {
                latitude: Number(employee.officeLatitude),
                longitude: Number(employee.officeLongitude),
            },
        );

        console.log(
            'Distance:',
            distance,
            'Office:',
            employee.officeLatitude,
            employee.officeLongitude,
            employee.officeRadius,
        );

        if (distance > Number(employee.officeRadius)) {
            Toast.error(
                'Attendance',
                `Outside office`,
            );
            return;
        }
        Toast.success(
            'Attendance',
            `Inside office`,
        );
        setAttendanceAction('CHECK_IN');
        setSelectedEmployee(employee);
        setShowAttendanceModal(true);
    };

    const handleAttendance = async item => {
        if (item.attendance && !item.attendance.checkOut) {
            setAttendanceAction('CHECK_OUT');
            setSelectedEmployee(item.employee);
            setShowAttendanceModal(true);
            return;
        }

        setAttendanceAction('CHECK_IN');
        setLoader(true);

        const granted = await requestLocationPermission();

        if (!granted) {
            setLoader(false);
            Toast.error('Permission', 'Location permission denied');
            return;
        }

        Geolocation.getCurrentPosition(
            async position => {
                await validateAttendance(item.employee, position.coords);
                setLoader(false);
            },
            error => {
                setLoader(false);
                Toast.error('Location', 'Unable to fetch location');
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
            },
        );
    };

    const checkOutEmployee = async employee => {
        try {
            const attendance = await database
                .get('attendance')
                .query(
                    Q.where('employee_id', employee.employeeId),
                )
                .fetch();

            const activeAttendance = attendance.find(a => !a.checkOut);

            if (!activeAttendance) {
                Toast.error('Attendance', 'Already Checked Out');
                return;
            }

            await database.write(async () => {
                await activeAttendance.update(record => {
                    record.checkOut = Date.now();
                    record.status = 'CHECKED_OUT';
                });
            });

            await getEmployees();

            Toast.success('Attendance', 'Checked Out Successfully');
        } catch (e) {
            console.log(e);
        }
    };

    const saveAttendance = async employee => {
        try {
            const now = Date.now();

            await database.write(async () => {
                await database.get('attendance').create(attendance => {
                    attendance.employeeId = employee.employeeId;
                    attendance.checkIn = now;
                    attendance.latitude = employee.officeLatitude;
                    attendance.longitude = employee.officeLongitude;
                    attendance.createdAt = now;
                    attendance.status = 'CHECKED_IN';
                });
            });

            await getEmployees();

            Toast.success('Attendance', 'Checked In Successfully');
        } catch (e) {
            console.log(e);
        }
    };

    const handleBiometricAttendance = async (
        type: 'FACE' | 'FINGERPRINT'
    ) => {
        const result = await authenticateBiometric();

        if (!result.success) {
            Toast.error(
                'Authentication',
                'Authentication Failed'
            );
            return;
        }

        if (type === 'FACE' &&
            !supportsFaceAuthentication(result.biometryType)) {
            Toast.error(
                'Authentication',
                'Face ID not available'
            );
            return;
        }

        if (type === 'FINGERPRINT' &&
            result.biometryType === 'FaceID') {
            Toast.error(
                'Authentication',
                'Fingerprint not available'
            );
            return;
        }

        setShowAttendanceModal(false);

        if (attendanceAction === 'CHECK_IN') {
            await saveAttendance(selectedEmployee);
        } else {
            await checkOutEmployee(selectedEmployee);
        }

        await getEmployees();
    }

    const handleManualAttendance = async (password: string) => {
        console.log('Manual Attendance Password:', password);
           if (password !== selectedEmployee.password) {
            Toast.error('Error', 'Incorrect Password');
            return;
        }
        setShowAttendanceModal(false);
        if (attendanceAction === 'CHECK_IN') {
            await saveAttendance(selectedEmployee);
        } else {
            await checkOutEmployee(selectedEmployee);
        }
        await getEmployees();
        };

    const getButtonTitle = attendance => {
        if (!attendance) {
            return 'Check In';
        }

        return attendance.checkOut ? 'Check In' : 'Check Out';
    };

    const renderItem = ({ item }) => {
        const employee = item.employee;
        return (
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.name}>{employee.name}</Text>

                    <TouchableOpacity onPress={() => handleDeleteEmployee(employee)}>
                        <Text style={styles.delete}>Delete</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                    <Text>Employee Id : {employee.employeeId}</Text>
                    <Text>Email : {employee.email}</Text>
                </View>
                <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                    <Text>Mobile : {employee.mobile}</Text>
                    <Text>Office : {employee.officeLocation}</Text>
                </View>
                <View style={[styles.cardHeader, { marginBottom: 1 }]}>
                    <Text>Latitude : {employee.officeLatitude}</Text>
                    <Text>Longitude : {employee.officeLongitude}</Text>
                </View>
                <Text>Radius : {employee.officeRadius}</Text>

                <View style={styles.buttonRow}>
                    <CustomButton
                        title="Edit"
                        style={styles.editButton}
                        onPress={() =>
                            navigation.navigate('Employee', {
                                employee: employee,
                                isEdit: true,
                                fromDashboard: true,
                            })
                        }
                    />
                    <CustomButton
                        title={getButtonTitle(item.attendance)}
                        style={[
                            styles.attendanceButton,
                            {
                                backgroundColor:
                                    getButtonTitle(item.attendance) === 'Check Out'
                                        ? 'red'
                                        : 'green',
                            },
                        ]}
                        onPress={() => handleAttendance(item)}
                    />
                </View>
            </View>
        )
    };

    useFocusEffect(
        React.useCallback(() => {
            getEmployees();
        }, [])
    );


    return (
        <SafeAreaView style={styles.container}>
            {loader && (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="blue" />
                </View>
            )}
            <View style={styles.header}>
                <Text style={styles.title}>Dashboard</Text>
                <View style={styles.headerButtons}>
                <TouchableOpacity onPress={() => navigation.navigate('Attendance')}>
                    <Text style={[styles.logout,{color: 'blue',paddingHorizontal:20}]}>View</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleLogout}>
                    <Text style={styles.logout}>Sign Out</Text>
                </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={employees}
                keyExtractor={item => item.employee.id}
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
                    title="Delete All"
                    style={[styles.footerButton, { backgroundColor: 'red' }]}
                    onPress={handleDeleteAll}
                />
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
            </View>
            <AttendanceModal
                visible={showAttendanceModal}
                action={attendanceAction}
                onClose={() => setShowAttendanceModal(false)}
                onBiometric={handleBiometricAttendance}
                onManual={handleManualAttendance}
            />

        </SafeAreaView>
    );
};

export default Dashboard;