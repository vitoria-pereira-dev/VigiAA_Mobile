import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../theme';

export const forms = StyleSheet.create({
  stackedFields: {
    padding: spacing.xl,
  },
  label: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.compact,
    marginTop: spacing.md,
  },
  authInput: {
    borderWidth: borders.width.thin,
    borderColor: colors.inputBorder,
    borderRadius: borders.radius.lg,
    height: 50,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.regular,
    backgroundColor: colors.inputBackground,
    color: colors.black,
  },
  outlinedInput: {
    borderWidth: borders.width.thin,
    borderColor: colors.inputBorder,
    borderRadius: borders.radius.sm,
    height: 50,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.white,
    color: colors.black,
    marginBottom: spacing.md,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sectionBottom,
    paddingTop: spacing.xl,
  },
  requiredNotice: {
    fontSize: typography.size.caption,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  requiredMark: {
    color: colors.requiredMark,
  },
  cepIndicator: {
    marginLeft: spacing.sm,
  },
  rows: {
    borderTopWidth: borders.width.thin,
    borderTopColor: colors.formDivider,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: borders.width.thin,
    borderBottomColor: colors.formDivider,
    minHeight: 60,
  },
  rowInput: {
    flex: 1,
    fontSize: typography.size.body,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
    height: 50,
  },
  pickerContainer: {
    flex: 1,
    justifyContent: 'center',
    color: colors.textPrimary,
  },
  picker: {
    color: colors.textPrimary,
    fontSize: typography.size.body,
  },
  neighborhoodWrapper: {
    flex: 1,
  },
  customNeighborhoodInput: {
    height: 50,
    fontSize: typography.size.body,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
  },
});
