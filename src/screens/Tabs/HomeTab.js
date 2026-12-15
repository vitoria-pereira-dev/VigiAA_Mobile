import { useEffect, useState } from 'react';
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { layout } from '../../styles/global';
import styles, { barChartConfig, lineChartConfig } from '../../styles/screens/Tabs/HomeTab.styles';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { WebView } from 'react-native-webview';

const screenWidth = Dimensions.get('window').width;
const API_URL = "https://froglike-cataleya-quirkily.ngrok-free.dev";

export default function HomeTab() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [stats, setStats] = useState({ confirmados: 'Carregando...', focos: 'Carregando...' });
  const anos = ['2026', '2025', '2024'];

  const [dadosLinha, setDadosLinha] = useState({
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    datasets: [{ data: [0, 0, 0, 0, 0, 0] }]
  });
  
  const [dadosBarra, setDadosBarra] = useState({
    labels: ["Residência", "Comércio", "Terreno"],
    datasets: [{ data: [0, 0, 0] }]
  });

  useEffect(() => {
    carregarDados(selectedYear);
  }, [selectedYear]);

  const carregarDados = async (ano) => {
    setStats({ confirmados: '...', suspeitas: '...', focos: '...' });
    try {
      const response = await fetch(`${API_URL}/api/estatisticas/?ano=${ano}`, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const result = await response.json();
        const resumo = result.resumo || {};
        
        setStats({
          confirmados: String(resumo.total_casos_positivos || 0),
          focos: String(resumo.total_focos || 0)
        });

        if (result.grafico_linha) {
          setDadosLinha({
            // Eixo X: Os meses (ex: ['Jan', 'Fev', 'Mar', ...])
            labels: result.grafico_linha.meses || ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    
            // Eixo Y: Os valores de casos confirmados para cada mês correspondente
            datasets: [{ 
              data: result.grafico_linha.valores || [0, 0, 0, 0, 0, 0] 
            }]
          });
        }
        
        if (result.grafico_barra) {
          setDadosBarra({
            labels: result.grafico_barra.tipos,
            datasets: [{ data: result.grafico_barra.quantidades }]
          });
        }

      } else {
        setStats({ confirmados: 'Erro', suspeitas: 'Erro', focos: 'Erro' });
      }
    } catch (error) {
      setStats({ confirmados: 'Erro', suspeitas: 'Erro', focos: 'Erro' });
    }
  };

  return (
    <ScrollView style={layout.mutedScreen} contentContainerStyle={layout.tabContent}>
      
      {/* 1. Linha livre de Anos */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.yearScroll}>
        {anos.map((ano) => (
          <TouchableOpacity
            key={ano}
            style={[styles.yearButton, selectedYear === ano ? styles.yearButtonSelected : styles.yearButtonUnselected]}
            onPress={() => setSelectedYear(ano)}
          >
            <Text style={[styles.yearText, selectedYear === ano ? styles.yearTextSelected : styles.yearTextUnselected]}>
              {ano}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 2. Linha livre de Filtros / Cards de Estatísticas */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
        <View style={styles.statCard}>
          <Text style={styles.cardTitle}>Casos confirmados</Text>
          <Text style={styles.cardValue}>{stats.confirmados}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.cardTitle}>Focos registrados</Text>
          <Text style={styles.cardValue}>{stats.focos}</Text>
        </View>
      </ScrollView>

      {/* 3. Mapa com dados de Dengue e Aedes aegypti */}
      <View style={styles.mapCard}> 
        <Text style={styles.chartTitle}>Mapa com dados de Dengue e Aedes aegypti</Text>
        
        <View style={styles.mapWrapper}>
          <WebView 
            source={{ uri: 'https://vigiaa.geati.ifc.edu.br/map_src/index.html' }} 
            style={styles.mapWebView}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
          />
        </View>
      </View>

      {/* Gráficos / Cards informativos */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Casos confirmados por mês</Text>
        <LineChart
          // 1. Prevenção de erro: Se 'dadosLinha' estiver vazio, usa um dado falso padrão
          data={
            dadosLinha && dadosLinha.datasets ? dadosLinha : {
              labels: ["Sem dados"],
              datasets: [{ data: [0] }]
            }
          }

          // 2. Prevenção de erro: Se screenWidth não existir, usa 300px como padrão
          width={typeof screenWidth === 'number' ? screenWidth - 60 : 300}
          height={220}
          chartConfig={lineChartConfig}
              />
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Proporção de focos por tipo</Text>
        <BarChart
          data={dadosBarra}
          width={screenWidth - 60}
          height={220}
          yAxisLabel=""
          chartConfig={barChartConfig}
          style={styles.barChart}
        />
      </View>

    </ScrollView>
  );
}
