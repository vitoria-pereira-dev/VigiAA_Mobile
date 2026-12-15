import { Dimensions, StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

// Pegamos a largura da tela e subtraímos o padding (15 de cada lado = 30)
// Isso garante que cada imagem do carrossel ocupe exatamente o espaço disponível
const { width } = Dimensions.get('window');
export const BANNER_WIDTH = width - 30;

export default StyleSheet.create({
  bannerSlide: { width: BANNER_WIDTH, height: (BANNER_WIDTH * 1.25) },
  scientificName: { fontStyle: 'italic' },
  container: { flex: 1, backgroundColor: colors.white },
  contentContainer: { padding: spacing.lg, paddingBottom: spacing.tabBottom },
  carouselWrapper: {
    height: (BANNER_WIDTH * 1.25),
    borderRadius: borders.radius.rounded,
    overflow: 'hidden',
    marginBottom: spacing.xl,
    backgroundColor: colors.divider,
    position: 'relative',
  },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 55,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  bannerText: { color: colors.white, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge },
  paginationContainer: {
    position: 'absolute',
    bottom: 8,
    width: '100%',
    gap: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: borders.radius.circle,
    backgroundColor: colors.lightOverlay,
    borderWidth: borders.width.thin,
    borderColor: colors.slideIndicator,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    backgroundColor: colors.white,
    width: 20,
    height: 20,
    borderRadius: borders.radius.circle,
  },
  dotLabel: {
    color: colors.slideIndicator,
    fontSize: typography.size.micro,
  },
  activeDotLabel: {
    fontSize: typography.size.body,
  },
  infoBox: {
    backgroundColor: colors.lightBackground,
    borderWidth: borders.width.medium,
    borderColor: colors.formDivider,
    padding: spacing.regular,
    borderRadius: borders.radius.card,
    marginBottom: spacing.xl,
    borderRadius: borders.radius.xl,
    gap: spacing.xs,
  },
  infoText: { fontSize: typography.size.bodyLarge, color: colors.textPrimary, lineHeight: typography.lineHeight.relaxed },
  listContainer: { gap: spacing.md },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.regular,
    borderBottomWidth: borders.width.thin,
    borderBottomColor: colors.formDivider,
  },
  listLeft: { flexDirection: 'row', alignItems: 'center' },
  listIcon: { marginRight: spacing.lg },
  listTitle: { fontSize: typography.size.bodyLarge, fontWeight: typography.weight.bold, color: colors.black },
  listSubtitle: { fontSize: typography.size.small, color: colors.textSecondary },
});
