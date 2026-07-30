import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    elevation: 3,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
  },

  logout: {
    color: 'red',
    fontWeight: '600',
  },

  list: {
    padding: 15,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  editButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },

  attendanceButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 8,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  footer: {
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    // borderTopWidth: 1,
    // borderColor: '#E0E0E0',
  },
});