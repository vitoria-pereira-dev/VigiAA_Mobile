import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.sectionBottom,
    flexGrow: 1,
  },

  // CARD
  newsCard: {
    backgroundColor: colors.white,
    borderWidth: borders.width.thin,
    borderColor: colors.newsBorder,
    borderRadius: borders.radius.newsCard,
    overflow: 'hidden',
    marginBottom: spacing.gutter,
  },

  newsImage: {
    width: '100%',
    aspectRatio: 1.6,
    backgroundColor: colors.formDivider,
  },

  newsInfo: {
    paddingHorizontal: spacing.regular,
    paddingVertical: spacing.gutter,
    gap: spacing.regular,
  },

  newsTitle: {
    fontSize: typography.size.bodyLarge,
    fontWeight: typography.weight.medium,
    color: colors.newsTitle,
    lineHeight: typography.lineHeight.body,
  },

  newsDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },

  newsDate: {
    fontSize: typography.size.body,
    color: colors.textMuted,
  },

  // PAGINAÇÃO
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.compact,
    marginTop: 'auto',
    marginBottom: spacing.md,
  },

  paginationNumbers: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.compact,
  },

  paginationArrow: {
    width: 34,
    height: 34,
    borderRadius: borders.radius.newsImage,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mutedBackground,
  },

  paginationDisabled: {
    opacity: 0.5,
  },

  paginationNumber: {
    width: 34,
    height: 34,
    borderRadius: borders.radius.newsImage,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mutedBackground,
  },

  paginationActive: {
    backgroundColor: colors.newsAccent,
  },

  paginationNumberText: {
    fontSize: typography.size.small,
    color: colors.paginationText,
    fontWeight: typography.weight.medium,
  },

  paginationActiveText: {
    color: colors.white,
    fontWeight: typography.weight.bold,
  },

  // ESTADOS DA LISTAGEM
  messageContainer: {
    flex: 1,
    minHeight: 250,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.regular,
  },

  messageText: {
    fontSize: typography.size.body,
    color: colors.textMuted,
    textAlign: 'center',
  },

  retryButton: {
    paddingVertical: 9,
    paddingHorizontal: spacing.comfortable,
    backgroundColor: colors.newsAccent,
    borderRadius: borders.radius.sm,
  },

  retryButtonText: {
    fontSize: typography.size.small,
    fontWeight: typography.weight.semibold,
    color: colors.white,
  },
});
