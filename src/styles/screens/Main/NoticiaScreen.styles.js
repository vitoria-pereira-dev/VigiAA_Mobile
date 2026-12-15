import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  contentContainer: {
    padding: 15,
    paddingBottom: 40,
  },

  // IMAGEM
  newsImage: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    marginBottom: 12,
  },

  newsDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },

  newsDate: {
    fontSize: 16,
    color: '#777',
  },

  // TÍTULO
  newsTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#222',
    lineHeight: 24,
    marginBottom: 14,
  },

  // TEXTO
  newsText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 24,
    textAlign: 'left',
  },

  // ESTADO VAZIO
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    gap: 12,
  },

  emptyText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },

});
