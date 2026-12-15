import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { height: 90, paddingTop: 35, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  backButton: { marginRight: 15 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  formContainer: { padding: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 5, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#CCC', borderRadius: 8, height: 50, paddingHorizontal: 15, backgroundColor: '#FFF', color: '#000', marginBottom: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#CCC', borderRadius: 8, backgroundColor: '#FFF', marginBottom: 10, justifyContent: 'center' },
  textArea: { height: 100, textAlignVertical: 'top', paddingTop: 12 },
  submitButton: { backgroundColor: '#3AC0ED', height: 50, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  submitButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});
