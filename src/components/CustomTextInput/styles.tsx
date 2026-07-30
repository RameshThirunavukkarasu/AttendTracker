import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },

  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '600',
    color: 'grey',
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#000000',
  },
 eyeContainer: {
    position: 'absolute',
    top: 15,
    right: 15,
  },

  eyeText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default styles;