import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import styles from './styles';

interface Props extends TextInputProps {
  label?: string;
}

const CustomTextInput = ({ label, style,secureTextEntry, ...props }: Props) => {
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        {...props}
        style={[styles.input, style]}
        placeholderTextColor="grey"
        secureTextEntry={hidePassword}
      />
     {secureTextEntry && (
        <TouchableOpacity
          style={styles.eyeContainer}
          onPress={() => setHidePassword(!hidePassword)}>
          <Text style={styles.eyeText}>
            {hidePassword ? 'Show' : 'Hide'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomTextInput;