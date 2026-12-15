import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  label: { width: 110, fontSize: typography.size.caption, fontWeight: typography.weight.bold, color: colors.black },
  radioGroup: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md },
  radioOption: { flexDirection: 'row', alignItems: 'center', marginRight: spacing.xxl },
  radioText: { fontSize: typography.size.body, color: colors.black, marginLeft: spacing.sm },
});
