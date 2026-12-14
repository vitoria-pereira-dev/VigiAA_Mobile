import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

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
          color="#999"
        />

        <Text style={styles.emptyText}>
          Não foi possível carregar esta notícia.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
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
          color="#888"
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

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  contentContainer: {
    padding: 15,
    paddingBottom: 40,
  },

  // IMAGEM
  newsImage: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    marginBottom: 12,
  },

  newsDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },

  newsDate: {
    fontSize: 16,
    color: '#777',
  },

  // TÍTULO
  newsTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#222',
    lineHeight: 24,
    marginBottom: 14,
  },

  // TEXTO
  newsText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 24,
    textAlign: 'left',
  },

  // ESTADO VAZIO
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    gap: 12,
  },

  emptyText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },

});