import React, { useEffect, useState } from 'react';
import {
    Text,
    ScrollView,
    View,
    TouchableOpacity,
    PermissionsAndroid, 
    Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';
import CustomTextInput from '../../components/CustomTextInput/CustomTextInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import Toast from '../../components/ToastMessage/ToastMessage';
import { useNavigation } from '@react-navigation/native';
import { database } from '../../database';
import { useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOGGEDIN_KEY } from '../../utils/LoggedInKey';
import { Q } from '@nozbe/watermelondb';
import Geolocation from 'react-native-geolocation-service';
import { ActivityIndicator } from 'react-native';


const RegisterEmployee = () => {
    const route = useRoute();
    const { employee, isEdit, fromDashboard } = route.params || {};
    console.log('Route Params:', route.params);

    const [employeeId, setEmployeeId] = useState(employee?.employeeId ?? '');
    const [name, setName] = useState(employee?.name ?? '');
    const [email, setEmail] = useState(employee?.email ?? '');
    const [mobile, setMobile] = useState(employee?.mobile ?? '');
    const [password, setPassword] = useState(employee?.password ?? '');
    const [confirmPassword, setConfirmPassword] = useState(employee?.password ?? '');
    const [officeLocation, setOfficeLocation] = useState(employee?.officeLocation ?? '');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [latitude, setLatitude] = useState(employee?.officeLatitude ?? '');
    const [longitude, setLongitude] = useState(employee?.officeLongitude ?? '');
    const [radius, setRadius] = useState(employee?.officeRadius ?? '');
    const [loader, setLoader] = useState(false);

    const navigation = useNavigation();


    const validateForm = () => {
        if (!employeeId || !name || !email || !mobile || !password || !confirmPassword || !officeLocation || !latitude || !longitude || !radius) {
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

    const validateUniqueFields = async () => {
        if (!isEdit || employee.employeeId !== employeeId) {
            const employeeExists = await database
                .get('employees')
                .query(Q.where('employee_id', employeeId))
                .fetch();

            if (employeeExists.length > 0) {
                Toast.error('Error', 'Employee ID already exists');
                return false;
            }
        }

        if (!isEdit || employee.email !== email) {
            const emailExists = await database
                .get('employees')
                .query(Q.where('email', email))
                .fetch();

            if (emailExists.length > 0) {
                Toast.error('Error', 'Email already exists');
                return false;
            }
        }

        if (!isEdit || employee.mobile !== mobile) {
            const mobileExists = await database
                .get('employees')
                .query(Q.where('mobile', mobile))
                .fetch();

            if (mobileExists.length > 0) {
                Toast.error('Error', 'Mobile Number already exists');
                return false;
            }
        }

        return true;
    };

    const updateEmployee = async () => {
        if (!validateForm()) {
            return;
        }

        const isUnique = await validateUniqueFields(employee?.id);

        if (!isUnique) {
            return;
        }

        try {
            await database.write(async () => {
                await employee.update((emp) => {
                    emp.employeeId = employeeId;
                    emp.name = name;
                    emp.email = email;
                    emp.mobile = mobile;
                    emp.password = password;
                    emp.officeLocation = officeLocation;
                    emp.officeLatitude = latitude;
                    emp.officeLongitude = longitude;
                    emp.officeRadius = radius;
                });
            });

            Toast.success('Success', 'Employee Updated');

            navigation.goBack();
        } catch (error) {
            console.log(error);
            Toast.error('Error', 'Unable to update employee');
        }
    };

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        const isUnique = await validateUniqueFields();

        if (!isUnique) {
            return;
        }

        try {
            await database.write(async () => {
                await database.get('employees').create((emp: any) => {
                    emp.employeeId = employeeId;
                    emp.name = name;
                    emp.email = email;
                    emp.mobile = mobile;
                    emp.password = password;
                    emp.officeLocation = officeLocation;
                    emp.officeLatitude = latitude;
                    emp.officeLongitude = longitude;
                    emp.officeRadius = radius;
                });
            });

            Toast.success(
                'Success',
                'Employee registered successfully.'
            );

            if (fromDashboard) {
                navigation.goBack();
            } else {
                navigation.replace('Login');
            }

        } catch (error) {
            console.log(error);
            Toast.error('Error', 'Unable to register employee');
        }
    };

    const handleSubmit = () => {
        if (isEdit) {
            updateEmployee();
        } else {
            handleRegister();
        }
    };

    const checkLoginStatus = async () => {
        try {
            const value = await AsyncStorage.getItem(
                LOGGEDIN_KEY.IS_LOGGED_IN,
            );

            setIsLoggedIn(value === 'true');
        } catch (error) {
            console.log(error);
        }
    };

    const requestLocationPermission = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Location Permission',
                    message:
                        'Attend Tracker needs your location to mark attendance.',
                    buttonPositive: 'Allow',
                    buttonNegative: 'Deny',
                },
            );

            console.log('Permission Result:', granted);

            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }

        return true;
    };

    const handleGetLocation = async () => {
        const granted = await requestLocationPermission();

        if (!granted) {
            Toast.error('Permission', 'Location permission denied');
            return;
        }
        setLoader(true);
        Geolocation.getCurrentPosition(
            position => {
                setLatitude(position.coords.latitude.toString());
                setLongitude(position.coords.longitude.toString());
                setLoader(false);
                Toast.success('Success', 'Location fetched');
            },
            error => {
                console.log(error);
                setLoader(false);
                Toast.error('Error', 'Unable to fetch location');
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 10000,
            },
        );
    };

    useEffect(() => {
        checkLoginStatus();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {loader && (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="blue" />
                </View>
            )}
            <Text style={styles.heading}>
                {(fromDashboard && !isEdit) ? 'Add Employee' : (fromDashboard && isEdit) ? 'Update Employee' : 'Employee Registration'}
            </Text>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}>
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
                    placeholder="Office Location"
                    value={officeLocation}
                    onChangeText={setOfficeLocation}
                />

                <View style={styles.locationContainer}>
                    <TouchableOpacity
                        style={styles.getLocationButton}
                        onPress={handleGetLocation}>
                        <Text style={styles.getLocationText}>Get Location</Text>
                    </TouchableOpacity>

                    <View style={{ flex: 1,paddingTop: 10 }}>
                        <CustomTextInput
                            placeholder="Latitude"
                            keyboardType="numeric"
                            value={latitude}
                            onChangeText={setLatitude}
                        />
                        <CustomTextInput
                            placeholder="Longitude"
                            keyboardType="numeric"
                            value={longitude}
                            onChangeText={setLongitude}
                        />
                    </View>
                </View>

                <CustomTextInput
                    placeholder="Office Radius (Meters)"
                    keyboardType="numeric"
                    value={radius}
                    onChangeText={setRadius}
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
            </ScrollView>
            <View style={{marginBottom: 20, paddingHorizontal: 20}}>
            <CustomButton
                    title={(fromDashboard && !isEdit) ? 'Add Employee' : (fromDashboard && isEdit) ? 'Update Employee' : 'Sign Up'}
                    onPress={handleSubmit}>
                </CustomButton>
                {!isLoggedIn &&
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
                }
            </View>
        </SafeAreaView>
    );
};

export default RegisterEmployee;