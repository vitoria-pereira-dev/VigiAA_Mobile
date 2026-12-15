import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.mutedBackground },
  scrollContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.sectionBottom, paddingTop: spacing.xl },
  gpsButton: { backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.regular, borderRadius: borders.radius.sm, marginBottom: spacing.lg, marginHorizontal: spacing.section },
  gpsButtonText: { color: colors.white, fontWeight: typography.weight.bold, fontSize: typography.size.body },
  mandatoryText: { fontSize: typography.size.finePrint, color: colors.textPrimary, marginBottom: spacing.lg },
  gpsIcon: { marginRight: spacing.sm },
  requiredMark: { color: colors.error },
  cepIndicator: { marginLeft: spacing.sm },
  formContainer: { borderTopWidth: borders.width.thin, borderTopColor: colors.formDivider },
  formRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: borders.width.thin, borderBottomColor: colors.formDivider, minHeight: 60 },
  label: { width: 110, fontSize: typography.size.caption, fontWeight: typography.weight.bold, color: colors.black },
  input: { flex: 1, fontSize: typography.size.body, color: colors.textPrimary, paddingVertical: spacing.md, height: 50 },
  pickerContainer: { flex: 1, justifyContent: 'center', color: colors.textPrimary },
  pickerElement: { color: colors.textPrimary, fontSize: typography.size.body },
  bairroWrapper: { flex: 1 },
  customBairroInput: { height: 50, fontSize: typography.size.body, paddingVertical: spacing.md, color: colors.textPrimary },
  radioGroup: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md },
  radioOption: { flexDirection: 'row', alignItems: 'center', marginRight: spacing.xxl },
  radioText: { fontSize: typography.size.body, color: colors.black, marginLeft: spacing.sm },
  submitButton: { backgroundColor: colors.primary, height: 55, borderRadius: borders.radius.sm, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sectionLarge },
  submitButtonText: { color: colors.black, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge },
});
