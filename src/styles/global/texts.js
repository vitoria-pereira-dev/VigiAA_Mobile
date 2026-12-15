import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

export const texts = StyleSheet.create({
  authTitle: {
    fontSize: typography.size.title,
    fontWeight: typography.weight.bold,
    color: colors.black,
  },
  authSubtitle: {
    fontSize: typography.size.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.black,
  },
  centeredMessage: {
    fontSize: typography.size.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: typography.lineHeight.body,
  },
  authPrompt: {
    color: colors.textSecondary,
  },
  authLink: {
    color: colors.link,
    fontWeight: typography.weight.bold,
  },
  newsMessage: {
    fontSize: typography.size.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: typography.size.small,
    color: colors.textSecondary,
  },
});
