import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    height: 90,
    paddingTop: 45, // Espaço para a barra de status do celular
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { marginRight: 15 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#000' },

  scrollContent: { padding: 15, paddingBottom: 50 },

  infoBox: {
    backgroundColor: '#E0F7FA', // Azul claro correspondente ao do Kivy
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoText: { fontSize: 14, fontWeight: 'bold', color: '#333', textAlign: 'center' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#000', marginBottom: 15, marginTop: 10 },

  // O truque para simular o GridLayout de 3 colunas
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '31%', // Deixa espaço para o respiro entre os 3 itens
    height: 130, // Mesma altura aproximada do Kivy
    backgroundColor: '#FFF',
    borderRadius: 12,
    elevation: 2, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  cardImage: {
    width: '100%',
    height: '75%', // Ocupa a maior parte do topo
    resizeMode: 'cover',
  },
  cardTextContainer: {
    height: '25%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingTop: 2,
  },
  cardText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#000',
    fontWeight: '500',
  },
});
