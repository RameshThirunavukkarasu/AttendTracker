import Toast from 'react-native-toast-message';

const AppToast = {
  success(title: string, message?: string) {
    Toast.show({
      type: 'success',
      text1: title,
      text2: message,
      position: 'bottom',
      visibilityTime: 3000,
    });
  },

  error(title: string, message?: string) {
    Toast.show({
      type: 'error',
      text1: title,
      text2: message,
      position: 'bottom',
      visibilityTime: 3000,
    });
  },

  info(title: string, message?: string) {
    Toast.show({
      type: 'info',
      text1: title,
      text2: message,
      position: 'bottom',
      visibilityTime: 3000,
    });
  },
};

export default AppToast;