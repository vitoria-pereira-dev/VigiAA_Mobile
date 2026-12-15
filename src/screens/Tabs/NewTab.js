import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Tabs/NewTab.styles';
import { colors } from '../../styles/theme';

export default function NewTab({ navigation }) {
  return (
    <ScrollView style={layout.screen} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.headerTitle}>Cadastro</Text>

      {/* CARD 1: FOCO DE DENGUE */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.9}
        onPress={() => navigation.navigate('FocusForm')}
      >
        <Image 
          source={require('../../../assets/images/focos.jpg')} 
          style={styles.cardImage} 
        />
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Cadastrar novo foco de dengue</Text>
            <Text style={texts.cardSubtitle}>Forneça informações necessárias para o cadastro de um local com possíveis focos do mosquito.</Text>
          </View>
          <View style={styles.plusButton}>
            <MaterialCommunityIcons name="plus" size={24} color={colors.white} />
          </View>
        </View>
      </TouchableOpacity>

      {/* CARD 2: Paciente */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.9}
        onPress={() => navigation.navigate('CaseForm')}
      >
        <Image 
          source={require('../../../assets/images/paciente.jpg')} 
          style={styles.cardImage} 
        />
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Cadastrar paciente</Text>
            <Text style={texts.cardSubtitle}>Forneça informações necessárias para o cadastro de um paciente.</Text>
          </View>
          <View style={styles.plusButton}>
            <MaterialCommunityIcons name="plus" size={24} color={colors.white} />
          </View>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}
