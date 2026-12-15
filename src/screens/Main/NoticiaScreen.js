import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, Text, View } from 'react-native';
import { layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Main/NoticiaScreen.styles';
import { colors } from '../../styles/theme';

export default function NoticiaDetalheScreen({ route }) {
  // RECEBE OS DADOS DA NOTÍCIA
  const noticia = route.params?.noticia;

  // TRATAMENTO CASO NÃO HAJA UMA NOTÍCIA
  if (!noticia) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons
          name="newspaper-variant-outline"
          size={42}
          color={colors.textHint}
        />

        <Text style={texts.newsMessage}>
          Não foi possível carregar esta notícia.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={layout.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >

      {/* IMAGEM DE DESTAQUE */}
      <Image
        source={{ uri: noticia.imagem }}
        style={styles.newsImage}
        contentFit="cover"
        transition={200}
      />

      {/* DATA DE PUBLICAÇÃO */}
      <View style={styles.newsDateContainer}>
        <MaterialCommunityIcons
          name="calendar-outline"
          size={20}
          color={colors.textSubtle}
        />

        <Text style={styles.newsDate}>
          {noticia.data_de_publicacao}
        </Text>
      </View>

      {/* TÍTULO */}
      <Text style={styles.newsTitle}>
        {noticia.titulo}
      </Text>

      {/* TEXTO DA NOTÍCIA */}
      <Text style={styles.newsText}>
        {noticia.texto}
      </Text>

    </ScrollView>
  );
}
