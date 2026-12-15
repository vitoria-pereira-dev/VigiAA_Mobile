import { StyleSheet } from 'react-native';

export const barChartConfig = {
  backgroundColor: '#ffffff',
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: { borderRadius: 16 },
};

export const lineChartConfig = {
  backgroundColor: '#ffffff',
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: {
    borderRadius: 16
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: '#007AFF'
  }
};

export default StyleSheet.create({
  barChart: { borderRadius: 10 },
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  contentContainer: { padding: 15, paddingBottom: 100 },
  yearScroll: { marginBottom: 15 },
  yearButton: {
    width: 80,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  yearButtonSelected: { backgroundColor: '#000' },
  yearButtonUnselected: { backgroundColor: '#E0E0E0' },
  yearText: { fontSize: 14, fontWeight: 'bold' },
  yearTextSelected: { color: '#FFF' },
  yearTextUnselected: { color: '#000' },
  statsScroll: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  statCard: {
    width: 140,
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    marginRight: 10,
    height: 100,
    justifyContent: 'space-between',
  },
  cardTitle: { fontSize: 13, fontWeight: 'bold', color: '#333' },
  cardValue: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  chartCard: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    marginBottom: 15,
    height: 280,
    justifyContent: 'space-between',
  },
  mapCard: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    marginBottom: 15,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10
  },
  mapWrapper: {
    width: '100%',
    height: 350,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mapWebView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
