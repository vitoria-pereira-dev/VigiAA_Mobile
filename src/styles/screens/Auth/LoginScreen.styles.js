import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  headerGradient: {
    flex: 0.65,
    borderBottomLeftRadius: borders.radius.header,
    borderBottomRightRadius: borders.radius.header,
    padding: spacing.section,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 100, height: 100, marginBottom: spacing.md, resizeMode: 'contain' },
  title: { fontSize: typography.size.display, fontWeight: typography.weight.bold, color: colors.black },
  subtitle: { fontSize: typography.size.bodyLarge, fontWeight: typography.weight.semibold, marginBottom: spacing.xl },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borders.radius.sm,
    height: 50,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  input: { flex: 1, marginLeft: spacing.md, color: colors.black },
  loginButton: {
    width: '100%',
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  errorText: { color: colors.loginError, marginTop: spacing.md, fontSize: typography.size.caption },
  footer: { flex: 0.35, padding: spacing.section, justifyContent: 'center', backgroundColor: colors.white },
  forgotPassword: { color: colors.link, textAlign: 'center', fontWeight: typography.weight.bold, marginBottom: spacing.xl },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.divider },
  dividerText: { marginHorizontal: spacing.md, color: colors.textSecondary, fontSize: typography.size.caption },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: colors.mutedBackground,
    padding: spacing.lg,
    borderRadius: borders.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.width.thin,
    borderColor: colors.divider,
    marginBottom: spacing.xl,
  },
  googleButtonText: { color: colors.black, marginLeft: spacing.md, fontWeight: typography.weight.medium },
  termsText: { textAlign: 'center', color: colors.textSecondary, fontSize: typography.size.caption, marginBottom: spacing.xl },
  termsEmphasis: { fontWeight: typography.weight.bold },

  // Modal Styles
  modalTitle: { fontSize: typography.size.sectionTitle, fontWeight: typography.weight.bold, marginBottom: spacing.md, color: colors.textPrimary },
  modalButtonPrimary: { backgroundColor: colors.primary, width: '100%', height: 45, borderRadius: borders.radius.sm, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  modalButtonPrimaryText: { fontWeight: typography.weight.bold, color: colors.black },
  modalButtonSecondary: { width: '100%', height: 45, justifyContent: 'center', alignItems: 'center' },
  modalButtonSecondaryText: { color: colors.textSecondary, fontWeight: typography.weight.bold },
})
