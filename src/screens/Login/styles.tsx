import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  header: {
    marginBottom: 40,
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#222',
  },

  subtitle: {
    marginTop: 8,
    color: '#666',
    fontSize: 16,
  },

  footer: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    color: 'grey',
    fontSize: 15,
  },

  signupText: {
    marginLeft: 5,
    color: 'blue',
    fontWeight: '700',
    fontSize: 15,
  },
});

export default styles;