import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHeaderHeight } from '@react-navigation/elements';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
WebBrowser.maybeCompleteAuthSession();

// Substitua pelo seu IP ou link do Ngrok
const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev"; 

const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export default function LoginScreen({ navigation }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeModal, setActiveModal] = useState(null);
  const [resending, setResending] = useState(false);
  const headerHeight = useHeaderHeight();

  // --- LOGIN TRADICIONAL ---
  const handleLogin = async () => {
    if (!identifier || !password) {
      setErrorMsg("Preencha todos os campos");
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_URL}/api/token/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ username: identifier, password: password })
      });

      if (response.ok) {
        const data = await response.json();
        await AsyncStorage.setItem('session_token', data.access);
        navigation.replace('MainApp');

      } else {
        const errorData = await response.json();

        if (errorData.code === 'ACCOUNT_INACTIVE') {
          setActiveModal('inactiveAccount');

        } else {

          if (errorData.detail) {
            setErrorMsg(errorData.detail);
          } else {
            setErrorMsg("Email/usuário ou senha incorretos.");
          }
        }
      }

    } catch (error) {
      setErrorMsg("Erro de conexão com a internet.");
    } finally {
      setLoading(false);
    }
  }

  // --- LOGIN COM GOOGLE ---
  // const handleGoogleLogin = async () => {
  //   setLoading(true);
  //   setErrorMsg('Aguardando navegador...');
  //   console.log("1. Iniciando login com Google...");
    
  //   const loginId = generateUUID();
  //   const authUrl = `${API_URL}/api/start-login/?login_id=${loginId}`;

  //   try {
  //     // 1. Configura o polling PRIMEIRO para garantir que ele comece a rodar
  //     console.log("2. Configurando o setInterval para o polling...");
  //     let attempts = 0;
  //     const maxAttempts = 30;

  //     const checkLoginInterval = setInterval(async () => {
  //       attempts++;
  //       console.log(`[Polling #${attempts}] Tentando buscar token no backend...`);

  //       if (attempts >= maxAttempts) {
  //         console.log("[Polling] Tempo limite esgotado!");
  //         clearInterval(checkLoginInterval);
  //         setErrorMsg("Tempo limite esgotado.");
  //         setLoading(false);
  //         return;
  //       }

  //       try {
  //         const checkUrl = `${API_URL}/api/check-login/?login_id=${loginId}`;
          
  //         const res = await fetch(checkUrl, {
  //           headers: { 'ngrok-skip-browser-warning': 'true' }
  //         });
          
  //         console.log(`[Polling #${attempts}] Resposta do backend - Status:`, res.status);

  //         if (res.ok) {
  //           const data = await res.json();
  //           console.log(`[Polling #${attempts}] Dados retornados:`, data);
            
  //           if (data.status === 'success' && data.access_token) {
  //             console.log("[Sucesso] Token obtido! Parando polling.");
  //             clearInterval(checkLoginInterval);
              
  //             const tokenReal = typeof data.access_token === 'object' 
  //               ? (data.access_token.access || data.access_token.access_token) 
  //               : data.access_token;

  //             await AsyncStorage.setItem('session_token', tokenReal);
  //             setErrorMsg('Conectado! Redirecionando...');
              
  //             setTimeout(() => {
  //               navigation.replace('MainApp');
  //             }, 1000);
  //           }
  //         }
  //       } catch (err) {
  //         // Agora mostraremos o erro exato no console caso o fetch falhe (ex: erro de rede)
  //         console.log(`[Polling #${attempts}] Erro na requisição fetch:`, err.message);
  //       }
  //     }, 2000);

  //     // 2. Abre o navegador DEPOIS de iniciar o polling
  //     console.log("3. Abrindo navegador com URL:", authUrl);
  //     await Linking.openURL(authUrl);
  //     console.log("4. Navegador aberto com sucesso.");

  //   } catch (error) {
  //     console.log("ERRO GERAL no try/catch principal:", error);
  //     setErrorMsg("Erro ao abrir o Google");
  //     setLoading(false);
  //   }
  // }

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg('Aguardando autenticação...');
    
    const loginId = generateUUID();
    const authUrl = `${API_URL}/api/start-login/?login_id=${loginId}`;

    try {
      // Abre o navegador e trava a execução aqui até o usuário fechar a aba (ou clicar no botão)
      const result = await WebBrowser.openAuthSessionAsync(authUrl);

      console.log("Resultado do WebBrowser:", result);

      setErrorMsg('Verificando login...');
      
      // Assim que a aba fecha, buscamos o token no cache do Django
      const checkUrl = `${API_URL}/api/check-login/?login_id=${loginId}`;
      const res = await fetch(checkUrl, {
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });

      if (res.ok) {
        const data = await res.json();
        
        if (data.status === 'success' && data.access_token) {
          const tokenReal = typeof data.access_token === 'object' 
            ? (data.access_token.access || data.access_token.access_token) 
            : data.access_token;

          await AsyncStorage.setItem('session_token', tokenReal);
          setErrorMsg('Conectado! Redirecionando...');
          
          setTimeout(() => {
            navigation.replace('MainApp');
          }, 500);
          return;
        }
      }

      setErrorMsg('Login não concluído.');
      setLoading(false);

    } catch (error) {
      console.log("Erro no fluxo do WebBrowser:", error);
      setErrorMsg("Erro ao autenticar com o Google.");
      setLoading(false);
    }
  }

  const handleResendEmail = async () => {
    setResending(true);
    try {
      const response = await fetch(`${API_URL}/api/resend-activation/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ identifier: identifier })
      });

      if (response.ok) {
        Alert.alert("E-mail reenviado", "Um link de ativação foi reenviado para o seu endereço de e-mail. Por favor, verifique sua caixa de entrada e confirme seu e-mail para ativar a conta.");
        setActiveModal(null);
      
      } else {
        const errorData = await response.json();
        let errorMsg = "Não foi possível reenviar o e-mail no momento.";

        const keys = Object.keys(errorData);
        if (keys.length > 0) {
          const firstKey = keys[0];
          const messageDetail = Array.isArray(errorData[firstKey]) 
            ? errorData[firstKey][0] 
            : errorData[firstKey];
          errorMsg = messageDetail;
        } else if (errorData.detail) {
          errorMsg = errorData.detail;
        }

        Alert.alert("Aviso", errorMsg);
      }

    } catch (error) {
      Alert.alert("Erro", "Falha de conexão com o servidor. Verifique sua internet.");

    } finally {
      setResending(false);
      setActiveModal(null);
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
      >
        <LinearGradient
          colors={['#3AC0ED', '#72FC90']}
          style={styles.headerGradient}
        >
          <Image 
            source={require('../../../assets/images/logo-sem-fundo.png')} 
            style={styles.logo} 
          />
          <Text style={styles.title}>VigiAA</Text>
          <Text style={styles.subtitle}>Entre na sua conta</Text>

            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="email-outline" size={20} color="#777" />
              <TextInput
                style={styles.input}
                placeholder="Nome de Usuário ou Email"
                value={identifier}
                onChangeText={setIdentifier}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="lock-outline" size={20} color="#777" />
              <TextInput
                style={styles.input}
                placeholder="Senha"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
            <Text style={styles.loginButtonText}>{loading ? "Conectando..." : "Continue"}</Text>
          </TouchableOpacity>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        </LinearGradient>

        {/* Parte Inferior */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* --- O BOTÃO AGORA CHAMA A FUNÇÃO --- */}
          <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin} disabled={loading}>
            <MaterialCommunityIcons name="google" size={20} color="#DB4437" />
            <Text style={styles.googleButtonText}>Continue com Google</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            Ao clicar em continuar, você aceita nossos{"\n"}
            <Text style={{ fontWeight: 'bold' }}>Termos de Serviço</Text> e <Text style={{ fontWeight: 'bold' }}>Política de Privacidade</Text>
          </Text>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Não possui uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Crie sua conta aqui</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={activeModal === 'inactiveAccount'}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Conta não ativada</Text>
            <Text style={styles.modalText}>
              Sua conta ainda não foi ativada. Verifique seu e-mail ou clique no botão abaixo para receber um novo link de confirmação.
            </Text>

            <TouchableOpacity 
              style={styles.modalButtonPrimary} 
              onPress={handleResendEmail} 
              disabled={resending}
            >
              <Text style={styles.modalButtonPrimaryText}>
                {resending ? "Enviando..." : "Reenviar e-mail de ativação"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.modalButtonSecondary} 
              onPress={() => setActiveModal(null)}
              >
              <Text style={styles.modalButtonSecondaryText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  headerGradient: {
    flex: 0.65,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 100, height: 100, marginBottom: 10, resizeMode: 'contain' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#000' },
  subtitle: { fontSize: 16, fontWeight: '600', marginBottom: 20 },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 8,
    height: 50,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  input: { flex: 1, marginLeft: 10, color: '#000' },
  loginButton: {
    backgroundColor: '#000',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  errorText: { color: 'red', marginTop: 10, fontSize: 12 },
  footer: { flex: 0.35, padding: 30, justifyContent: 'center', backgroundColor: '#FFF' },
  forgotPassword: { color: '#1D76D2', textAlign: 'center', fontWeight: 'bold', marginBottom: 20 },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E0E0E0' },
  dividerText: { marginHorizontal: 10, color: '#999', fontSize: 12 },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 20,
  },
  googleButtonText: { color: '#000', marginLeft: 10, fontWeight: '500' },
  termsText: { textAlign: 'center', color: '#999', fontSize: 11, marginBottom: 20 },
  registerContainer: { flexDirection: 'row', justifyContent: 'center' },
  registerText: { color: '#999' },
  registerLink: { color: '#1D76D2', fontWeight: 'bold' },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#FFF', borderRadius: 12, padding: 25, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  modalText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  modalButtonPrimary: { backgroundColor: '#3AC0ED', width: '100%', height: 45, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  modalButtonPrimaryText: { fontWeight: 'bold', color: '#000' },
  modalButtonSecondary: { width: '100%', height: 45, justifyContent: 'center', alignItems: 'center' },
  modalButtonSecondaryText: { color: '#888', fontWeight: 'bold' },
})