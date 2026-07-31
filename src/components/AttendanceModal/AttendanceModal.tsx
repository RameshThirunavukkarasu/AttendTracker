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
  action: 'CHECK_IN' | 'CHECK_OUT';
}

const AttendanceModal = ({
  visible,
  onClose,
  onBiometric,
  onManual,
  action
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
          <View style={styles.footer}>

            <CustomButton
              style={[styles.footerButton, { backgroundColor: 'red' }]}
              title="Cancel"
              onPress={() => {
                setPassword('');
                onClose();
              }}
            />
            <CustomButton
              title={action === 'CHECK_IN' ? 'Check In' : 'Check Out'}
              style={[
                styles.footerButton,
                {
                  backgroundColor:
                    action === 'CHECK_IN' ? 'green' : 'red',
                },
              ]}
              onPress={() => {
                setPassword('');
                onManual(password);
              }}
            />
          </View>

        </View>
      </View>

    </Modal>
  );
};

export default AttendanceModal;