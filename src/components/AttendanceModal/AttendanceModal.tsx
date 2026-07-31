import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import CustomTextInput from '../CustomTextInput/CustomTextInput';
import CustomButton from '../CustomButton/CustomButton';
import styles from './styles';

interface Props {
  visible: boolean;
  onClose: () => void;
  onBiometric: () => void;
  onManual: (password: string) => void;
}

const AttendanceModal = ({
  visible,
  onClose,
  onBiometric,
  onManual,
}: Props) => {
  const [password, setPassword] = useState('');
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}>

      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>
            Attendance Authentication
          </Text>

          <CustomButton
            title="Face ID / Fingerprint"
            onPress={onBiometric}
          />

          <Text style={styles.or}>OR</Text>

          <CustomTextInput
            placeholder="Enter Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <CustomButton
            title="Mark Attendance"
            onPress={() => onManual(password)}
          />

          <CustomButton
            style={{ backgroundColor: 'red', marginTop: 10 }}
            title="Cancel"
            onPress={onClose}
          />


        </View>
      </View>

    </Modal>
  );
};

export default AttendanceModal;