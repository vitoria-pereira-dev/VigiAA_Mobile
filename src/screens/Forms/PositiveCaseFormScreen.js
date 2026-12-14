import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useHeaderHeight } from '@react-navigation/elements';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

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
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled" >
        <View>
          <Text style={styles.label}>Nome do Paciente</Text>
          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            value={nomePaciente}
            onChangeText={setNomePaciente}
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>CPF</Text>
          <TextInput
            style={styles.input}
            placeholder="000.000.000-00"
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="(00) 00000-0000"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Local do Teste</Text>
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

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
            <Text style={styles.submitButtonText}>{loading ? "Enviando..." : "Salvar Caso Positivo"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { height: 90, paddingTop: 35, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  backButton: { marginRight: 15 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  formContainer: { padding: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 5, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#CCC', borderRadius: 8, height: 50, paddingHorizontal: 15, backgroundColor: '#FFF', color: '#000', marginBottom: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#CCC', borderRadius: 8, backgroundColor: '#FFF', marginBottom: 10, justifyContent: 'center' },
  textArea: { height: 100, textAlignVertical: 'top', paddingTop: 12 },
  submitButton: { backgroundColor: '#3AC0ED', height: 50, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  submitButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});