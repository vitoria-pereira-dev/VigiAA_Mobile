import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  descriptionRow: { alignItems: 'flex-start', borderBottomWidth: 0 },
  descriptionLabel: { marginTop: spacing.lg },
  label: { width: 100, fontSize: typography.size.caption, fontWeight: typography.weight.bold, color: colors.black },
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
});
