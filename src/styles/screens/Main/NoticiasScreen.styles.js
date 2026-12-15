import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  contentContainer: {
    padding: 15,
    paddingBottom: 40,
    flexGrow: 1,
  },

  // CARD
  newsCard: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 11,
    overflow: 'hidden',
    marginBottom: 16,
  },

  newsImage: {
    width: '100%',
    aspectRatio: 1.6,
    backgroundColor: '#F0F0F0',
  },

  newsInfo: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 12,
  },

  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#222',
    lineHeight: 20,
  },

  newsDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  newsDate: {
    fontSize: 14,
    color: '#777',
  },

  // PAGINAÇÃO
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 'auto',
    marginBottom: 10,
  },

  paginationNumbers: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  paginationArrow: {
    width: 34,
    height: 34,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },

  paginationDisabled: {
    opacity: 0.5,
  },

  paginationNumber: {
    width: 34,
    height: 34,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },

  paginationActive: {
    backgroundColor: '#0077B6',
  },

  paginationNumberText: {
    fontSize: 13,
    color: '#444',
    fontWeight: '500',
  },

  paginationActiveText: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  // ESTADOS DA LISTAGEM
  messageContainer: {
    flex: 1,
    minHeight: 250,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  messageText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },

  retryButton: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    backgroundColor: '#0077B6',
    borderRadius: 8,
  },

  retryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
  },
});
