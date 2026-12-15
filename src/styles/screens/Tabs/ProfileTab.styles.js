import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  deleteAccountItem: { borderBottomWidth: 0 },
  deleteAccountText: { color: colors.destructive, fontWeight: typography.weight.bold },
  container: { flex: 1, backgroundColor: colors.white },
  headerProfile: { alignItems: 'center', paddingTop: spacing.section, paddingBottom: spacing.xl },
  avatarContainer: { width: 110, height: 110, borderRadius: 55, backgroundColor: colors.divider, justifyContent: 'center', alignItems: 'center' },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: colors.primary, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: borders.width.thick, borderColor: colors.white },

  fieldsSection: { paddingHorizontal: spacing.lg, marginBottom: spacing.xl },
  fieldContainer: { flexDirection: 'row', alignItems: 'center', height: 55, borderBottomWidth: borders.width.thin, borderBottomColor: colors.menuDivider },
  fieldLabel: { width: 90, fontSize: typography.size.body, fontWeight: typography.weight.bold, color: colors.textPrimary },
  fieldInput: { flex: 1, fontSize: typography.size.subtitle, color: colors.black, paddingVertical: spacing.compact },
  fieldInputEditing: { borderBottomWidth: borders.width.thin, borderBottomColor: colors.primary },
  actionIcons: { width: 60, alignItems: 'flex-end', justifyContent: 'center' },
  editingIcons: { flexDirection: 'row', gap: spacing.md },
  iconBtn: { padding: spacing.compact },

  menuContainer: { borderTopWidth: borders.width.thin, borderTopColor: colors.menuDivider, marginTop: spacing.md },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.comfortable, paddingHorizontal: spacing.xl, borderBottomWidth: borders.width.thin, borderBottomColor: colors.menuDivider },
  menuIcon: { marginRight: spacing.lg },
  menuText: { flex: 1, fontSize: typography.size.bodyLarge, fontWeight: typography.weight.semibold, color: colors.black },
});
