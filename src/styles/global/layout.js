import { StyleSheet } from 'react-native';
import { borders, colors, spacing } from '../theme';

export const layout = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  authHeader: {
    minHeight: '35%',
    borderBottomLeftRadius: borders.radius.header,
    borderBottomRightRadius: borders.radius.header,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authLogo: {
    width: 80,
    height: 80,
    marginBottom: spacing.compact,
    resizeMode: 'contain',
  },
  authFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: colors.white,
    borderRadius: borders.radius.lg,
    padding: spacing.xxl,
    alignItems: 'center',
    elevation: 5,
  },
  mutedScreen: {
    flex: 1,
    backgroundColor: colors.mutedBackground,
  },
  listIcon: {
    marginRight: spacing.lg,
  },
  tabContent: {
    padding: spacing.lg,
    paddingBottom: spacing.tabBottom,
  },
});
