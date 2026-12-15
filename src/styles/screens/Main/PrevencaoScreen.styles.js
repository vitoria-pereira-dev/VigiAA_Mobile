import { Dimensions, StyleSheet } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const MAX_WIDTH = Math.min(screenWidth, 450);

const CONTAINER_PADDING = 16;
const USABLE_WIDTH = MAX_WIDTH - (CONTAINER_PADDING * 2);

const ELEMENTS_GAP = USABLE_WIDTH * 0.02;
const IMAGE_ASPECT_RATIO = 0.68;
const IMAGE_HEIGHT = USABLE_WIDTH / IMAGE_ASPECT_RATIO;
const ELEMENT_BOX_SIZE_WIDTH = (USABLE_WIDTH - (3 * ELEMENTS_GAP)) / 5;
const ELEMENT_BOX_SIZE_HEIGHT = (ELEMENT_BOX_SIZE_WIDTH * 1.3);
const ELEMENT_LINE_THICKNESS = 2;
const ELEMENT_LINE_RADIUS = 8;

export default StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: '#FFF',
  },
  scrollContent: {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    padding: CONTAINER_PADDING,
    paddingBottom: 80,
  },
  infoBoxTitleContainer: {
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#F0F0F0',
    padding: 12,
    marginBottom: 20,
    borderRadius: 16,
    gap: 4,
  },
  infoBoxText: { fontSize: 16, color: '#333', lineHeight: 24, fontStyle: 'italic' },
  infoBoxTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  interactiveArea: {
    position: 'relative',
    width: USABLE_WIDTH,
    height: IMAGE_HEIGHT,
    paddingTop: '6%',
  },
  baseImage: {
    display: 'flex',
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center',
  },
  infoBoxTrash: { top: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), left: '0' },
  infoBoxObjects: { top: '0', left: (ELEMENT_BOX_SIZE_WIDTH / 2) },
  infoBoxPlants: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + ELEMENT_BOX_SIZE_WIDTH + ELEMENTS_GAP) },
  infoBoxWaterTank: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 2) + (ELEMENTS_GAP * 2)) },
  infoBoxWaterTankOverflowPipe: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 3) + (ELEMENTS_GAP * 3)) },
  infoBoxRoofGutter: { top: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), right: '0' },
  infoBoxWaterAnimals: { bottom: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), left: '0' },
  infoBoxPool: { bottom: '0', left: (ELEMENT_BOX_SIZE_WIDTH / 2) },
  infoBoxPlantPots: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + ELEMENT_BOX_SIZE_WIDTH + ELEMENTS_GAP) },
  infoBoxDrain: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 2) + (ELEMENTS_GAP * 2)) },
  infoBoxTires: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 3) + (ELEMENTS_GAP * 3)) },
  infoBoxWaterStorage: { bottom: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), right: '0' },
  infoBoxWrapper: {
    position: 'absolute',
    zIndex: 2,
    elevation: 4,
  },
  infoBox: {
    position: 'relative',
    zIndex: 2,
    backgroundColor: '#f7f7f7',
    padding: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
    borderWidth: 1,
    borderColor: '#04183b36',
    width: ELEMENT_BOX_SIZE_WIDTH,
    height: ELEMENT_BOX_SIZE_HEIGHT,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  infoBoxPressed: {
    backgroundColor: '#e4e4e4',
  },
  infoText: {
    fontSize: 9,
    textAlign: 'center',
    color: '#04183B',
    fontWeight: '500',
  },
  iconImage: {
    flexGrow: 1,
    height: 'auto',
    width: '100%',
    objectFit: 'contain',
  },

  elementLine: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderColor: '#04183B',
    opacity: 0.4,
    borderWidth: 0,
    zIndex: 1,
    padding: 0,
  },

  // Estilos específicos para cada linha de elemento
  elementLineTrash: {
    width: USABLE_WIDTH * 0.06,
    height:  (IMAGE_HEIGHT * 0.37) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    left: '30%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineObjects: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.47) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    left: ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLinePlants: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.5) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    left: '65%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLineWaterTank: {
    width: USABLE_WIDTH * 0.08,
    height:  (IMAGE_HEIGHT * 0.35) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    left: '50%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineWaterTankOverflowPipe: {
    width: USABLE_WIDTH * 0.025,
    height:  (IMAGE_HEIGHT * 0.37) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    right: ELEMENT_BOX_SIZE_WIDTH * 0.6,
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomRightRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineRoofGutter: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.275) - ELEMENT_BOX_SIZE_HEIGHT,
    top: '95%',
    left: '37%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLineWaterAnimals: {
    width: USABLE_WIDTH * 0.15,
    height:  (IMAGE_HEIGHT * 0.248) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    left: '30%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLinePool: {
    width: USABLE_WIDTH * 0.12,
    height:  (IMAGE_HEIGHT * 0.38) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLinePlantPots: {
    width: USABLE_WIDTH * 0.085,
    height:  (IMAGE_HEIGHT * 0.45) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineDrain: {
    width: USABLE_WIDTH * 0.05,
    height:  (IMAGE_HEIGHT * 0.432) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.4,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineTires: {
    width: USABLE_WIDTH * 0.09,
    height:  (IMAGE_HEIGHT * 0.45) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    right: ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopRightRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineWaterStorage: {
    width: USABLE_WIDTH * 0.1,
    height:  (IMAGE_HEIGHT * 0.34) - ELEMENT_BOX_SIZE_HEIGHT,
    bottom: '95%',
    right: '25%',
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopRightRadius: ELEMENT_LINE_RADIUS,
  },

  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#FFF', borderRadius: 12, padding: 25, alignItems: 'center', elevation: 5 },
  closeButton: { position: 'absolute', top: 12, right: 12, zIndex: 1, padding: 6 },
  modalImage: { width: 100, height: 100, marginBottom: 15, objectFit: 'contain' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333', textAlign: 'center' },
  modalText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  modalButtonSecondary: { backgroundColor: '#3AC0ED', width: '100%', height: 45, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  modalButtonSecondaryText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});
