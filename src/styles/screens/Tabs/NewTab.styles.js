import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  contentContainer: { padding: spacing.xl, paddingBottom: spacing.tabBottom },
  headerTitle: { fontSize: typography.size.title, fontWeight: typography.weight.bold, color: colors.black, marginBottom: spacing.xl },
  card: {
    height: 260,
    backgroundColor: colors.white,
    borderRadius: borders.radius.card,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  cardImage: { width: '100%', height: '55%' },
  cardContent: {
    height: '45%',
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: { flex: 1, paddingRight: spacing.md },
  cardTitle: { fontSize: typography.size.cardTitle, fontWeight: typography.weight.bold, color: colors.black, marginBottom: spacing.xs },
  cardDescription: { fontSize: typography.size.small, color: colors.textSecondary },
  plusButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
