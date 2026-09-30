import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';

const LINK_COLOR = "#0077B6";

// Pegamos a largura da tela e subtraímos o padding (15 de cada lado = 30)
// Isso garante que cada imagem do carrossel ocupe exatamente o espaço disponível
const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 30;

export default function ExploreTab({ navigation }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0); // Estado para controlar as bolinhas

  // Dados do carrossel: Você pode adicionar ou mudar as imagens aqui futuramente
  const carouselData = [
    { id: '1', image: require('../../../assets/images/banner1.jpeg'), title: 'O mosquito não descansa!' },
    { id: '2', image: require('../../../assets/images/agentes.jpeg'), title: 'Elimine a água parada.' },
    { id: '3', image: require('../../../assets/images/Dengue.png'), title: 'Proteja sua família hoje.' },
  ];

  // Função para saber em qual imagem o usuário está ao arrastar a tela
  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentSlide = Math.round(scrollPosition / BANNER_WIDTH);
    setActiveSlide(currentSlide);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* NOVO CARROSSEL / BANNER DESLIZÁVEL */}
      <View style={styles.carouselWrapper}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {carouselData.map((item) => (
            <View key={item.id} style={{ width: BANNER_WIDTH, height: 180 }}>
              <Image 
                source={item.image} 
                style={styles.bannerImage} 
                contentFit="cover" 
              />
              <View style={styles.bannerOverlay}>
                <Text style={styles.bannerText}>{item.title}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* PONTINHOS DO CARROSSEL (Paginação) */}
        <View style={styles.paginationContainer}>
          {carouselData.map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.dot, 
                activeSlide === index ? styles.activeDot : null
              ]} 
            />
          ))}
        </View>
      </View>

      {/* BOX INFORMATIVO EXPANSÍVEL (Mantido o seu original) */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          A <Text style={{ fontWeight: 'bold' }}>dengue</Text> é uma arbovirose{' '}
          {isExpanded 
            ? "causada pelo mosquito Aedes aegypti. " 
            : "... "}
          <Text 
            style={{ color: LINK_COLOR, fontWeight: 'bold' }}
            onPress={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "ler menos" : "ler mais..."}
          </Text>
        </Text>
      </View>

      {/* LISTA DE OPÇÕES / AÇÕES (Mantido o seu original) */}
      <View style={styles.listContainer}>
        
        {/* Item Sintomas */}
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => navigation.navigate('Sintomas')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="thermometer" size={24} color="#333" style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Sintomas</Text>
              <Text style={styles.listSubtitle}>Conheça os sinais</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
        </TouchableOpacity>

        {/* Item Prevenção */}
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => navigation.navigate('Prevencao')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="shield-check-outline" size={24} color="#333" style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Prevenção</Text>
              <Text style={styles.listSubtitle}>Conheça as formas de evitar</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
        </TouchableOpacity>

        {/* Item Campanhas (MANTIDO NO SINGULAR PARA NÃO QUEBRAR SUA ROTA) */}
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => navigation.navigate('Campanha')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="bullhorn-outline" size={24} color="#333" style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Campanhas</Text>
              <Text style={styles.listSubtitle}>Fique por dentro das ações</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  contentContainer: { padding: 15, paddingBottom: 100 },
  
  // Estilos novos para o carrossel
  carouselWrapper: {
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#E0E0E0',
    position: 'relative',
  },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 55,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15, // Empurramos o texto um pouco pra cima por causa das bolinhas
  },
  bannerText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  
  // Bolinhas da paginação
  paginationContainer: {
    position: 'absolute',
    bottom: 8,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FFF',
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // Mantidos do seu código original
  infoBox: {
    backgroundColor: '#E2F7F9',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoText: { fontSize: 14, color: '#333', lineHeight: 20 },
  listContainer: { gap: 10 },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  listLeft: { flexDirection: 'row', alignItems: 'center' },
  listIcon: { marginRight: 15 },
  listTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  listSubtitle: { fontSize: 13, color: '#666' },
});