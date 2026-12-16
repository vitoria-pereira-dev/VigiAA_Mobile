import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../theme';

export const buttons = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    height: 50,
    borderRadius: borders.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  primaryText: {
    color: colors.black,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.bodyLarge,
  },
  authPrimary: {
    backgroundColor: colors.black,
    minHeight: 50,
    borderRadius: borders.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authText: {
    color: colors.white,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.bodyLarge,
  },
  location: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.regular,
    borderRadius: borders.radius.sm,
    marginBottom: spacing.lg,
    marginHorizontal: spacing.regular,
    paddingHorizontal: spacing.regular,
  },
  locationText: {
    flexShrink: 1,
    textAlign: 'center',
    color: colors.black,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.body,
  },
  locationIcon: {
    marginRight: spacing.sm,
  },
  submitForm: {
    backgroundColor: colors.primary,
    height: 55,
    borderRadius: borders.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sectionLarge,
  },
});
