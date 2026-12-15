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
  descriptionRow: { alignItems: 'flex-start', borderBottomWidth: 0 },
  descriptionLabel: { marginTop: spacing.lg },
  formContainer: { borderTopWidth: borders.width.thin, borderTopColor: colors.formDivider },
  formRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: borders.width.thin, borderBottomColor: colors.formDivider, minHeight: 60 },
  label: { width: 100, fontSize: typography.size.caption, fontWeight: typography.weight.bold, color: colors.black },
  input: { flex: 1, fontSize: typography.size.body, color: colors.textPrimary, paddingVertical: spacing.md, height: 50 },
  pickerContainer: { flex: 1, justifyContent: 'center', color: colors.textPrimary },
  pickerElement: { color: colors.textPrimary, fontSize: typography.size.body },
  bairroWrapper: { flex: 1 },
  customBairroInput: { height: 50, fontSize: typography.size.body, paddingVertical: spacing.md, color: colors.textPrimary },
  textArea: { height: 80, textAlignVertical: 'top', marginTop: spacing.compact },

  // Estilos da Galeria
  imageSection: { marginTop: spacing.md, borderTopWidth: borders.width.thin, borderTopColor: colors.formDivider, paddingTop: spacing.lg },
  imageLabel: { fontSize: typography.size.caption, fontWeight: typography.weight.bold, color: colors.black, marginBottom: spacing.md },
  imageScrollContainer: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  imageBtn: { width: 80, height: 80, backgroundColor: colors.formDivider, borderRadius: borders.radius.lg, justifyContent: 'center', alignItems: 'center' },
  imageBtnText: { fontSize: typography.size.finePrint, color: colors.imageAction, marginTop: spacing.compact, fontWeight: typography.weight.medium },

  // Estilo da Miniatura (Thumbnail)
  previewContainer: { width: 80, height: 80, borderRadius: borders.radius.lg, overflow: 'hidden', position: 'relative' },
  previewImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  removeImageBtn: { position: 'absolute', top: 4, right: 4, backgroundColor: colors.removeImage, width: 24, height: 24, borderRadius: borders.radius.lg, justifyContent: 'center', alignItems: 'center' },

  submitButton: { backgroundColor: colors.primary, height: 55, borderRadius: borders.radius.sm, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sectionLarge },
  submitButtonText: { color: colors.black, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge },
});
