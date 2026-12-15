import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHeaderHeight } from '@react-navigation/elements';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { buttons, forms } from '../../styles/global';
import styles from '../../styles/screens/Auth/ChangePasswordScreen.styles';
import { colors } from '../../styles/theme';

const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function ChangePasswordScreen({ navigation }) {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const headerHeight = useHeaderHeight();

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Aviso", "Preencha todos os campos.");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Aviso", "A nova senha e a confirmação não coincidem.");
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('session_token');

      const response = await fetch(`${API_URL}/api/change-password/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          old_password: oldPassword,
          new_password: newPassword
        })
      });

      if (response.ok) {
        Alert.alert("Sucesso", "Senha alterada com sucesso!");
        navigation.goBack();
      } else {
        Alert.alert("Erro", "Senha atual incorreta ou dados inválidos.");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView contentContainerStyle={forms.stackedFields} keyboardShouldPersistTaps="handled">
        <View>
          <Text style={forms.label}>Senha Atual</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="Digite sua senha atual"
            value={oldPassword}
            onChangeText={setOldPassword}
            secureTextEntry
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={forms.label}>Nova Senha</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="Digite a nova senha"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
          />

          <Text style={forms.label}>Confirmar Nova Senha</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="Confirme a nova senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
          />

          <TouchableOpacity style={buttons.primary} onPress={handleChangePassword} disabled={loading}>
            <Text style={buttons.primaryText}>{loading ? "Salvando..." : "Atualizar Senha"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
