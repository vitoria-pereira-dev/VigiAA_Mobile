import { uuid } from 'expo';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useHeaderHeight } from '@react-navigation/elements';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { buttons, forms, layout } from '../../styles/global';
import styles from '../../styles/screens/Forms/FocusFormScreen.styles';
import neighborhoodsByCity from '../../../assets/data/bairrosPorCidade.json';
import { colors } from '../../styles/theme';

const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function FocusFormScreen({ navigation }) {
  const [cep, setCep] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [bairro, setBairro] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [descricao, setDescricao] = useState('');
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const headerHeight = useHeaderHeight();

  // Estados para municípios de SC, bairros do JSON e controle de exibição
  const [cidadesSC, setCidadesSC] = useState([]);
  const [bairrosDisponiveis, setBairrosDisponiveis] = useState([]);
  const [bairroExterno, setBairroExterno] = useState('');
  const [cidadeNoJson, setCidadeNoJson] = useState(false);
  const [outroBairroAtivo, setOutroBairroAtivo] = useState(false);
  const [carregandoCep, setCarregandoCep] = useState(false);

  // Array para guardar até 5 imagens
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pendingUpload, setPendingUpload] = useState(null);
  const submitting = useRef(false);
  
  const ignorarBuscaReversa = useRef(false);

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

  // === LÓGICA DE IMAGENS ===
  const pickImageGaleria = async () => {
    if (images.length >= 5) {
      Alert.alert('Limite atingido', 'Você pode anexar no máximo 5 imagens.');
      return;
    }
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Aviso', 'Permissão negada para acessar a galeria.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsMultipleSelection: true,
      selectionLimit: 5 - images.length,
    });

    if (!result.canceled && result.assets) {
      const novasImagens = result.assets.map(asset => asset.uri);
      setImages(prev => [...prev, ...novasImagens].slice(0, 5));
    }
  };

  const pickImageCamera = async () => {
    if (images.length >= 5) {
      Alert.alert('Limite atingido', 'Você pode anexar no máximo 5 imagens.');
      return;
    }
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return;

    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });

    if (!result.canceled && result.assets) {
      setImages(prev => [...prev, result.assets[0].uri]);
    }
  };

  const removerImagem = (indexParaRemover) => {
    setImages(prev => prev.filter((_, index) => index !== indexParaRemover));
  };

  // === LÓGICA DE GPS ===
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

  // === LÓGICA DE ENVIO ===
  const createFocus = (token) => {
    return fetch(`${API_URL}/api/app-focos/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'ngrok-skip-browser-warning': 'true'
      },
      body: JSON.stringify({
        cep: cep,
        city: municipio,
        neighborhood: bairro.trim(),
        street: rua,
        number: numero,
        description: descricao,
        latitude: latitude,
        longitude: longitude
      })
    });
  };

  const handleSubmit = async () => {
    if (submitting.current || (pendingUpload && !pendingUpload.focusId)) return;

    if (!pendingUpload && (!municipio || !bairro.trim() || !rua || !numero)) {
      Alert.alert("Aviso", "Preencha todos os campos obrigatórios (*).");
      return;
    }

    submitting.current = true;
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('session_token');
      let focusId = pendingUpload?.focusId;
      const attachments = pendingUpload?.images ?? images.map(uri => ({ uri, uploadId: uuid.v4() }));

      if (!pendingUpload) {
        const response = await createFocus(token);
        if (!response.ok) {
          Alert.alert("Erro", "Falha ao salvar os dados do foco no banco.");
          return;
        }

        if (images.length === 0) {
          Alert.alert("Sucesso", "Foco cadastrado com sucesso!");
          navigation.goBack();
          return;
        }

        const data = await response.json().catch(() => null);
        focusId = data?.id;
        if (!(Number.isInteger(focusId) && focusId > 0) &&
            !(typeof focusId === 'string' && focusId.trim())) {
          setPendingUpload({ focusId: null });
          return;
        }
      }

      const remaining = [];
      for (const attachment of attachments) {
        try {
          const result = await FileSystem.uploadAsync(
            `${API_URL}/api/app-focos/${encodeURIComponent(focusId)}/images/`,
            attachment.uri,
            {
              httpMethod: 'POST',
              uploadType: FileSystem.FileSystemUploadType.MULTIPART,
              fieldName: 'photo',
              parameters: { upload_id: attachment.uploadId },
              mimeType: 'image/jpeg',
              headers: {
                'Authorization': `Bearer ${token}`,
                'ngrok-skip-browser-warning': 'true'
              },
            }
          );
          if (!(result.status >= 200 && result.status < 300)) remaining.push(attachment);
        } catch {
          // Sem confirmação do servidor, mantenha a foto para reenvio.
          remaining.push(attachment);
        }
      }

      if (remaining.length) {
        setPendingUpload({ focusId, images: remaining });
        return;
      }

      Alert.alert("Sucesso", "Foco e imagens cadastrados com sucesso!");
      navigation.goBack();
    } catch {
      Alert.alert("Erro", "Não foi possível confirmar o envio. Verifique sua conexão.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator style={layout.mutedScreen} size="large" accessibilityLabel="Enviando" />;
  }

  if (pendingUpload) {
    return (
      <ScrollView style={layout.mutedScreen} contentContainerStyle={forms.scrollContent}>
        <Text style={styles.imageLabel}>Foco cadastrado</Text>
        {pendingUpload.focusId ? (
          <>
            <Text style={forms.requiredNotice}>
              Imagens confirmadas pelo servidor: {images.length - pendingUpload.images.length} de {images.length}.
              {' '}Reenvie as fotos abaixo antes de sair. Ao sair, você perderá a opção de reenvio.
            </Text>
            <ScrollView horizontal contentContainerStyle={styles.imageScrollContainer}>
              {pendingUpload.images.map(({ uri, uploadId }) => (
                <View key={uploadId} style={styles.previewContainer}>
                  <Image source={{ uri }} style={styles.previewImage} />
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity style={buttons.submitForm} onPress={handleSubmit}>
              <Text style={buttons.primaryText}>REENVIAR IMAGENS PENDENTES</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={forms.requiredNotice}>
            O servidor não informou o identificador do foco. As imagens não foram enviadas.
            {' '}Verifique o cadastro antes de registrar outro foco.
          </Text>
        )}
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={layout.mutedScreen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView contentContainerStyle={forms.scrollContent} keyboardShouldPersistTaps="handled">

        <TouchableOpacity style={buttons.location} onPress={handleGPS}>
          <MaterialCommunityIcons name="map-marker" size={18} color={colors.black} style={buttons.locationIcon} />
          <Text style={buttons.locationText}>Capturar localização pelo GPS</Text>
        </TouchableOpacity>

        <Text style={forms.requiredNotice}>
          Campos marcados com <Text style={forms.requiredMark}>*</Text> são obrigatórios
        </Text>

        <View style={forms.rows}>
          <View style={forms.row}>
            <Text style={styles.label}>CEP<Text style={forms.requiredMark}>*</Text></Text>
            <TextInput
              style={forms.rowInput}
              placeholder="00000-000"
              placeholderTextColor={colors.textSecondary}
              value={cep}
              onChangeText={handleCepChange}
              keyboardType="numeric"
              maxLength={9}
            />
            {carregandoCep && <ActivityIndicator size="small" color={colors.primary} style={forms.cepIndicator} />}
          </View>

          {/* Select de Município (Santa Catarina) */}
          <View style={forms.row}>
            <Text style={styles.label}>MUNICÍPIO<Text style={forms.requiredMark}>*</Text></Text>
            <View style={forms.pickerContainer}>
              <Picker
                selectedValue={municipio}
                onValueChange={(itemValue) => {
                  setMunicipio(itemValue);
                  setBairro('');
                  setBairroExterno('');
                  setOutroBairroAtivo(false);
                }}
              >
                <Picker.Item label="Selecione" value="" />
                {cidadesSC.map((cidade) => (
                  <Picker.Item key={cidade.id} label={cidade.nome} value={cidade.nome} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Campo Bairro: Select se a cidade estiver no JSON, ou Input direto caso contrário */}
          <View style={forms.row}>
            <Text style={styles.label}>BAIRRO<Text style={forms.requiredMark}>*</Text></Text>
            {!municipio || cidadeNoJson ? (
              <View style={forms.neighborhoodWrapper}>
                <View style={forms.pickerContainer}>
                  <Picker
                    style={forms.picker}
                    selectedValue={outroBairroAtivo ? '__OUTRO__' : bairro}
                    enabled={Boolean(municipio)}
                    accessibilityLabel={municipio ? "Bairro" : "Bairro. Selecione o município primeiro."}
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
                      label={municipio ? "Selecione" : "—"}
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
                    style={forms.customNeighborhoodInput}
                    placeholder="Nome do bairro"
                    placeholderTextColor={colors.textSecondary}
                    value={bairro}
                    onChangeText={setBairro}
                    autoFocus
                  />
                )}
              </View>
            ) : (
              <TextInput
                style={forms.rowInput}
                placeholder="Nome do bairro"
                placeholderTextColor={colors.textSecondary}
                value={bairro}
                onChangeText={setBairro}
              />
            )}
          </View>

          <View style={forms.row}>
            <Text style={styles.label}>RUA<Text style={forms.requiredMark}>*</Text></Text>
            <TextInput style={forms.rowInput} placeholder="Nome da rua" placeholderTextColor={colors.textSecondary} value={rua} onChangeText={setRua} />
          </View>

          <View style={forms.row}>
            <Text style={styles.label}>NÚMERO<Text style={forms.requiredMark}>*</Text></Text>
            <TextInput style={forms.rowInput} placeholder="Digite o número" placeholderTextColor={colors.textSecondary} value={numero} onChangeText={setNumero} keyboardType="numeric" />
          </View>

          <View style={[forms.row, styles.descriptionRow]}>
            <Text style={[styles.label, styles.descriptionLabel]}>DESCRIÇÃO</Text>
            <TextInput
              style={[forms.rowInput, styles.textArea]}
              placeholder="Descreva a situação do local."
              placeholderTextColor={colors.textSecondary}
              value={descricao}
              onChangeText={setDescricao}
              multiline
            />
          </View>
        </View>

        {/* SEÇÃO DE IMAGENS COM MINIATURAS */}
        <View style={styles.imageSection}>
          <Text style={styles.imageLabel}>IMAGENS ({images.length}/5)</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.imageScrollContainer}>
            {images.length < 5 && (
              <>
                <TouchableOpacity style={styles.imageBtn} onPress={pickImageGaleria}>
                  <MaterialCommunityIcons name="image-multiple-outline" size={28} color={colors.imageAction} />
                  <Text style={styles.imageBtnText}>Galeria</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.imageBtn} onPress={pickImageCamera}>
                  <MaterialCommunityIcons name="camera-outline" size={28} color={colors.imageAction} />
                  <Text style={styles.imageBtnText}>Câmera</Text>
                </TouchableOpacity>
              </>
            )}

            {images.map((uri, index) => (
              <View key={index} style={styles.previewContainer}>
                <Image source={{ uri }} style={styles.previewImage} />
                <TouchableOpacity
                  style={styles.removeImageBtn}
                  accessibilityRole="button"
                  accessibilityLabel={`Remover imagem ${index + 1}`}
                  hitSlop={4}
                  onPress={() => removerImagem(index)}
                >
                  <MaterialCommunityIcons name="close" size={16} color={colors.white} />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        <TouchableOpacity style={buttons.submitForm} onPress={handleSubmit}>
          <Text style={buttons.primaryText}>CADASTRAR</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}
