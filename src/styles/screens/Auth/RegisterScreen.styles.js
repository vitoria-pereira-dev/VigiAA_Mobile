import { StyleSheet } from 'react-native';
import { borders, colors, spacing } from '../../theme';

export default StyleSheet.create({
  formContainer: {
    padding: spacing.xxl,
    paddingBottom: spacing.sectionBottom,
  },
  input: {
    borderWidth: borders.width.thin,
    borderColor: colors.inputBorder,
    borderRadius: borders.radius.lg,
    height: 50,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.regular,
    backgroundColor: colors.inputBackground,
    color: colors.black,
  },
  registerButton: {
    backgroundColor: colors.black,
    height: 50,
    borderRadius: borders.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  footerText: { color: colors.textSecondary },
});
