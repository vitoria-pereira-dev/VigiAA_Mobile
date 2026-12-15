import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ExploreTab from '../screens/Tabs/ExploreTab';
import HomeTab from '../screens/Tabs/HomeTab';
import NewTab from '../screens/Tabs/NewTab';
import ProfileTab from '../screens/Tabs/ProfileTab';
import styles, { getTabBarOptions, headerGradient, notificationIcon } from '../styles/navigation/MainApp.styles';

const Tab = createBottomTabNavigator();

// Cabeçalho Global (mantido intacto)
const CustomHeader = () => (
  <LinearGradient 
    {...headerGradient}
    style={styles.header}
  >
    <View style={styles.headerLeft}>
      <Image source={require('../../assets/images/logo-sem-fundo.png')} style={styles.logo} />
      <Text style={styles.headerTitle}>VigiAA</Text>
    </View>
    <TouchableOpacity onPress={() => console.log('Abrir notificações')}>
      <MaterialCommunityIcons name="bell-outline" {...notificationIcon} />
    </TouchableOpacity>
  </LinearGradient>
);

export default function MainApp() {
  // Pegamos a medida exata da barra de navegação do celular
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        header: () => <CustomHeader />,
        ...getTabBarOptions(insets.bottom),
      }}
    >
      <Tab.Screen 
        name="TabHome" 
        component={HomeTab} 
        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home" size={size} color={color} />
        }}
      />
      <Tab.Screen 
        name="TabNew" 
        component={NewTab} 
        options={{
          title: 'Novo',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="plus-circle-outline" size={size} color={color} />
        }}
      />
      <Tab.Screen 
        name="TabExplore" 
        component={ExploreTab} 
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="compass" size={size} color={color} />
        }}
      />
      <Tab.Screen 
        name="TabProfile" 
        component={ProfileTab} 
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="account" size={size} color={color} />
        }}
      />
    </Tab.Navigator>
  );
}
