import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { buttons, forms, layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Auth/RegisterScreen.styles';
import { colors } from '../../styles/theme';

// O mesmo endereço do seu config.py / ngrok
const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !sobrenome || !usuario || !email || !senha || !confirmaSenha) {
      Alert.alert("Aviso", "Preencha todos os campos!");
      return;
    }

    if (senha !== confirmaSenha) {
      Alert.alert("Aviso", "As senhas não coincidem!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          first_name: nome,
          last_name: sobrenome,
          username: usuario,
          email: email,
          password: senha,
          password2: confirmaSenha
        })
      });

      if (response.ok) {
        const responseJson = await response.json();
        Alert.alert("Ative sua conta", responseJson.message);
        navigation.goBack();

      } else {
        const errorData = await response.json();
        Alert.alert("Erro", errorData.error || "Ocorreu um erro ao cadastrar. Tente novamente.");
      }

    }  catch (error) {
      Alert.alert("Erro", error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={layout.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={layout.screen}>
        <LinearGradient
          colors={[colors.primary, colors.gradientEnd]}
          style={layout.authHeader}
        >
          <Image 
            source={require('../../../assets/images/logo-sem-fundo.png')}
            style={layout.authLogo}
          />
          <Text style={texts.authTitle}>VigiAA</Text>
          <Text style={texts.authSubtitle}>Crie sua conta</Text>
        </LinearGradient>

        <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled">
          <View>
            <TextInput
              style={forms.authInput}
              placeholder="Nome"
              value={nome}
              onChangeText={setNome}
              placeholderTextColor={colors.textSecondary}
            />
            <TextInput
              style={forms.authInput}
              placeholder="Sobrenome"
              value={sobrenome}
              onChangeText={setSobrenome}
              placeholderTextColor={colors.textSecondary}
            />
            <TextInput
              style={forms.authInput}
              placeholder="Usuário"
              value={usuario}
              onChangeText={setUsuario}
              autoCapitalize="none"
              placeholderTextColor={colors.textSecondary}
            />
            <TextInput
              style={forms.authInput}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={colors.textSecondary}
            />
            <TextInput
              style={forms.authInput}
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor={colors.textSecondary}
            />
            <TextInput
              style={forms.authInput}
              placeholder="Confirmar senha"
              value={confirmaSenha}
              onChangeText={setConfirmaSenha}
              secureTextEntry
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <TouchableOpacity style={[buttons.authPrimary, styles.registerButton]} onPress={handleRegister} disabled={loading}>
            <Text style={buttons.authText}>{loading ? "Cadastrando..." : "Cadastrar"}</Text>
          </TouchableOpacity>

          <View style={layout.authFooter}>
            <Text style={styles.footerText}>Já possui uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={texts.authLink}>Faça login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
