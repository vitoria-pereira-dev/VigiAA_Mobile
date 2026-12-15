import { StyleSheet } from 'react-native';
import { borders, colors, spacing } from '../../theme';

export default StyleSheet.create({
  pickerContainer: { borderWidth: borders.width.thin, borderColor: colors.inputBorder, borderRadius: borders.radius.sm, backgroundColor: colors.white, marginBottom: spacing.md, justifyContent: 'center' },
});
