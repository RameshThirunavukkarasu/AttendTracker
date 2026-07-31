import {PermissionsAndroid, Platform} from 'react-native';
import {check,request,PERMISSIONS,RESULTS,} from 'react-native-permissions';

const requestLocationPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }

  const permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

  const status = await check(permission);

  if (status === RESULTS.GRANTED) {
    return true;
  }

  const result = await request(permission);

  return result === RESULTS.GRANTED;
};

export default requestLocationPermission;