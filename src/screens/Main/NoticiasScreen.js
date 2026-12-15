import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { layout, texts } from '../../styles/global';
import styles from '../../styles/screens/Main/NoticiasScreen.styles';
import { colors } from '../../styles/theme';

// CONFIGURAÇÃO DA API
const API_URL = 'https://froglike-cataleya-quirkily.ngrok-free.dev/api/noticias';

// PAGINAÇÃO
const ITEMS_PER_PAGE = 3;

export default function NoticiasScreen({ navigation }) {
  const [noticias, setNoticias] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const scrollRef = useRef(null);

  // TOTAL DE PÁGINAS
  const totalPages = Math.ceil(noticias.length / ITEMS_PER_PAGE);

  // NOTÍCIAS DA PÁGINA ATUAL
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedNoticias = noticias.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // BUSCA AS NOTÍCIAS NA API
  const fetchNoticias = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(false);
      
      const token = await AsyncStorage.getItem('session_token');
      const response = await fetch(API_URL, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true'
        }
      });

      if (!response.ok) {
        throw new Error('Erro ao buscar notícias.');
      }

      const data = await response.json();

      // FILTRA AS NOTÍCIAS VÁLIDAS
      const noticiasValidas = (data.noticias || []);

      setNoticias(noticiasValidas);
      setCurrentPage(1);

    } catch (err) {
      console.error('Erro ao carregar notícias:', err);
      setError(true);

    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // BUSCA AS NOTÍCIAS AO ABRIR A PÁGINA
  useEffect(() => {
    fetchNoticias();
  }, [fetchNoticias]);

  // VOLTA AO INÍCIO AO TROCAR DE PÁGINA
  useEffect(() => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  }, [currentPage]);

  // ATUALIZAÇÃO MANUAL
  const handleRefresh = () => {
    fetchNoticias(true);
  };

  // NAVEGAÇÃO ENTRE PÁGINAS
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    setCurrentPage(page);
  };

  // CARD DE NOTÍCIA
  const renderNoticia = (noticia) => (
    <TouchableOpacity
      key={noticia.id}
      style={styles.newsCard}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Noticia', { noticia })}
    >
      {/* IMAGEM */}
      <Image
        source={{ uri: noticia.imagem }}
        style={styles.newsImage}
        contentFit="cover"
        transition={200}
      />

      {/* INFORMAÇÕES */}
      <View style={styles.newsInfo}>
        <Text style={styles.newsTitle} numberOfLines={2}>
          {noticia.titulo}
        </Text>

        <View style={styles.newsDateContainer}>
          <MaterialCommunityIcons
            name="calendar-outline"
            size={18}
            color={colors.textSubtle}
          />

          <Text style={styles.newsDate}>
            {noticia.data_de_publicacao}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  // PAGINAÇÃO
  const renderPagination = () => (
    <View style={styles.paginationContainer}>

      {/* PÁGINA ANTERIOR */}
      <TouchableOpacity
        style={[
          styles.paginationButton,
          currentPage === 1 && styles.paginationDisabled,
        ]}
        onPress={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="chevron-left"
          size={22}
          color={currentPage === 1 ? colors.disabled : colors.textPrimary}
        />
      </TouchableOpacity>

      {/* NÚMEROS DAS PÁGINAS */}
      <View style={styles.paginationNumbers}>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <TouchableOpacity
              key={page}
              style={[
                styles.paginationButton,
                currentPage === page && styles.paginationActive,
              ]}
              onPress={() => handlePageChange(page)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.paginationNumberText,
                  currentPage === page && styles.paginationActiveText,
                ]}
              >
                {page}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {/* PRÓXIMA PÁGINA */}
      <TouchableOpacity
        style={[
          styles.paginationButton,
          currentPage === totalPages && styles.paginationDisabled,
        ]}
        onPress={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color={currentPage === totalPages ? colors.disabled : colors.textPrimary}
        />
      </TouchableOpacity>

    </View>
  );

  return (
    <ScrollView
      ref={scrollRef}
      style={layout.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={[colors.newsAccent]}
        />
      }
    >

      {/* CARREGAMENTO */}
      {loading ? (
        <View style={styles.messageContainer}>
          <ActivityIndicator size="large" color={colors.newsAccent} />
        </View>

      ) : error ? (

        /* ERRO */
        <View style={styles.messageContainer}>
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={36}
            color={colors.textHint}
          />

          <Text style={texts.newsMessage}>
            Não foi possível carregar as notícias.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => fetchNoticias()}
          >
            <Text style={styles.retryButtonText}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>

      ) : noticias.length === 0 ? (

        /* LISTAGEM VAZIA */
        <View style={styles.messageContainer}>
          <MaterialCommunityIcons
            name="newspaper-variant-outline"
            size={40}
            color={colors.textHint}
          />

          <Text style={texts.newsMessage}>
            Nenhuma notícia disponível no momento.
          </Text>
        </View>

      ) : (

        <>
          {/* LISTAGEM DE NOTÍCIAS */}
          {paginatedNoticias.map((noticia) => renderNoticia(noticia))}

          {/* PAGINAÇÃO */}
          {renderPagination()}
        </>

      )}

    </ScrollView>
  );
}
