import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

export const headerGradient = {
  colors: [colors.primary, colors.gradientEnd],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 0 },
};

export const notificationIcon = { size: 26, color: colors.black };

export const getTabBarOptions = (bottomInset) => ({
  tabBarStyle: {
    backgroundColor: colors.primary,
    // Altura base (60) + o tamanho da barra do sistema
    height: 60 + bottomInset,
    // Empurra os ícones para cima exatamente o tamanho da barra
    paddingBottom: bottomInset > 0 ? bottomInset : spacing.md,
    paddingTop: spacing.md,
  },
  tabBarActiveTintColor: colors.black,
  tabBarInactiveTintColor: colors.overlay,
});

export default StyleSheet.create({
  header: {
    height: 100,
    paddingTop: spacing.headerTop,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    marginRight: spacing.md,
  },
  headerTitle: {
    fontSize: typography.size.header,
    fontWeight: typography.weight.bold,
    color: colors.black,
  },
});
