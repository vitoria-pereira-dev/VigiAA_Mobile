import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, ScrollView } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const MAX_WIDTH = Math.min(screenWidth, 450); 

const CONTAINER_PADDING = 16;
const USABLE_WIDTH = MAX_WIDTH - (CONTAINER_PADDING * 2);

// Mantemos a proporção menor para a imagem da casa ficar grande e detalhada
const IMAGE_ASPECT_RATIO = 0.80; 
const IMAGE_HEIGHT = USABLE_WIDTH / IMAGE_ASPECT_RATIO;

export default function PrevencaoScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      
      {/* O Título fica fixo no topo com seu próprio espaço garantido */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Algumas formas de prevenção dos focos de dengue</Text>
      </View>

      {/* A área interativa recebe um espaçamento superior (marginTop) para a casa grande descer e se acomodar perfeitamente */}
      <View style={[styles.interactiveArea, { height: IMAGE_HEIGHT }]}>
        
        {/* A casa grande, mantendo o top negativo para esticar e preencher o espaço corretamente */}
        <Image 
          source={require("../../../assets/images/prevencaocasa-removebg-preview.png")} 
          style={styles.baseImage}
          resizeMode="contain"
        />

        {/* 1. Caixa D'água */}
        <View style={[styles.infoBox, { top: '-15%', right: '27%' }]}>
          <Text style={styles.infoText}>Caixa d'água</Text>
          <Text style={styles.infoText}>vedada</Text>
          <Image source={require("../../../assets/images/prevencaocaixadagua-removebg-preview.png")} style={styles.iconImage} />
        </View>

        {/* 2. Plantas */}
        <View style={[styles.infoBox, { top: '-10%', left: '25%' }]}>
          <Text style={styles.infoText}>Plantas que</Text>
          <Text style={styles.infoText}>acumulam água</Text>
          <Image source={require("../../../assets/images/prevencaoplanta-removebg-preview.png")} style={styles.iconImage} />
        </View>

        {/* 3. Calhas */}
        <View style={[styles.infoBox, { top: '-10%', right: '0%' }]}>
          <Text style={styles.infoText}>Limpe calhas</Text>
          <Text style={styles.infoText}>periodicamente</Text>
          <Image source={require("../../../assets/images/prevencaocalhas-removebg-preview.png")} style={styles.iconImage} />
        </View>

        {/* 4. Lixo */}
        <View style={[styles.infoBox, { top: '5%', left: '0%' }]}>
          <Text style={styles.infoText}>Descarte o lixo</Text>
          <Text style={styles.infoText}>corretamente</Text>
          <Image source={require("../../../assets/images/prevencaolixo-removebg-preview.png")} style={styles.iconImage} />
        </View>

        {/* 5. Pneus */}
        <View style={[styles.infoBox, { bottom: '12%', right: '0%' }]}>
          <Image source={require("../../../assets/images/prevencaopneu-removebg-preview.png")} style={styles.iconImage} />
          <Text style={styles.infoText}>Não acumular</Text>
          <Text style={styles.infoText}>pneus</Text>
        </View>

        {/* 6. Água */}
        <View style={[styles.infoBox, { bottom: '3%', left: '0%' }]}>
          <Image source={require("../../../assets/images/prevencaoagua-removebg-preview.png")} style={styles.iconImage} />
          <Text style={styles.infoText}>Trocar água</Text>
          <Text style={styles.infoText}>diariamente</Text>
        </View>

        {/* 7. Piscina */}
        <View style={[styles.infoBoxPiscina, { bottom: '-10%', left: '22%' }]}>
          <Image source={require("../../../assets/images/prevencaopiscina-removebg-preview.png")} style={styles.iconImage} />
          <Text style={styles.infoText}>Tratar água com cloro ao menos 1x por semana</Text>
        </View>
        
        {/* 8. Vasos */}
         <View style={[styles.infoBox, { bottom: '-2%', right: '24.5%' }]}>
          <Image source={require("../../../assets/images/prevencaovaso-removebg-preview.png")} style={styles.iconImage} />
          <Text style={styles.infoText}>Colocar areia nos pratos de vasos</Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContent: {
    padding: CONTAINER_PADDING,
    alignItems: 'center',
    paddingBottom: 80, // Aumentei um pouco a margem de rolagem no fim para acomodar o tamanho grande
  },
  titleContainer: {
    backgroundColor: 'rgba(230, 244, 249, 0.95)', // Adicionei um fundo levemente translúcido ou opaco para o título se destacar
    padding: 15,
    borderRadius: 10,
    width: '100%',
    maxWidth: 450, 
    marginBottom: 20,
    alignItems: 'center',
    zIndex: 20, // 👈 TORNA O TÍTULO A CAMADA MAIS ALTA (Fica na frente de tudo)
    position: 'relative', // Mantém ele no fluxo natural do topo
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },
  interactiveArea: {
    width: USABLE_WIDTH,
    alignSelf: 'center', 
    position: 'relative', 
    alignItems: 'center',
    justifyContent: 'center',
    // Um valor fixo. -30 faz a área entrar 30 pixels exatos por trás do título, em qualquer telemóvel!
    marginTop: 60, 
  },
  baseImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0, // De volta a zero para o topo fixar no lugar certo
    left: 15,
    zIndex: 0, 
    // Isto é o que deixa a casa gigante! Aumente para 1.3 ou diminua para 1.1 conforme o seu gosto
    transform: [{ scale: 2 }], 
  },
  infoBox: {
    position: 'absolute',
    backgroundColor: '#EBEBEB',
    padding: 4, 
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 75, 
    minWidth: 40,  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, 
    shadowRadius: 4,
    elevation: 4, 
  },
  infoBoxPiscina: {
    position: 'absolute',
    backgroundColor: '#EBEBEB',
    padding: 4, 
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 75, 
    minWidth: 50,  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, 
    shadowRadius: 4,
    elevation: 4, 
  },
  infoText: {
    fontSize: 9, 
    textAlign: 'center',
    color: '#222',
    fontWeight: 'bold', 
  },
  iconImage: {
    width: 25, 
    height: 25, 
    marginTop: 2, 
    marginBottom: 2,
    resizeMode: 'contain',
  }
});