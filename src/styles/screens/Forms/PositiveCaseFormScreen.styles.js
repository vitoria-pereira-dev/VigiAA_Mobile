import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  header: { height: 90, paddingTop: spacing.sectionLarge, paddingHorizontal: spacing.xl, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderBottomWidth: borders.width.thin, borderBottomColor: colors.divider },
  backButton: { marginRight: spacing.lg },
  headerTitle: { fontSize: 20, fontWeight: typography.weight.bold, color: colors.black },
  pickerContainer: { borderWidth: borders.width.thin, borderColor: colors.inputBorder, borderRadius: borders.radius.sm, backgroundColor: colors.white, marginBottom: spacing.md, justifyContent: 'center' },
  textArea: { height: 100, textAlignVertical: 'top', paddingTop: spacing.regular },
});
