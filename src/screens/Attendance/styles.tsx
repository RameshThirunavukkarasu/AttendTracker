import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginVertical: 18,
    color: '#222',
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5E5E5',
    borderRadius: 10,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },

  activeTab: {
    backgroundColor: 'blue',
  },

  tabText: {
    color: '#555',
    fontWeight: '600',
    fontSize: 15,
  },

  activeTabText: {
    color: '#fff',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },

  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
    fontWeight: '600',
  },

  value: {
    fontWeight: '400',
    color: '#666',
  },

  empty: {
    marginTop: 120,
    alignItems: 'center',
  },

  emptyText: {
    color: '#999',
    fontSize: 16,
  },
    listFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },

  footerText: {
    color: '#777',
    fontSize: 14,
  },
    emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },

});