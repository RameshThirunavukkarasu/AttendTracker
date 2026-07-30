import React from 'react';
import {
  TouchableOpacity,
  Text,
  TouchableOpacityProps,
} from 'react-native';

import styles from './styles';

interface Props extends TouchableOpacityProps {
  title: string;
}

const CustomButton = ({ title, style, ...props }: Props) => {
  return (
    <TouchableOpacity
      {...props}
      style={[styles.button, style]}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;