import React from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
} from 'react-native';

import styles from './styles';

interface Props extends TextInputProps {
  label?: string;
}

const CustomTextInput = ({ label, style, ...props }: Props) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        {...props}
        style={[styles.input, style]}
        placeholderTextColor="grey"
      />
    </View>
  );
};

export default CustomTextInput;