import { Dimensions, StyleSheet } from 'react-native';

// Pegamos a largura da tela e subtraímos o padding (15 de cada lado = 30)
// Isso garante que cada imagem do carrossel ocupe exatamente o espaço disponível
const { width } = Dimensions.get('window');
export const BANNER_WIDTH = width - 30;

export default StyleSheet.create({
  bannerSlide: { width: BANNER_WIDTH, height: (BANNER_WIDTH * 1.25) },
  scientificName: { fontStyle: 'italic' },
  container: { flex: 1, backgroundColor: '#FFF' },
  contentContainer: { padding: 15, paddingBottom: 100 },
  carouselWrapper: {
    height: (BANNER_WIDTH * 1.25),
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#E0E0E0',
    position: 'relative',
  },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 55,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  bannerText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  paginationContainer: {
    position: 'absolute',
    bottom: 8,
    width: '100%',
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: '#5c5c5c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    backgroundColor: '#FFF',
    width: 20,
    height: 20,
    borderRadius: '50%',
  },
  dotLabel: {
    color: '#5c5c5c',
    fontSize: 10,
  },
  activeDotLabel: {
    fontSize: 14,
  },
  infoBox: {
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#F0F0F0',
    padding: 12,
    borderRadius: 15,
    marginBottom: 20,
    borderRadius: 16,
    gap: 4,
  },
  infoText: { fontSize: 16, color: '#333', lineHeight: 24 },
  listContainer: { gap: 10 },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  listLeft: { flexDirection: 'row', alignItems: 'center' },
  listIcon: { marginRight: 15 },
  listTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  listSubtitle: { fontSize: 13, color: '#666' },
});
