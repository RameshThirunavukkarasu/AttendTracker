import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  or: {
    textAlign: 'center',
    marginVertical: 15,
    fontWeight: '600',
  },

  cancel: {
    textAlign: 'center',
    marginTop: 15,
    color: 'red',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // padding: 15,
    paddingBottom: 15,
    // paddingHorizontal: 20,
    backgroundColor: '#FFF',
    // borderTopWidth: 1,
    // borderColor: '#E0E0E0',
  },
  footerButton: {
    flex: 1,
    marginHorizontal: 5,
  },
});