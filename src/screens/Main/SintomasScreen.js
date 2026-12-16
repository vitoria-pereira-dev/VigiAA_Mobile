import { Image, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { layout } from '../../styles/global';
import styles from '../../styles/screens/Main/SintomasScreen.styles';

export default function SintomasScreen({ navigation }) {
  const { width, fontScale } = useWindowDimensions();
  const scaledWidth = width / fontScale;
  const cardWidth = scaledWidth < 210 ? styles.fullCard : scaledWidth < 320 ? styles.wideCard : null;

  // Lista 1: Principais Sintomas
  const principaisSintomas = [
    { id: '1', text: 'Febre', image: require('../../../assets/images/termometro.png') },
    { id: '2', text: 'Dores no corpo e/ ou articulações', image: require('../../../assets/images/dores.jpeg') },
    { id: '3', text: 'Enjoo e/ou dores na barriga', image: require('../../../assets/images/enjoo.jpg') },
    { id: '4', text: 'Dor de cabeça e/ou atrás dos olhos', image: require('../../../assets/images/dor-cabeca.jpg') },
    { id: '5', text: 'Manchas vermelhas na pele', image: require('../../../assets/images/manchas.jpeg') },
    { id: '6', text: 'Fraqueza, cansaço e falta de energia', image: require('../../../assets/images/fraqueza.png') },
  ];

  // Lista 2: Sinais de Alerta
  const sinaisAlerta = [
    { id: '7', text: 'Cansaço intenso', image: require('../../../assets/images/cansaco.jpg') },
    { id: '8', text: 'Dor forte na barriga', image: require('../../../assets/images/dor-barriga.jpg') },
    { id: '9', text: 'Dificuldade para respirar', image: require('../../../assets/images/respirar.jpg') },
    { id: '10', text: 'Vômitos', image: require('../../../assets/images/vomitos.jpg') },
    { id: '11', text: 'Tontura / sensação de desmaio', image: require('../../../assets/images/tontura.png') },
    { id: '12', text: 'Sangramento no nariz, gengiva e/ou fezes', image: require('../../../assets/images/sangramento.jpg') },
  ];

  // Componente que renderiza cada Card
  const renderCard = (item) => (
    <View key={item.id} style={[styles.card, cardWidth]}>
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.cardTextContainer}>
        <Text style={styles.cardText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <View style={layout.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* BOX INFORMATIVO */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Ao sentir alguns desses sintomas, procure atendimento médico. Evite a automedicação.
          </Text>
        </View>

        {/* SEÇÃO 1: PRINCIPAIS SINTOMAS */}
        <Text style={styles.sectionTitle}>Principais sintomas da Dengue:</Text>
        <View style={styles.gridContainer}>
          {principaisSintomas.map(renderCard)}
        </View>

        {/* SEÇÃO 2: SINAIS DE ALERTA */}
        <Text style={styles.sectionTitle}>Sinais de alerta:</Text>
        <View style={styles.gridContainer}>
          {sinaisAlerta.map(renderCard)}
        </View>

      </ScrollView>
    </View>
  );
}
