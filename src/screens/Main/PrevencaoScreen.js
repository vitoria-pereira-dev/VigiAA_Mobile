import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const MAX_WIDTH = Math.min(screenWidth, 450); 

const CONTAINER_PADDING = 16;
const USABLE_WIDTH = MAX_WIDTH - (CONTAINER_PADDING * 2);

const ELEMENTS_GAP = USABLE_WIDTH * 0.02;
const IMAGE_ASPECT_RATIO = 0.68; 
const IMAGE_HEIGHT = USABLE_WIDTH / IMAGE_ASPECT_RATIO;
const ELEMENT_BOX_SIZE_WIDTH = (USABLE_WIDTH - (3 * ELEMENTS_GAP)) / 5;
const ELEMENT_BOX_SIZE_HEIGHT = (ELEMENT_BOX_SIZE_WIDTH * 1.3);
const ELEMENT_LINE_THICKNESS = 2;
const ELEMENT_LINE_RADIUS = 8;

const PREVENCAO_DADOS = {
  lixo: {
    title: "Descarte de lixo",
    text: "Descarte o lixo corretamente. Em sacos bem vedados e fora do alcance dos animais até o recolhimento.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-lixo.png"),
    wrapperStyle: { top: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), left: '0' },
    lineStyle: 'elementLineTrash'
  },
  objetos: {
    title: "Objetos que acumulam água",
    text: "Elimine qualquer objeto que possa acumular água, como as partes de garrafas de vidro utilizadas em cima dos muros.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-muro-de-vidro.png"),
    wrapperStyle: { top: '0', left: (ELEMENT_BOX_SIZE_WIDTH / 2) },
    lineStyle: 'elementLineObjects'
  },
  plantas: {
    title: "Plantas em vasos",
    text: "Evite cultivar plantas que acumulem água, como bromélias.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-bromelias.png"),
    wrapperStyle: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + ELEMENT_BOX_SIZE_WIDTH + ELEMENTS_GAP) },
    lineStyle: 'elementLinePlants'
  },
  caixaDagua: {
    title: "Caixas d'água",
    text: "Mantenha a caixa d'água com a tampa completamente vedada.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-caixa-dagua.png"),
    wrapperStyle: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 2) + (ELEMENTS_GAP * 2)) },
    lineStyle: 'elementLineWaterTank'
  },
  ladraoCaixa: {
    title: "Ladrão das caixas d'água",
    text: "Cubra o \"ladrão\" com tela e retire a água da laje.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-caixa-dagua-ladrao.png"),
    wrapperStyle: { top: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 3) + (ELEMENTS_GAP * 3)) },
    lineStyle: 'elementLineWaterTankOverflowPipe'
  },
  calhas: {
    title: "Limpeza de calhas",
    text: "Mantenha as calhas limpas e secas, com inclinação adequada para o escoamento total da água.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-calhas.png"),
    wrapperStyle: { top: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), right: '0' },
    lineStyle: 'elementLineRoofGutter'
  },
  aguaAnimais: {
    title: "Pote de água dos animais",
    text: "Troque a água diariamente e lave com escova os potes de água e comida dos animais uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-pote-de-agua-animais.png"),
    wrapperStyle: { bottom: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), left: '0' },
    lineStyle: 'elementLineWaterAnimals'
  },
  piscina: {
    title: "Tratamento da piscina",
    text: "A água da piscina precisa ser tratada com cloro ao menos uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-piscina.png"),
    wrapperStyle: { bottom: '0', left: (ELEMENT_BOX_SIZE_WIDTH / 2) },
    lineStyle: 'elementLinePool'
  },
  vasos: {
    title: "Vasos de plantas",
    text: "Evite usar pratos nos vasos de plantas. Se usar, coloque areia até a borda.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-vaso-de-plantas.png"),
    wrapperStyle: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + ELEMENT_BOX_SIZE_WIDTH + ELEMENTS_GAP) },
    lineStyle: 'elementLinePlantPots'
  },
  ralos: {
    title: "Ralos",
    text: "Mantenha os ralos vedados e desentupidos.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-ralo.png"),
    wrapperStyle: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 2) + (ELEMENTS_GAP * 2)) },
    lineStyle: 'elementLineDrain'
  },
  pneus: {
    title: "Pneus",
    text: "Não acumule pneus velhos. Se tiver, mantenha-os secos e abrigados da chuva.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-pneus.png"),
    wrapperStyle: { bottom: '0', left: ((ELEMENT_BOX_SIZE_WIDTH / 2) + (ELEMENT_BOX_SIZE_WIDTH * 3) + (ELEMENTS_GAP * 3)) },
    lineStyle: 'elementLineTires'
  },
  armazenamentoAgua: {
    title: "Reservatórios",
    text: "Não esqueça de manter sempre vedados os locais de armazenamento de água, e lave com escova a parte interna pelo menos uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-baldes.png"),
    wrapperStyle: { bottom: (ELEMENT_BOX_SIZE_HEIGHT + ELEMENTS_GAP), right: '0' },
    lineStyle: 'elementLineWaterStorage'
  }
}

export default function PrevencaoScreen() {
  const [activeModal, setActiveModal] = useState(null);
  const itemAtual = activeModal ? PREVENCAO_DADOS[activeModal] : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>

      <View style={styles.infoBoxTitleContainer}>
        <Text style={styles.infoBoxTitle}>Formas de prevenção dos focos de Dengue</Text>
        <Text style={styles.infoBoxText}>
          Clique nos elementos para saber como prevenir cada foco de dengue.
        </Text>
      </View>

      <View style={[styles.interactiveArea]}>
        <Image source={require("../../../assets/images/prevencao/prevencao-casa.png")} style={styles.baseImage} />
        {Object.entries(PREVENCAO_DADOS).map(([key, item]) => (
          <View key={key} style={[styles.infoBoxWrapper, item.wrapperStyle]}>
            <View style={[styles.elementLine, styles[item.lineStyle]]} />
            <Pressable 
              style={({ pressed }) => [styles.infoBox, pressed && styles.infoBoxPressed]} 
              onPress={() => setActiveModal(key)}
            >
              <Text style={styles.infoText}>{item.title}</Text>
              <Image source={item.image} style={styles.iconImage} />
            </Pressable>
          </View>
        ))}
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal !== null}
        onRequestClose={() => setActiveModal(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setActiveModal(null)}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <Pressable style={styles.closeButton} onPress={() => setActiveModal(null)}>
              <MaterialCommunityIcons name="close" size={24} color="#333" />
            </Pressable>
            <Image source={itemAtual?.image} style={styles.modalImage} />
            <Text style={styles.modalTitle}>{itemAtual?.title}</Text>
            <Text style={styles.modalText}>
              {itemAtual?.text}
            </Text>
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: '#FFF',
  },
  scrollContent: {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    padding: CONTAINER_PADDING,
    paddingBottom: 80,
  },
  infoBoxTitleContainer: {
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#F0F0F0',
    padding: 12,
    marginBottom: 20,
    borderRadius: 16,
    gap: 4,
  },
  infoBoxText: { fontSize: 16, color: '#333', lineHeight: 24, fontStyle: 'italic' },
  infoBoxTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  interactiveArea: {
    position: 'relative',
    width: USABLE_WIDTH,
    height: IMAGE_HEIGHT,
    paddingTop: '6%',
  },
  baseImage: {
    display: 'flex',
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center',
  },
  infoBoxWrapper: {
    position: 'absolute',
    zIndex: 2,
    elevation: 4, 
  },
  infoBox: {
    position: 'relative',
    zIndex: 2,
    backgroundColor: '#f7f7f7',
    padding: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
    borderWidth: 1,
    borderColor: '#04183b36',
    width: ELEMENT_BOX_SIZE_WIDTH,
    height: ELEMENT_BOX_SIZE_HEIGHT,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  infoBoxPressed: {
    backgroundColor: '#e4e4e4',
  },
  infoText: {
    fontSize: 9, 
    textAlign: 'center',
    color: '#04183B',
    fontWeight: '500',
  },
  iconImage: {
    flexGrow: 1,
    height: 'auto',
    width: '100%',
    objectFit: 'contain',
  },
  
  elementLine: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderColor: '#04183B',
    opacity: 0.4,
    borderWidth: 0,
    zIndex: 1,
    padding: 0,
  },

  // Estilos específicos para cada linha de elemento
  elementLineTrash: {
    width: USABLE_WIDTH * 0.06,
    height:  (IMAGE_HEIGHT * 0.37) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%', 
    left: '30%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineObjects: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.47) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%', 
    left: ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLinePlants: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.5) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%', 
    left: '65%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLineWaterTank: { 
    width: USABLE_WIDTH * 0.08,
    height:  (IMAGE_HEIGHT * 0.35) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%', 
    left: '50%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineWaterTankOverflowPipe: {
    width: USABLE_WIDTH * 0.025,
    height:  (IMAGE_HEIGHT * 0.37) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%',
    right: ELEMENT_BOX_SIZE_WIDTH * 0.6,
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderBottomWidth: ELEMENT_LINE_THICKNESS,
    borderBottomRightRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineRoofGutter: {
    width: 0,
    height:  (IMAGE_HEIGHT * 0.275) - ELEMENT_BOX_SIZE_HEIGHT, 
    top: '95%', 
    left: '37%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
  },
  elementLineWaterAnimals: {
    width: USABLE_WIDTH * 0.15,
    height:  (IMAGE_HEIGHT * 0.248) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%',
    left: '30%',
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLinePool: {
    width: USABLE_WIDTH * 0.12,
    height:  (IMAGE_HEIGHT * 0.38) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLinePlantPots: {
    width: USABLE_WIDTH * 0.085,
    height:  (IMAGE_HEIGHT * 0.45) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineDrain: {
    width: USABLE_WIDTH * 0.05,
    height:  (IMAGE_HEIGHT * 0.432) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%',
    left:  ELEMENT_BOX_SIZE_WIDTH * 0.4,
    borderLeftWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopLeftRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineTires: {
    width: USABLE_WIDTH * 0.09,
    height:  (IMAGE_HEIGHT * 0.45) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%', 
    right: ELEMENT_BOX_SIZE_WIDTH * 0.7,
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopRightRadius: ELEMENT_LINE_RADIUS,
  },
  elementLineWaterStorage: {
    width: USABLE_WIDTH * 0.1,
    height:  (IMAGE_HEIGHT * 0.34) - ELEMENT_BOX_SIZE_HEIGHT, 
    bottom: '95%', 
    right: '25%',
    borderRightWidth: ELEMENT_LINE_THICKNESS,
    borderTopWidth: ELEMENT_LINE_THICKNESS,
    borderTopRightRadius: ELEMENT_LINE_RADIUS,
  },

  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#FFF', borderRadius: 12, padding: 25, alignItems: 'center', elevation: 5 },
  closeButton: { position: 'absolute', top: 12, right: 12, zIndex: 1, padding: 6 },
  modalImage: { width: 100, height: 100, marginBottom: 15, objectFit: 'contain' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333', textAlign: 'center' },
  modalText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  modalButtonSecondary: { backgroundColor: '#3AC0ED', width: '100%', height: 45, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  modalButtonSecondaryText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});