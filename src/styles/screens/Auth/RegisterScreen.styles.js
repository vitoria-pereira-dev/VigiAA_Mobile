import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme';

export default StyleSheet.create({
  formContainer: {
    padding: spacing.xxl,
    paddingBottom: spacing.sectionBottom,
  },
  registerButton: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  footerText: { color: colors.textSecondary },
});
