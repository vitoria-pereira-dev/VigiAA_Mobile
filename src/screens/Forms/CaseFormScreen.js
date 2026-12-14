import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useHeaderHeight } from '@react-navigation/elements';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import neighborhoodsByCity from '../../../assets/data/bairrosPorCidade.json';

const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function CaseFormScreen({ navigation }) {
  const [dataNotificacao, setDataNotificacao] = useState('');
  const [cep, setCep] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [bairro, setBairro] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [testePositivo, setTestePositivo] = useState(null); // null, true ou false
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [loading, setLoading] = useState(false);

  // Estados para municípios de SC, bairros do JSON e controle de exibição
  const [cidadesSC, setCidadesSC] = useState([]);
  const [bairrosDisponiveis, setBairrosDisponiveis] = useState([]);
  const [bairroExterno, setBairroExterno] = useState('');
  const [cidadeNoJson, setCidadeNoJson] = useState(false);
  const [outroBairroAtivo, setOutroBairroAtivo] = useState(false);
  const [carregandoCep, setCarregandoCep] = useState(false);

  const headerHeight = useHeaderHeight();

  const ignorarBuscaReversa = useRef(false);

  // Função para aplicar máscara de data (DD/MM/AAAA)
  const formatData = (text) => {
    let limpo = text.replace(/\D/g, '').slice(0, 8);
    if (limpo.length >= 5) {
      return `${limpo.slice(0, 2)}/${limpo.slice(2, 4)}/${limpo.slice(4)}`;
    } else if (limpo.length >= 3) {
      return `${limpo.slice(0, 2)}/${limpo.slice(2)}`;
    }
    return limpo;
  };

  // Função para aplicar máscara de CEP (00000-000)
  const formatCep = (text) => {
    let limpo = text.replace(/\D/g, '').slice(0, 8);
    if (limpo.length >= 6) {
      return `${limpo.slice(0, 5)}-${limpo.slice(5)}`;
    }
    return limpo;
  };

  // === 1. CARREGAR MUNICÍPIOS DE SANTA CATARINA (IBGE) ===
  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/SC/municipios?orderBy=nome')
      .then((res) => res.json())
      .then((dados) => {
        setCidadesSC(dados);
      })
      .catch(() => {
        Alert.alert('Erro', 'Não foi possível carregar a lista de municípios de SC.');
      });
  }, []);

  // === 2. CARREGAR BAIRROS DO JSON LOCAL (OU ATIVAR INPUT MANUAL) ===
  useEffect(() => {
    if (!municipio) {
      setBairrosDisponiveis([]);
      setCidadeNoJson(false);
      return;
    }

    const normalizar = (str) =>
      str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

    const alvo = normalizar(municipio);
    const listaCidadesSC = neighborhoodsByCity?.['Santa Catarina'] || [];

    const encontrado = listaCidadesSC.find(
      (item) => item.cidade && normalizar(item.cidade) === alvo
    );

    if (encontrado && Array.isArray(encontrado.bairros) && encontrado.bairros.length > 0) {
      let listaFinal = [...encontrado.bairros].sort((a, b) => a.localeCompare(b));

      // Garante que o bairro vindo do ViaCEP ou GPS fique no topo se não existir na lista
      if (bairroExterno && !listaFinal.some((b) => normalizar(b) === normalizar(bairroExterno))) {
        listaFinal = [bairroExterno, ...listaFinal];
      }

      setBairrosDisponiveis(listaFinal);
      setCidadeNoJson(true);
    } else {
      // Cidade não consta no JSON: esconde o select e ativa o input manual
      setBairrosDisponiveis([]);
      setCidadeNoJson(false);
      setOutroBairroAtivo(false);
    }
  }, [municipio, bairroExterno]);

  // === 3. BUSCA AUTOMÁTICA POR CEP (VIACEP) ===
  const handleCepChange = async (text) => {
    const cepFormatado = formatCep(text);
    setCep(cepFormatado);

    const cepLimpo = text.replace(/\D/g, '');
    if (cepLimpo.length !== 8) return;

    setCarregandoCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert('CEP não encontrado', 'Verifique o número digitado.');
        return;
      }

      if (data.uf !== 'SC') {
        Alert.alert('Atenção', 'O CEP informado não pertence a Santa Catarina.');
        return;
      }

      const cidadeMatch = cidadesSC.find(
        (c) => c.nome.toLowerCase() === (data.localidade || '').toLowerCase()
      );
      const nomeCidadeFinal = cidadeMatch ? cidadeMatch.nome : (data.localidade || '');
      
      ignorarBuscaReversa.current = true;
      setRua(data.logradouro || '');
      setMunicipio(nomeCidadeFinal);
      setOutroBairroAtivo(false);

      if (data.bairro) {
        setBairroExterno(data.bairro);
        setBairro(data.bairro);
      } else {
        setBairroExterno('');
        setBairro('');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível consultar o CEP.');
    } finally {
      setCarregandoCep(false);
    }
  };

  // === 4. BUSCA REVERSA DE CEP (MUNICÍPIO + BAIRRO + RUA -> VIACEP) ===
  useEffect(() => {
    // Se a alteração veio do próprio preenchimento por CEP ou GPS, não dispara busca reversa
    if (ignorarBuscaReversa.current) {
      ignorarBuscaReversa.current = false;
      return;
    }

    const ruaLimpa = rua.trim();

    // Dispara sempre que Município, Bairro e Rua (mín. 3 letras) estiverem preenchidos, mesmo que já exista um CEP anterior
    if (!municipio || !bairro.trim() || ruaLimpa.length < 3) {
      return;
    }

    const timer = setTimeout(async () => {
      setCarregandoCep(true);
      try {
        const cidadeEncoded = encodeURIComponent(municipio.trim());
        const ruaEncoded = encodeURIComponent(ruaLimpa);

        const response = await fetch(
          `https://viacep.com.br/ws/SC/${cidadeEncoded}/${ruaEncoded}/json/`
        );
        const resultados = await response.json();

        if (Array.isArray(resultados) && resultados.length > 0) {
          const normalizar = (str) =>
            (str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

          const bairroAlvo = normalizar(bairro);

          const matchExato = resultados.find(
            (item) => normalizar(item.bairro) === bairroAlvo
          );

          const enderecoEncontrado = matchExato || resultados[0];

          if (enderecoEncontrado && enderecoEncontrado.cep) {
            setCep(formatCep(enderecoEncontrado.cep));
          }
        }
      } catch (error) {
        // Falha silenciosa
      } finally {
        setCarregandoCep(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [municipio, bairro, rua]);

  // === 5. LÓGICA DE GPS ===
  const handleGPS = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Aviso", "Permissão de localização negada.");
        return;
      }

      Alert.alert("GPS", "Buscando localização, aguarde...");
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const { latitude: lat, longitude: lon } = location.coords;

      setLatitude(String(lat));
      setLongitude(String(lon));

      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
        { headers: { 'User-Agent': 'VigiAA_Mobile_App' } }
      );

      const data = await response.json();
      if (data && data.address) {
        const cepGps = data.address.postcode || '';
        const cidadeGps = data.address.city || data.address.town || data.address.village || '';
        const bairroGps = data.address.suburb || data.address.neighbourhood || '';

        const cidadeMatch = cidadesSC.find(
          (c) => c.nome.toLowerCase() === cidadeGps.toLowerCase()
        );
        
        ignorarBuscaReversa.current = true;
        setCep(formatCep(cepGps));
        setMunicipio(cidadeMatch ? cidadeMatch.nome : cidadeGps);
        setOutroBairroAtivo(false);
        setBairroExterno(bairroGps);
        setBairro(bairroGps);
        setRua(data.address.road || '');
        Alert.alert("Sucesso", "Endereço preenchido com base na sua localização!");
      }
    } catch (error) {
      Alert.alert("Erro", "Falha ao buscar o GPS.");
    }
  };

  // === 6. LÓGICA DE ENVIO ===
  const handleSubmit = async () => {
    if (!dataNotificacao || !municipio || !bairro.trim() || !rua || !numero || !dataNascimento || testePositivo === null) {
      Alert.alert("Aviso", "Preencha todos os campos obrigatórios (*).");
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('session_token');

      const payload = {
        notification_date: dataNotificacao,
        cep: cep,
        city: municipio,
        neighborhood: bairro.trim(),
        street: rua,
        number: numero,
        birth_date: dataNascimento,
        positive_test: testePositivo,
        latitude: latitude,
        longitude: longitude
      };

      const response = await fetch(`${API_URL}/api/report-case/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        if (testePositivo) {
          Alert.alert(
            "Aviso de Teste Positivo",
            "O paciente deve ser identificado. A Secretaria de Saúde entrará em contato.",
            [{ text: "OK", onPress: () => navigation.navigate('PositiveCaseForm') }]
          );
        } else {
          Alert.alert("Sucesso", "Caso suspeito registrado com sucesso!");
          navigation.goBack();
        }
      } else {
        Alert.alert("Erro", "Falha ao salvar os dados no banco.");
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
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity style={styles.gpsButton} onPress={handleGPS}>
          <MaterialCommunityIcons name="map-marker" size={18} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={styles.gpsButtonText}>Capturar localização pelo GPS</Text>
        </TouchableOpacity>

        <Text style={styles.mandatoryText}>Campos marcados com <Text style={{ color: 'red' }}>*</Text> são obrigatórios</Text>

        <View style={styles.formContainer}>
          <View style={styles.formRow}>
            <Text style={styles.label}>
              Data da notificação<Text style={{ color: 'red' }}>*</Text>
            </Text>
            <TextInput style={styles.input} placeholder="DD/MM/AAAA" placeholderTextColor="#999" value={dataNotificacao} onChangeText={(text) => setDataNotificacao(formatData(text))} keyboardType="numeric" />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>CEP<Text style={{ color: 'red' }}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="00000-000"
              placeholderTextColor="#999"
              value={cep}
              onChangeText={handleCepChange}
              keyboardType="numeric"
              maxLength={9}
            />
            {carregandoCep && <ActivityIndicator size="small" color="#3AC0ED" style={{ marginLeft: 8 }} />}
          </View>

          {/* Select de Município (Santa Catarina) */}
          <View style={styles.formRow}>
            <Text style={styles.label}>MUNICÍPIO<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={municipio}
                onValueChange={(itemValue) => {
                  setMunicipio(itemValue);
                  setBairro('');
                  setBairroExterno('');
                  setOutroBairroAtivo(false);
                }}
              >
                <Picker.Item label="Selecione o município..." value="" />
                {cidadesSC.map((cidade) => (
                  <Picker.Item key={cidade.id} label={cidade.nome} value={cidade.nome} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Campo Bairro: Select se a cidade estiver no JSON, ou Input direto caso contrário */}
          <View style={styles.formRow}>
            <Text style={styles.label}>BAIRRO<Text style={{ color: 'red' }}>*</Text></Text>
            {!municipio || cidadeNoJson ? (
              <View style={styles.bairroWrapper}>
                <View style={styles.pickerContainer}>
                  <Picker
                    style={styles.pickerElement}
                    selectedValue={outroBairroAtivo ? '__OUTRO__' : bairro}
                    enabled={Boolean(municipio)}
                    onValueChange={(itemValue) => {
                      if (itemValue === '__OUTRO__') {
                        setOutroBairroAtivo(true);
                        setBairro('');
                      } else {
                        setOutroBairroAtivo(false);
                        setBairro(itemValue);
                      }
                    }}
                  >
                    <Picker.Item
                      label={municipio ? "Selecione o bairro..." : "Selecione o município primeiro"}
                      value=""
                    />
                    {bairrosDisponiveis.map((itemBairro, index) => (
                      <Picker.Item key={index} label={itemBairro} value={itemBairro} />
                    ))}
                    {Boolean(municipio) && (
                      <Picker.Item label="Outro (digitar manualmente)" value="__OUTRO__" />
                    )}
                  </Picker>
                </View>

                {outroBairroAtivo && (
                  <TextInput
                    style={styles.customBairroInput}
                    placeholder="Digite o nome do bairro"
                    placeholderTextColor="#999"
                    value={bairro}
                    onChangeText={setBairro}
                    autoFocus
                  />
                )}
              </View>
            ) : (
              <TextInput
                style={styles.input}
                placeholder="Digite o nome do bairro"
                placeholderTextColor="#999"
                value={bairro}
                onChangeText={setBairro}
              />
            )}
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>RUA<Text style={{ color: 'red' }}>*</Text></Text>
            <TextInput style={styles.input} placeholder="Digite o nome da rua" placeholderTextColor="#999" value={rua} onChangeText={setRua} />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>NÚMERO<Text style={{ color: 'red' }}>*</Text></Text>
            <TextInput style={styles.input} placeholder="Digite o número" placeholderTextColor="#999" value={numero} onChangeText={setNumero} keyboardType="numeric" />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Data de nascimento<Text style={{ color: 'red' }}>*</Text></Text>
            <TextInput style={styles.input} placeholder="DD/MM/AAAA" placeholderTextColor="#999" value={dataNascimento} onChangeText={(text) => setDataNascimento(formatData(text))} keyboardType="numeric" />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.label}>Teste positivo<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={styles.radioGroup}>

              <TouchableOpacity style={styles.radioOption} onPress={() => setTestePositivo(true)}>
                <MaterialCommunityIcons
                  name={
                    testePositivo === true
                      ? "radiobox-marked"
                      : "radiobox-blank"
                  }
                  size={22}
                  color="#000"
                />
                <Text style={styles.radioText}>Sim</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.radioOption} onPress={() => setTestePositivo(false)}>
                <MaterialCommunityIcons
                  name={
                    testePositivo === false
                      ? "radiobox-marked"
                      : "radiobox-blank"
                  }
                  size={22}
                  color="#000"
                />
                <Text style={styles.radioText}>Não</Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.submitButtonText}>
            {loading ? "CADASTRANDO..." : "CADASTRAR"}
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 20 },
  gpsButton: { backgroundColor: '#3AC0ED', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 8, marginBottom: 15, marginHorizontal: 30 },
  gpsButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  mandatoryText: { fontSize: 11, color: '#333', marginBottom: 15 },
  formContainer: { borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  formRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F0F0', minHeight: 60 },
  label: { width: 110, fontSize: 12, fontWeight: 'bold', color: '#000' },
  input: { flex: 1, fontSize: 14, color: '#333', paddingVertical: 10, height: 50 },
  pickerContainer: { flex: 1, justifyContent: 'center', color: '#333' },
  pickerElement: { color: '#333', fontSize: 14 },
  bairroWrapper: { flex: 1 },
  customBairroInput: { height: 50, fontSize: 14, paddingVertical: 10, color: '#333' },
  radioGroup: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  radioOption: { flexDirection: 'row', alignItems: 'center', marginRight: 25 },
  radioText: { fontSize: 14, color: '#000', marginLeft: 8 },
  submitButton: { backgroundColor: '#3AC0ED', height: 55, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 35 },
  submitButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});