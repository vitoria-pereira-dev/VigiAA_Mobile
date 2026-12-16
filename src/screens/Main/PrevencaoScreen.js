import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Main/PrevencaoScreen.styles';
import { colors } from '../../styles/theme';

const PREVENCAO_DADOS = {
  lixo: {
    title: "Descarte de lixo",
    diagramLabel: "Descarte\nde lixo",
    text: "Descarte o lixo corretamente. Em sacos bem vedados e fora do alcance dos animais até o recolhimento.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-lixo.png"),
    wrapperStyle: styles.infoBoxTrash,
    lineStyle: 'elementLineTrash'
  },
  objetos: {
    title: "Objetos que acumulam água",
    text: "Elimine qualquer objeto que possa acumular água, como as partes de garrafas de vidro utilizadas em cima dos muros.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-muro-de-vidro.png"),
    wrapperStyle: styles.infoBoxObjects,
    lineStyle: 'elementLineObjects'
  },
  plantas: {
    title: "Plantas em vasos",
    text: "Evite cultivar plantas que acumulem água, como bromélias.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-bromelias.png"),
    wrapperStyle: styles.infoBoxPlants,
    lineStyle: 'elementLinePlants'
  },
  caixaDagua: {
    title: "Caixas d'água",
    text: "Mantenha a caixa d'água com a tampa completamente vedada.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-caixa-dagua.png"),
    wrapperStyle: styles.infoBoxWaterTank,
    lineStyle: 'elementLineWaterTank'
  },
  ladraoCaixa: {
    title: "Ladrão das caixas d'água",
    text: "Cubra o \"ladrão\" com tela e retire a água da laje.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-caixa-dagua-ladrao.png"),
    wrapperStyle: styles.infoBoxWaterTankOverflowPipe,
    lineStyle: 'elementLineWaterTankOverflowPipe'
  },
  calhas: {
    title: "Limpeza de calhas",
    text: "Mantenha as calhas limpas e secas, com inclinação adequada para o escoamento total da água.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-calhas.png"),
    wrapperStyle: styles.infoBoxRoofGutter,
    lineStyle: 'elementLineRoofGutter'
  },
  aguaAnimais: {
    title: "Pote de água dos animais",
    text: "Troque a água diariamente e lave com escova os potes de água e comida dos animais uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-pote-de-agua-animais.png"),
    wrapperStyle: styles.infoBoxWaterAnimals,
    lineStyle: 'elementLineWaterAnimals'
  },
  piscina: {
    title: "Tratamento da piscina",
    diagramLabel: "Tratamento\nda piscina",
    text: "A água da piscina precisa ser tratada com cloro ao menos uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-piscina.png"),
    wrapperStyle: styles.infoBoxPool,
    lineStyle: 'elementLinePool'
  },
  vasos: {
    title: "Vasos de plantas",
    text: "Evite usar pratos nos vasos de plantas. Se usar, coloque areia até a borda.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-vaso-de-plantas.png"),
    wrapperStyle: styles.infoBoxPlantPots,
    lineStyle: 'elementLinePlantPots'
  },
  ralos: {
    title: "Ralos",
    text: "Mantenha os ralos vedados e desentupidos.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-ralo.png"),
    wrapperStyle: styles.infoBoxDrain,
    lineStyle: 'elementLineDrain'
  },
  pneus: {
    title: "Pneus",
    text: "Não acumule pneus velhos. Se tiver, mantenha-os secos e abrigados da chuva.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-pneus.png"),
    wrapperStyle: styles.infoBoxTires,
    lineStyle: 'elementLineTires'
  },
  armazenamentoAgua: {
    title: "Reservatórios",
    text: "Não esqueça de manter sempre vedados os locais de armazenamento de água, e lave com escova a parte interna pelo menos uma vez por semana.",
    image: require("../../../assets/images/prevencao/prevencao-elemento-baldes.png"),
    wrapperStyle: styles.infoBoxWaterStorage,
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
        {Object.entries(PREVENCAO_DADOS).map(([key, item]) => {
          const singleWord = !item.title.includes(' ');
          const lines = item.diagramLabel ? 2 : singleWord ? 1 : 4;
          return (
            <View key={key} style={[styles.infoBoxWrapper, item.wrapperStyle]}>
              <View style={[styles.elementLine, styles[item.lineStyle]]} />
              <Pressable
                style={({ pressed }) => [styles.infoBox, pressed && styles.infoBoxPressed]}
                onPress={() => setActiveModal(key)}
              >
                <Text
                  style={[styles.infoText, singleWord && styles.singleWord]}
                  adjustsFontSizeToFit
                  minimumFontScale={lines === 4 ? 0.82 : undefined}
                  numberOfLines={lines}
                >
                  {item.diagramLabel ?? item.title}
                </Text>
                <Image source={item.image} style={styles.iconImage} />
              </Pressable>
            </View>
          );
        })}
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal !== null}
        onRequestClose={() => setActiveModal(null)}
      >
        <Pressable style={layout.modalOverlay} onPress={() => setActiveModal(null)}>
          <Pressable style={layout.modalContent} onPress={(e) => e.stopPropagation()}>
            <Pressable style={styles.closeButton} onPress={() => setActiveModal(null)}>
              <MaterialCommunityIcons name="close" size={24} color={colors.textPrimary} />
            </Pressable>
            <Image source={itemAtual?.image} style={styles.modalImage} />
            <Text style={styles.modalTitle}>{itemAtual?.title}</Text>
            <Text style={texts.centeredMessage}>
              {itemAtual?.text}
            </Text>
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}
