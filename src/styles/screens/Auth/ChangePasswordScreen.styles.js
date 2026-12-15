import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.pageBackground },
  header: { height: 90, paddingTop: spacing.sectionLarge, paddingHorizontal: spacing.xl, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderBottomWidth: borders.width.thin, borderBottomColor: colors.divider },
  backButton: { marginRight: spacing.lg },
  headerTitle: { fontSize: 20, fontWeight: typography.weight.bold, color: colors.black },
});
