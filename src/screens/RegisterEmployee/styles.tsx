import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  footer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    fontSize: 15,
    color: 'grey',
  },

  loginText: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: '700',
    color: 'blue',
  },
  locationContainer: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 10,
    paddingTop: 26,
    paddingHorizontal: 10,
    marginBottom: 15,
    position: 'relative',
    backgroundColor: 'transparent',
  },


  getLocationButton: {
    position: 'absolute',
    top: 10,
    right: 12,
    zIndex: 1,
  },

  getLocationText: {
    color: '#007AFF',
    fontSize: 13,
    fontWeight: '600',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    elevation: 10, 
  },

});

export default styles;