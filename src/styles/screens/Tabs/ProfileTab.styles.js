import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  deleteAccountItem: { borderBottomWidth: 0 },
  deleteAccountText: { color: '#D9534F', fontWeight: 'bold' },
  container: { flex: 1, backgroundColor: '#FFF' },
  headerProfile: { alignItems: 'center', paddingTop: 30, paddingBottom: 20 },
  avatarContainer: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#E0E0E0', justifyContent: 'center', alignItems: 'center' },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#3AC0ED', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#FFF' },

  fieldsSection: { paddingHorizontal: 15, marginBottom: 20 },
  fieldContainer: { flexDirection: 'row', alignItems: 'center', height: 55, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  fieldLabel: { width: 90, fontSize: 14, fontWeight: 'bold', color: '#333' },
  fieldInput: { flex: 1, fontSize: 15, color: '#000', paddingVertical: 5 },
  fieldInputEditing: { borderBottomWidth: 1, borderBottomColor: '#3AC0ED' },
  actionIcons: { width: 60, alignItems: 'flex-end', justifyContent: 'center' },
  editingIcons: { flexDirection: 'row', gap: 10 },
  iconBtn: { padding: 5 },

  menuContainer: { borderTopWidth: 1, borderTopColor: '#EEE', marginTop: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  menuIcon: { marginRight: 15 },
  menuText: { flex: 1, fontSize: 16, fontWeight: '600', color: '#000' },
});
