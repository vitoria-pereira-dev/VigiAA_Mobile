import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons'; // Ícones nativos do Expo

const { width } = Dimensions.get('window');

export default function PrevencaoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* 1. CABEÇALHO EM DEGRADÊ (Baseado na imagem visual) */}
      <LinearGradient
        colors={['#42b0f5', '#60d989']} // Azul para Verde claro
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        {/* Usamos a seta de voltar em vez da lupa para o utilizador conseguir retornar à aba Explorar */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconContainer}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>VigiAA</Text>

        <View style={styles.iconContainer}>
          <Ionicons name="notifications-outline" size={28} color="#000" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
        </View>
      </LinearGradient>

      {/* 2. CONTEÚDO PRINCIPAL */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Caixa do Título */}
        <View style={styles.titleBox}>
          <Text style={styles.titleText}>
            Algumas formas de prevenção dos focos de dengue
          </Text>
        </View>

        {/* 
          3. INFOGRÁFICO CENTRAL 
          Aqui entra a imagem unificada contendo a casa, balões e linhas.
        */}
        <View style={styles.infographicContainer}>
          <Image
            //source={require('../assets/images/infografico_casa.png')} // Ajuste para o caminho real da sua imagem
            style={styles.infographicImage}
            resizeMode="contain"
          />
        </View>
        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  // --- ESTILOS DO CABEÇALHO ---
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50, // Espaço para a barra de status do telemóvel
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 40, // Largura fixa para manter o título perfeitamente centrado
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: 0,
    backgroundColor: '#FF5252',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  // --- ESTILOS DO CONTEÚDO ---
  scrollContent: {
    padding: 20,
    alignItems: 'center', // Centraliza os elementos
    paddingBottom: 40,
  },
  titleBox: {
    backgroundColor: '#EEF8FC', // O fundo azul super claro da imagem
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30, // Espaço antes da imagem
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 22,
  },
  infographicContainer: {
    width: width - 40, // Ocupa a largura da tela menos as margens
    height: 500, // Altura que permite a imagem respirar bem
    alignItems: 'center',
    justifyContent: 'center',
  },
  infographicImage: {
    width: '100%',
    height: '100%',
  },
});