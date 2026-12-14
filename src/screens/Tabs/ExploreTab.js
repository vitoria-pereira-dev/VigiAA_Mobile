import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
    { id: '1', image: require('../../../assets/images/banner-campanha-1.png'), title: 'Elimine a água parada' },
    { id: '2', image: require('../../../assets/images/banner-campanha-2.png'), title: 'Proteja sua família.' },
    { id: '3', image: require('../../../assets/images/banner-campanha-3.png'), title: 'Combata os focos do mosquito!' },
  ];

  // Função para saber em qual imagem o usuário está ao arrastar a tela
  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentSlide = Math.round(scrollPosition / BANNER_WIDTH);
    setActiveSlide(currentSlide);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* CARROSSEL */}
      <View style={styles.carouselWrapper}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {carouselData.map((item) => (
            <View key={item.id} style={{ width: BANNER_WIDTH, height: (BANNER_WIDTH * 1.25) }}>
              <Image 
                source={item.image} 
                style={styles.bannerImage} 
                contentFit="cover" 
              />
              {/* <View style={styles.bannerOverlay}>
                <Text style={styles.bannerText}>{item.title}</Text>
              </View> */}
            </View>
          ))}
        </ScrollView>

        {/* Paginação */}
        <View style={styles.paginationContainer}>
          {carouselData.map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.dot, 
                activeSlide === index ? styles.activeDot : null
              ]} 
            >
              <Text style={[styles.dotLabel, activeSlide === index ? styles.activeDotLabel : null]}>{index + 1}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* BOX INFORMATIVO */}
      <View style={styles.infoBox}>
        <Text h2 style={styles.listTitle}>O que causa a Dengue?</Text>
        <Text style={styles.infoText}>
          A Dengue é uma doença infecciosa causada por um vírus e transmitida pela picada do mosquito <Text style={{ fontStyle: 'italic' }}>Aedes aegypti.</Text>
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text h2 style={styles.listTitle}>A Dengue é contagiosa entre pessoas?</Text>
        <Text style={styles.infoText}>
          Não, a Dengue não passa de pessoa para pessoa: o mosquito precisa picar alguém infectado e depois picar uma pessoa saudável para transmitir a doença.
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
          onPress={() => navigation.navigate('Noticias')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="bullhorn-outline" size={24} color="#333" style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Notícias</Text>
              <Text style={styles.listSubtitle}>Fique por dentro das notícias e campanhas</Text>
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
  carouselWrapper: {
    height: (BANNER_WIDTH * 1.25),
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
    paddingBottom: 15,
  },
  bannerText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  paginationContainer: {
    position: 'absolute',
    bottom: 8,
    width: '100%',
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: '#5c5c5c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    backgroundColor: '#FFF',
    width: 20,
    height: 20,
    borderRadius: '50%',
  },
  dotLabel: {
    color: '#5c5c5c',
    fontSize: 10,
  },
  activeDotLabel: {
    fontSize: 14,
  },
  infoBox: {
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#F0F0F0',
    padding: 12,
    borderRadius: 15,
    marginBottom: 20,
    borderRadius: 16,
    gap: 4,
  },
  infoText: { fontSize: 16, color: '#333', lineHeight: 24 },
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