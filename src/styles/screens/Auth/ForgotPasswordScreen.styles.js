import { StyleSheet } from 'react-native';
import { borders, colors, spacing } from '../../theme';

export default StyleSheet.create({
  formContainer: { padding: spacing.xxl, marginTop: spacing.md },
  input: {
    borderWidth: borders.width.thin,
    borderColor: colors.inputBorder,
    borderRadius: borders.radius.lg,
    height: 50,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.inputBackground,
    color: colors.black,
  },
  button: {
    backgroundColor: colors.black,
    height: 50,
    borderRadius: borders.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.compact,
  },
  backLinkContainer: { marginTop: spacing.xl, alignItems: 'center' },
});
