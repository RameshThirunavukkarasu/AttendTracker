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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    // marginBottom: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  editButton: {
    flex: 1,
    backgroundColor: 'blue',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },

  attendanceButton: {
    flex: 1,
    backgroundColor: 'green',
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

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  delete: {
    color: 'red',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },

  emptyText: {
    fontSize: 18,
    color: '#999',
    fontWeight: '500',
  },

  separator: {
    height: 12,
  },

  listFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },

  footerText: {
    color: '#777',
    fontSize: 14,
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
  headerButtons:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'
  }
});