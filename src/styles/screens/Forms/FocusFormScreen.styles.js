import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 20 },
  gpsButton: { backgroundColor: '#3AC0ED', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 8, marginBottom: 15, marginHorizontal: 30 },
  gpsButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  mandatoryText: { fontSize: 11, color: '#333', marginBottom: 15 },
  gpsIcon: { marginRight: 8 },
  requiredMark: { color: 'red' },
  cepIndicator: { marginLeft: 8 },
  descriptionRow: { alignItems: 'flex-start', borderBottomWidth: 0 },
  descriptionLabel: { marginTop: 15 },
  formContainer: { borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  formRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F0F0', minHeight: 60 },
  label: { width: 100, fontSize: 12, fontWeight: 'bold', color: '#000' },
  input: { flex: 1, fontSize: 14, color: '#333', paddingVertical: 10, height: 50 },
  pickerContainer: { flex: 1, justifyContent: 'center', color: '#333' },
  pickerElement: { color: '#333', fontSize: 14 },
  bairroWrapper: { flex: 1 },
  customBairroInput: { height: 50, fontSize: 14, paddingVertical: 10, color: '#333' },
  textArea: { height: 80, textAlignVertical: 'top', marginTop: 5 },

  // Estilos da Galeria
  imageSection: { marginTop: 10, borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 15 },
  imageLabel: { fontSize: 12, fontWeight: 'bold', color: '#000', marginBottom: 10 },
  imageScrollContainer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  imageBtn: { width: 80, height: 80, backgroundColor: '#F0F0F0', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  imageBtnText: { fontSize: 11, color: '#555', marginTop: 5, fontWeight: '500' },

  // Estilo da Miniatura (Thumbnail)
  previewContainer: { width: 80, height: 80, borderRadius: 12, overflow: 'hidden', position: 'relative' },
  previewImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  removeImageBtn: { position: 'absolute', top: 4, right: 4, backgroundColor: 'rgba(255,0,0,0.8)', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  submitButton: { backgroundColor: '#3AC0ED', height: 55, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 35 },
  submitButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});
