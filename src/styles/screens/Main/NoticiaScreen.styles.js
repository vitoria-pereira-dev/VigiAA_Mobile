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
  },

  // IMAGEM
  newsImage: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: borders.radius.sm,
    backgroundColor: colors.formDivider,
    marginBottom: spacing.regular,
  },

  newsDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },

  newsDate: {
    fontSize: typography.size.bodyLarge,
    color: colors.textMuted,
  },

  // TÍTULO
  newsTitle: {
    fontSize: typography.size.sectionTitle,
    fontWeight: typography.weight.medium,
    color: colors.newsTitle,
    lineHeight: typography.lineHeight.relaxed,
    marginBottom: 14,
  },

  // TEXTO
  newsText: {
    fontSize: typography.size.body,
    color: colors.textPrimary,
    lineHeight: typography.lineHeight.relaxed,
    textAlign: 'left',
  },

  // ESTADO VAZIO
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.section,
    gap: spacing.regular,
  },

  emptyText: {
    fontSize: typography.size.body,
    color: colors.textMuted,
    textAlign: 'center',
  },

});
