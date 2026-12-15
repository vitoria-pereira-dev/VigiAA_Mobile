import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useHeaderHeight } from '@react-navigation/elements';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { buttons, forms, layout } from '../../styles/global';
import styles from '../../styles/screens/Forms/PositiveCaseFormScreen.styles';
import { colors } from '../../styles/theme';

const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function PositiveCaseFormScreen({ navigation }) {
  const [nomePaciente, setNomePaciente] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [testLocation, setTestLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const headerHeight = useHeaderHeight();

  const handleSubmit = async () => {
    if (!nomePaciente) {
      Alert.alert("Aviso", "Preencha o nome do paciente.");
      return;
    }
    
    if (!cpf) {
      Alert.alert("Aviso", "Preencha o CPF do paciente.");
      return;
    }

    if (!phone) {
      Alert.alert("Aviso", "Preencha o telefone do paciente.");
      return;
    }

    if (!testLocation) {
      Alert.alert("Aviso", "Informe o local do teste.");
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('session_token');
      
      const response = await fetch(`${API_URL}/api/casos-positivos/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true'
        },
        
        body: JSON.stringify({
          patient_name: nomePaciente,
          cpf: cpf,
          phone: phone,
          test_location: testLocation
        })
      });

      if (response.ok) {
        Alert.alert("Sucesso", "Caso positivo registrado com sucesso!");
        navigation.navigate('MainApp', { screen: 'TabNew' });
      } else {
        Alert.alert("Erro", "Não foi possível registrar o caso positivo.");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={layout.mutedScreen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView contentContainerStyle={forms.stackedFields} keyboardShouldPersistTaps="handled" >
        <View>
          <Text style={forms.label}>Nome do Paciente</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="Nome completo"
            value={nomePaciente}
            onChangeText={setNomePaciente}
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={forms.label}>CPF</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="000.000.000-00"
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={forms.label}>Telefone</Text>
          <TextInput
            style={forms.outlinedInput}
            placeholder="(00) 00000-0000"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={forms.label}>Local do Teste</Text>
          <View style={styles.pickerContainer}>
            <Picker 
              selectedValue={testLocation}
              onValueChange={(itemValue) => setTestLocation(itemValue)}
            >
              <Picker.Item label="Selecione o local..." value="" enabled={false} />
              <Picker.Item label="Farmácia" value="farmacia" />
              <Picker.Item label="Clínica" value="clinica" />
              <Picker.Item label="Laboratório" value="laboratorio" />
              <Picker.Item label="Hospital" value="hospital" />
              <Picker.Item label="Médico da família" value="medico-da-familia" />
            </Picker>
          </View>

          <TouchableOpacity style={buttons.primary} onPress={handleSubmit} disabled={loading}>
            <Text style={buttons.primaryText}>{loading ? "Enviando..." : "Salvar Caso Positivo"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
