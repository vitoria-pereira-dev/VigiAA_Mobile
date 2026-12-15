import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { layout, texts } from '../../styles/global';
import styles, { BANNER_WIDTH } from '../../styles/screens/Tabs/ExploreTab.styles';
import { colors } from '../../styles/theme';

const LINK_COLOR = colors.newsAccent;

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
    <ScrollView style={layout.screen} contentContainerStyle={layout.tabContent}>
      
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
            <View key={item.id} style={styles.bannerSlide}>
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
          A Dengue é uma doença infecciosa causada por um vírus e transmitida pela picada do mosquito <Text style={styles.scientificName}>Aedes aegypti.</Text>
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
            <MaterialCommunityIcons name="thermometer" size={24} color={colors.textPrimary} style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Sintomas</Text>
              <Text style={texts.cardSubtitle}>Conheça os sinais</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textHint} />
        </TouchableOpacity>

        {/* Item Prevenção */}
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => navigation.navigate('Prevencao')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="shield-check-outline" size={24} color={colors.textPrimary} style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Prevenção</Text>
              <Text style={texts.cardSubtitle}>Conheça as formas de evitar</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textHint} />
        </TouchableOpacity>
          
        {/* Item Campanhas (MANTIDO NO SINGULAR PARA NÃO QUEBRAR SUA ROTA) */}
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => navigation.navigate('Noticias')}
        >
          <View style={styles.listLeft}>
            <MaterialCommunityIcons name="bullhorn-outline" size={24} color={colors.textPrimary} style={styles.listIcon} />
            <View>
              <Text style={styles.listTitle}>Notícias</Text>
              <Text style={texts.cardSubtitle}>Fique por dentro das notícias e campanhas</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textHint} />
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
