import { useHeaderHeight } from '@react-navigation/elements';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { buttons, forms, layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Auth/ForgotPasswordScreen.styles';
import { colors } from '../../styles/theme';

const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const headerHeight = useHeaderHeight();

  const handlePasswordReset = async () => {
    if (!email) {
      Alert.alert("Aviso", "Digite o seu e-mail cadastrado.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/password-reset-request/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ email: email })
      });

      if (response.ok) {
        Alert.alert("Sucesso", "Caso haja uma conta vinculada ao e-mail informado, instruções de recuperação serão enviadas para o e-mail cadastrado.");
        navigation.goBack();
      } else {
        Alert.alert("Erro", "E-mail não encontrado ou inválido.");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={layout.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}  
    >
      <LinearGradient colors={[colors.primary, colors.gradientEnd]} style={layout.authHeader}>
        <Image source={require('../../../assets/images/logo-sem-fundo.png')} style={layout.authLogo} />
        <Text style={texts.authTitle}>VigiAA</Text>
        <Text style={texts.authSubtitle}>Recuperar Senha</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled">
        <Text style={texts.centeredMessage}>
          Insira o e-mail associado à sua conta para receber as instruções de redefinição de senha.
        </Text>

        <TextInput
          style={forms.authInput}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={colors.textSecondary}
        />

        <TouchableOpacity style={[buttons.authPrimary, styles.button]} onPress={handlePasswordReset} disabled={loading}>
          <Text style={buttons.authText}>{loading ? "Enviando..." : "Enviar Instruções"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backLinkContainer}>
          <Text style={texts.authLink}>Voltar para o Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
