import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Importações com os caminhos corretos que já corrigimos antes
import HomeTab from '../screens/Tabs/HomeTab';
import ExploreTab from '../screens/Tabs/ExploreTab';
import PrevencaoScreen from '../screens/Main/PrevencaoScreen';
import SintomasScreen from '../screens/Main/SintomasScreen';

const Stack = createStackNavigator();

export function AppNavigator() {
  return (
    // initialRouteName="Home" garante que essa seja a primeira tela a carregar
    <Stack.Navigator initialRouteName="Explorar">
      
      <Stack.Screen 
        name="Home" 
        component={HomeTab} 
        options={{ title: 'Início' }} // O título que aparece no topo da tela
      />
      
      <Stack.Screen 
        name="Explorar" 
        component={ExploreTab} 
      />
      
      <Stack.Screen 
        name="Prevencao" 
        component={PrevencaoScreen} 
        options={{ title: 'Prevenção' }}
      />

      <Stack.Screen 
        name="Sintomas" 
        component={SintomasScreen} 
        options={{ title: 'Sintomas' }} // Opcional
      />

    </Stack.Navigator>
  );
}