import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  headerGradient: {
    height: '35%',
    borderBottomLeftRadius: borders.radius.header,
    borderBottomRightRadius: borders.radius.header,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 80, height: 80, marginBottom: spacing.compact, resizeMode: 'contain' },
  title: { fontSize: typography.size.title, fontWeight: typography.weight.bold, color: colors.black },
  subtitle: { fontSize: typography.size.subtitle, fontWeight: typography.weight.semibold, color: colors.black },
  formContainer: { padding: spacing.xxl, marginTop: spacing.md },
  instructionText: { fontSize: typography.size.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl, lineHeight: typography.lineHeight.body },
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
  buttonText: { color: colors.white, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge },
  backLinkContainer: { marginTop: spacing.xl, alignItems: 'center' },
  backLinkText: { color: colors.link, fontWeight: typography.weight.bold },
});
