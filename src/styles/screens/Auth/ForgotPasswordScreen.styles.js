import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  headerGradient: {
    height: '35%',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 80, height: 80, marginBottom: 5, resizeMode: 'contain' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  subtitle: { fontSize: 15, fontWeight: '600', color: '#000' },
  formContainer: { padding: 25, marginTop: 10 },
  instructionText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 12,
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#FAFAFA',
    color: '#000',
  },
  button: {
    backgroundColor: '#000',
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  backLinkContainer: { marginTop: 20, alignItems: 'center' },
  backLinkText: { color: '#1D76D2', fontWeight: 'bold' },
});
