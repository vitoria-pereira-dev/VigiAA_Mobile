import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.pageBackground },
  header: { height: 90, paddingTop: spacing.sectionLarge, paddingHorizontal: spacing.xl, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderBottomWidth: borders.width.thin, borderBottomColor: colors.divider },
  backButton: { marginRight: spacing.lg },
  headerTitle: { fontSize: 20, fontWeight: typography.weight.bold, color: colors.black },
  formContainer: { padding: spacing.xl },
  label: { fontSize: typography.size.body, fontWeight: typography.weight.bold, color: colors.textPrimary, marginBottom: spacing.compact, marginTop: spacing.md },
  input: { borderWidth: borders.width.thin, borderColor: colors.inputBorder, borderRadius: borders.radius.sm, height: 50, paddingHorizontal: spacing.lg, backgroundColor: colors.white, color: colors.black, marginBottom: spacing.md },
  button: { backgroundColor: colors.primary, height: 50, borderRadius: borders.radius.sm, alignItems: 'center', justifyContent: 'center', marginTop: spacing.xl },
  buttonText: { color: colors.black, fontWeight: typography.weight.bold, fontSize: typography.size.bodyLarge },
});
