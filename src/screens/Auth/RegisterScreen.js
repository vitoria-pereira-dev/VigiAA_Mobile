import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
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
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        <LinearGradient
          colors={[colors.primary, colors.gradientEnd]}
          style={styles.headerGradient}
        >
          <Image 
            source={require('../../../assets/images/logo-sem-fundo.png')}
            style={styles.logo} 
          />
          <Text style={styles.title}>VigiAA</Text>
          <Text style={styles.subtitle}>Crie sua conta</Text>
        </LinearGradient>

        <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled">
          <View>
            <TextInput
              style={styles.input}
              placeholder="Nome"
              value={nome}
              onChangeText={setNome}
              placeholderTextColor={colors.textHint}
            />
            <TextInput
              style={styles.input}
              placeholder="Sobrenome"
              value={sobrenome}
              onChangeText={setSobrenome}
              placeholderTextColor={colors.textHint}
            />
            <TextInput
              style={styles.input}
              placeholder="Usuário"
              value={usuario}
              onChangeText={setUsuario}
              autoCapitalize="none"
              placeholderTextColor={colors.textHint}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={colors.textHint}
            />
            <TextInput
              style={styles.input}
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor={colors.textHint}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirmar senha"
              value={confirmaSenha}
              onChangeText={setConfirmaSenha}
              secureTextEntry
              placeholderTextColor={colors.textHint}
            />
          </View>

          <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
            <Text style={styles.registerButtonText}>{loading ? "Cadastrando..." : "Cadastrar"}</Text>
          </TouchableOpacity>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Já possui uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Faça login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
