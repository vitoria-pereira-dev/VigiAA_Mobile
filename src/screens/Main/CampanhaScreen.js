import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PrevencaoScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* BANNER PRINCIPAL - Com a imagem dos Agentes */}
      <View style={styles.swiperContainer}>
        {/* ATENÇÃO: Ajuste o caminho para a sua image_193141.png */}
        <Image 
          source={require("../../../assets/images/CampanhaIMG.png")} 
          style={styles.bannerImage}
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>Agentes de saúde em ação</Text>
        </View>
      </View>

      {/* ÁREA DE CONTEÚDO (Sem a lista do explorar, exclusiva para dicas de prevenção) */}
      <View style={styles.contentArea}>
        <Text style={styles.sectionTitle}>Recentes:</Text>
      </View>

      <View style={styles.contentArea}>
        <Text style={styles.sectionTitle}>Notícias:</Text>
      </View>

      <View style={styles.contentArea}>
        <Text style={styles.sectionTitle}>Campanhas:</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFF' 
  },
  contentContainer: { 
    padding: 15, 
    paddingBottom: 40 
  },
  swiperContainer: {
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#E0E0E0',
  },
  bannerImage: { 
    width: '100%', 
    height: '100%' 
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  bannerText: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2F7F9',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoText: { 
    flex: 1, 
    fontSize: 14, 
    color: '#333', 
    lineHeight: 20 
  },
  contentArea: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  dicaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  dicaTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  dicaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  dicaDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  }
});