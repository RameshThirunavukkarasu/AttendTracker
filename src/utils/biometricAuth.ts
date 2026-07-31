import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

export const authenticateBiometric = async () => {
    try {
        const { available, biometryType } =
            await rnBiometrics.isSensorAvailable();

        if (!available) {
            return {
                success: false,
                message: 'No biometric available',
            };
        }

        const { success } =
            await rnBiometrics.simplePrompt({
                promptMessage: 'Authenticate Attendance',
            });

        return {
            success,
            biometryType,
        };
    } catch (e) {
        return {
            success: false,
            message: e.message,
        };
    }
};