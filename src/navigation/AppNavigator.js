import { createStackNavigator } from '@react-navigation/stack';
import ChangePasswordScreen from '../screens/Auth/ChangePasswordScreen';
import ForgotPasswordScreen from '../screens/Auth/ForgotPasswordScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import CaseFormScreen from '../screens/Forms/CaseFormScreen';
import FocusFormScreen from '../screens/Forms/FocusFormScreen';
import PositiveCaseFormScreen from '../screens/Forms/PositiveCaseFormScreen';
import NoticiaScreen from '../screens/Main/NoticiaScreen';
import NoticiasScreen from '../screens/Main/NoticiasScreen';
import PrevencaoScreen from '../screens/Main/PrevencaoScreen';
import SintomasScreen from '../screens/Main/SintomasScreen';
import MainApp from './MainApp';

const Stack = createStackNavigator();
  
export function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      
      <Stack.Screen 
        name="MainApp"
        component={MainApp} 
        options={{ headerShown: false }}
      />

      <Stack.Screen 
        name="Prevencao" 
        component={PrevencaoScreen} 
        options={{ title: 'Prevenção' }}
      />

      <Stack.Screen 
        name="Sintomas" 
        component={SintomasScreen} 
        options={{ title: 'Sintomas' }} 
      />

      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ headerShown: false, title: 'Login' }}
      />

      <Stack.Screen 
        name="ForgotPassword" 
        component={ForgotPasswordScreen} 
        options={{ headerShown: false, title: 'Recuperar senha' }} 
      />

      <Stack.Screen 
        name="Register" 
        component={RegisterScreen} 
        options={{ headerShown: false, title: 'Cadastro' }} 
      />

      <Stack.Screen 
        name="Noticias" 
        component={NoticiasScreen} 
        options={{ title: 'Notícias' }} 
      />

      <Stack.Screen
        name="Noticia"
        component={NoticiaScreen}
        options={{
          title: 'Notícias',
        }}
      />

      <Stack.Screen 
        name="CaseForm" 
        component={CaseFormScreen}
        options={{ title: 'Formulário de Caso' }} 
      />

      <Stack.Screen 
        name="PositiveCaseForm" 
        component={PositiveCaseFormScreen}
        options={{ title: 'Formulário de Caso Positivo' }}
      />

      <Stack.Screen 
        name="FocusForm" 
        component={FocusFormScreen}
        options={{ title: 'Formulário de Foco' }}
      />

      <Stack.Screen 
        name="ChangePassword" 
        component={ChangePasswordScreen} 
        options={{ title: 'Alterar Senha' }} 
      />

    </Stack.Navigator>
  );
}