import { StyleSheet } from 'react-native';

export const headerGradient = {
  colors: ['#3AC0ED', '#72FC90'],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 0 },
};

export const notificationIcon = { size: 26, color: '#000' };

export const getTabBarOptions = (bottomInset) => ({
  tabBarStyle: {
    backgroundColor: '#3AC0ED',
    // Altura base (60) + o tamanho da barra do sistema
    height: 60 + bottomInset,
    // Empurra os ícones para cima exatamente o tamanho da barra
    paddingBottom: bottomInset > 0 ? bottomInset : 10,
    paddingTop: 10,
  },
  tabBarActiveTintColor: '#000',
  tabBarInactiveTintColor: 'rgba(0,0,0,0.5)',
});

export default StyleSheet.create({
  header: {
    height: 100,
    paddingTop: 45,
    paddingHorizontal: 20,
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
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
});
