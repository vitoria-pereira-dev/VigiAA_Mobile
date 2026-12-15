import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export const barChartConfig = {
  backgroundColor: colors.chartBackground,
  backgroundGradientFrom: colors.chartBackground,
  backgroundGradientTo: colors.chartBackground,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: { borderRadius: borders.radius.xl },
};

export const lineChartConfig = {
  backgroundColor: colors.chartBackground,
  backgroundGradientFrom: colors.chartBackground,
  backgroundGradientTo: colors.chartBackground,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: {
    borderRadius: borders.radius.xl
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: colors.chartAccent
  }
};

export default StyleSheet.create({
  barChart: { borderRadius: borders.radius.md },
  container: { flex: 1, backgroundColor: colors.mutedBackground },
  contentContainer: { padding: spacing.lg, paddingBottom: spacing.tabBottom },
  yearScroll: { marginBottom: spacing.lg },
  yearButton: {
    width: 80,
    height: 40,
    borderRadius: borders.radius.rounded,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  yearButtonSelected: { backgroundColor: colors.black },
  yearButtonUnselected: { backgroundColor: colors.divider },
  yearText: { fontSize: typography.size.body, fontWeight: typography.weight.bold },
  yearTextSelected: { color: colors.white },
  yearTextUnselected: { color: colors.black },
  statsScroll: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  statCard: {
    width: 140,
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borders.radius.md,
    elevation: 1,
    marginRight: spacing.md,
    height: 100,
    justifyContent: 'space-between',
  },
  cardTitle: { fontSize: typography.size.small, fontWeight: typography.weight.bold, color: colors.textPrimary },
  cardValue: { fontSize: typography.size.title, fontWeight: typography.weight.bold, color: colors.black },
  chartCard: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borders.radius.md,
    elevation: 1,
    marginBottom: spacing.lg,
    height: 280,
    justifyContent: 'space-between',
  },
  mapCard: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borders.radius.md,
    elevation: 1,
    marginBottom: spacing.lg,
  },
  chartTitle: {
    fontSize: typography.size.bodyLarge,
    fontWeight: typography.weight.bold,
    color: colors.black,
    marginBottom: spacing.md
  },
  mapWrapper: {
    width: '100%',
    height: 350,
    borderRadius: borders.radius.lg,
    overflow: 'hidden',
    marginTop: spacing.lg,
    borderWidth: borders.width.thin,
    borderColor: colors.divider,
  },
  mapWebView: {
    flex: 1,
    backgroundColor: colors.transparent,
  },
});
