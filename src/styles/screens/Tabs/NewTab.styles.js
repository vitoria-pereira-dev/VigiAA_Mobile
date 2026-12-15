import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  contentContainer: { padding: 20, paddingBottom: 100 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 20 },
  card: {
    height: 260,
    backgroundColor: '#FFF',
    borderRadius: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardImage: { width: '100%', height: '55%' },
  cardContent: {
    height: '45%',
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: { flex: 1, paddingRight: 10 },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  cardDescription: { fontSize: 13, color: '#666' },
  plusButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3AC0ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
