import { StyleSheet } from 'react-native';
import { borders, colors, spacing, typography } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    height: 90,
    paddingTop: spacing.headerTop, // Espaço para a barra de status do celular
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { marginRight: spacing.lg },
  headerTitle: { fontSize: typography.size.header, fontWeight: typography.weight.bold, color: colors.black },

  scrollContent: { padding: spacing.lg, paddingBottom: 50 },

  infoBox: {
    backgroundColor: colors.symptomBackground, // Azul claro correspondente ao do Kivy
    padding: spacing.lg,
    borderRadius: borders.radius.card,
    marginBottom: spacing.xl,
  },
  infoText: { fontSize: typography.size.body, fontWeight: typography.weight.bold, color: colors.textPrimary, textAlign: 'center' },

  sectionTitle: { fontSize: typography.size.sectionTitle, fontWeight: typography.weight.bold, color: colors.black, marginBottom: spacing.lg, marginTop: spacing.md },

  // O truque para simular o GridLayout de 3 colunas
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '31%', // Deixa espaço para o respiro entre os 3 itens
    height: 130, // Mesma altura aproximada do Kivy
    backgroundColor: colors.white,
    borderRadius: borders.radius.lg,
    elevation: 2, // Sombra no Android
    shadowColor: colors.black, // Sombra no iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    borderWidth: borders.width.thin,
    borderColor: colors.formDivider,
  },
  cardImage: {
    width: '100%',
    height: '75%', // Ocupa a maior parte do topo
    resizeMode: 'cover',
  },
  cardTextContainer: {
    height: '25%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxs,
    paddingTop: spacing.xxs,
  },
  cardText: {
    fontSize: typography.size.micro,
    textAlign: 'center',
    color: colors.black,
    fontWeight: typography.weight.medium,
  },
});
