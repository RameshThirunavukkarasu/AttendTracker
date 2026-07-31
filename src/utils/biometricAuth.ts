import ReactNativeBiometrics, {
    BiometryTypes,
    type BiometryType,
} from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

export type BiometricAuthenticationResult = {
    success: boolean;
    biometryType?: BiometryType;
    message?: string;
};

export const authenticateBiometric = async (): Promise<BiometricAuthenticationResult> => {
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
            message: e instanceof Error ? e.message : 'Authentication failed',
        };
    }
};

// Android exposes every enrolled biometric as the generic `Biometrics` type.
// A face scan on Android therefore cannot be identified as `FaceID`.
export const supportsFaceAuthentication = (biometryType?: BiometryType) =>
    biometryType === BiometryTypes.FaceID ||
    biometryType === BiometryTypes.Biometrics;
