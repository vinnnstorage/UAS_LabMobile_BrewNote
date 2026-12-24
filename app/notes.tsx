import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { addNote, deleteNote, getNotes } from '../services/noteStorage';
import { PersonalNote } from '../types/recipe';
import { showAlert, showConfirm } from '../utils/alert';

export default function CatatanPribadiScreen() {
  const { colors } = useTheme();
  const [notes, setNotes] = useState<PersonalNote[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const load = useCallback(async () => setNotes(await getNotes()), []);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const save = async () => {
    if (!title.trim() || !content.trim()) {
      showAlert('Catatan belum lengkap', 'Isi judul dan konten catatan terlebih dahulu.');
      return;
    }
    await addNote({ title, content });
    setTitle('');
    setContent('');
    setModalVisible(false);
    await load();
  };

  const remove = (note: PersonalNote) =>
    showConfirm(
      'Hapus catatan?',
      `Catatan "${note.title}" akan dihapus.`,
      async () => {
        await deleteNote(note.id);
        await load();
      },
      'Hapus'
    );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={[styles.back, { backgroundColor: colors.surfaceMuted }]}><Ionicons name="chevron-back" size={22} color={colors.primary} /></Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Catatan pribadi</Text>
          <Pressable onPress={() => setModalVisible(true)} style={[styles.add, { backgroundColor: colors.primary }]}><Ionicons name="add" size={22} color="#FFFFFF" /></Pressable>
        </View>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Simpan ide racikan, hasil eksperimen, dan tips seduh favoritmu.</Text>
        {notes.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="document-text-outline" size={42} color={colors.primary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Belum ada catatan</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, textAlign: 'center' }]}>Tekan tombol tambah untuk membuat catatan pertamamu.</Text>
            <Pressable onPress={() => setModalVisible(true)} style={[styles.create, { backgroundColor: colors.primary }]}><Text style={styles.createText}>Buat catatan</Text></Pressable>
          </View>
        ) : notes.map((note) => (
          <View key={note.id} style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.noteTop}>
              <Text style={[styles.noteTitle, { color: colors.text }]}>{note.title}</Text>
              <Pressable onPress={() => remove(note)} hitSlop={8}><Ionicons name="trash-outline" size={19} color={colors.danger} /></Pressable>
            </View>
            <Text style={[styles.noteContent, { color: colors.textSecondary }]}>{note.content}</Text>
            <Text style={[styles.date, { color: colors.textMuted }]}>{new Date(note.createdAt).toLocaleDateString('id-ID')}</Text>
          </View>
        ))}
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.overlay}>
          <View style={[styles.modal, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Catatan baru</Text>
              <Pressable onPress={() => setModalVisible(false)}><Ionicons name="close" size={24} color={colors.textSecondary} /></Pressable>
            </View>
            <TextInput value={title} onChangeText={setTitle} placeholder="Judul catatan" placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text, backgroundColor: colors.background, borderColor: colors.border }]} />
            <TextInput value={content} onChangeText={setContent} multiline textAlignVertical="top" placeholder="Tulis catatanmu di sini..." placeholderTextColor={colors.textMuted} style={[styles.input, styles.textarea, { color: colors.text, backgroundColor: colors.background, borderColor: colors.border }]} />
            <Pressable onPress={save} style={[styles.save, { backgroundColor: colors.primary }]}><Text style={styles.createText}>Simpan catatan</Text></Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: SPACING.lg, gap: 13, paddingBottom: 35 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 23, fontWeight: '700' },
  add: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  subtitle: { fontSize: 13, lineHeight: 20 },
  empty: { marginTop: 22, borderWidth: 1, borderRadius: RADIUS.lg, padding: 24, alignItems: 'center', gap: 12 },
  emptyTitle: { fontSize: 17, fontWeight: '700' },
  create: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: RADIUS.md },
  createText: { color: '#FFFFFF', fontWeight: '700', textAlign: 'center' },
  note: { borderWidth: 1, borderRadius: RADIUS.lg, padding: 15, gap: 9 },
  noteTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  noteTitle: { flex: 1, fontSize: 16, fontWeight: '700' },
  noteContent: { fontSize: 14, lineHeight: 21 },
  date: { fontSize: 11 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modal: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, gap: 14 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modalTitle: { fontSize: 20, fontWeight: '700' },
  input: { borderWidth: 1, borderRadius: RADIUS.md, minHeight: 48, paddingHorizontal: 13, paddingVertical: 12, fontSize: 14 },
  textarea: { minHeight: 150, textAlignVertical: 'top' },
  save: { minHeight: 48, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
});
