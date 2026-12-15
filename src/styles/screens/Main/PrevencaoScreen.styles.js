import { Dimensions, StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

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
    backgroundColor: colors.white,
  },
  scrollContent: {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    padding: CONTAINER_PADDING,
    paddingBottom: 80,
  },
  infoBoxTitleContainer: {
    backgroundColor: colors.lightBackground,
    borderWidth: borders.width.medium,
    borderColor: colors.formDivider,
    padding: spacing.regular,
    marginBottom: spacing.xl,
    borderRadius: borders.radius.xl,
    gap: spacing.xs,
  },
  infoBoxText: { fontSize: typography.size.bodyLarge, color: colors.textPrimary, lineHeight: typography.lineHeight.relaxed, fontStyle: 'italic' },
  infoBoxTitle: { fontSize: typography.size.bodyLarge, fontWeight: typography.weight.bold, color: colors.black },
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
    backgroundColor: colors.diagramBackground,
    padding: spacing.xs,
    borderRadius: borders.radius.sm,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
    borderWidth: borders.width.thin,
    borderColor: colors.diagramBorder,
    width: ELEMENT_BOX_SIZE_WIDTH,
    height: ELEMENT_BOX_SIZE_HEIGHT,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  infoBoxPressed: {
    backgroundColor: colors.diagramPressed,
  },
  infoText: {
    fontSize: typography.size.diagram,
    textAlign: 'center',
    color: colors.diagramLine,
    fontWeight: typography.weight.medium,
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
    borderColor: colors.diagramLine,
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
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: colors.white, borderRadius: borders.radius.lg, padding: spacing.xxl, alignItems: 'center', elevation: 5 },
  closeButton: { position: 'absolute', top: 12, right: 12, zIndex: 1, padding: 6 },
  modalImage: { width: 100, height: 100, marginBottom: spacing.lg, objectFit: 'contain' },
  modalTitle: { fontSize: typography.size.sectionTitle, fontWeight: typography.weight.bold, marginBottom: spacing.md, color: colors.textPrimary, textAlign: 'center' },
  modalText: { fontSize: typography.size.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl, lineHeight: typography.lineHeight.body },
  modalButtonSecondary: { backgroundColor: colors.primary, width: '100%', height: 45, borderRadius: borders.radius.sm, justifyContent: 'center', alignItems: 'center' },
  modalButtonSecondaryText: { color: colors.black, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge }
});
