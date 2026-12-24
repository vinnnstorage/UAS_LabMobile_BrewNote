import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRecipeImageSource } from '../constants/coffeeImages';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { BrewCategory, BREW_CATEGORIES, Difficulty, DIFFICULTIES, Recipe, RecipeInput } from '../types/recipe';
import { showAlert } from '../utils/alert';

type Props = {
  initialRecipe?: Recipe;
  submitLabel: string;
  resetOnSubmit?: boolean;
  onSubmit: (input: RecipeInput) => Promise<void>;
};

export default function RecipeForm({ initialRecipe, submitLabel, resetOnSubmit = false, onSubmit }: Props) {
  const { colors } = useTheme();
  const [imageUri, setImageUri] = useState(initialRecipe?.imageUri ?? '');
  const [title, setTitle] = useState(initialRecipe?.title ?? '');
  const [category, setCategory] = useState<BrewCategory>(initialRecipe?.category ?? BREW_CATEGORIES[0]);
  const [prepTime, setPrepTime] = useState(String(initialRecipe?.prepTimeMinutes ?? 5));
  const [servings, setServings] = useState(String(initialRecipe?.servings ?? 1));
  const [difficulty, setDifficulty] = useState<Difficulty>(initialRecipe?.difficulty ?? 'Mudah');
  const [description, setDescription] = useState(initialRecipe?.description ?? '');
  const [ingredientsText, setIngredientsText] = useState(initialRecipe?.ingredients.join('\n') ?? '');
  const [stepsText, setStepsText] = useState(initialRecipe?.steps.join('\n') ?? '');
  const [notes, setNotes] = useState(initialRecipe?.notes ?? '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!initialRecipe) return;
    setImageUri(initialRecipe.imageUri ?? '');
    setTitle(initialRecipe.title);
    setCategory(initialRecipe.category);
    setPrepTime(String(initialRecipe.prepTimeMinutes));
    setServings(String(initialRecipe.servings));
    setDifficulty(initialRecipe.difficulty);
    setDescription(initialRecipe.description);
    setIngredientsText(initialRecipe.ingredients.join('\n'));
    setStepsText(initialRecipe.steps.join('\n'));
    setNotes(initialRecipe.notes ?? '');
  }, [initialRecipe]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      showAlert('Izin diperlukan', 'Izinkan akses galeri untuk memilih foto resep.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]?.uri) setImageUri(result.assets[0].uri);
  };

  const submit = async () => {
    const ingredients = ingredientsText.split('\n').map((v) => v.trim()).filter(Boolean);
    const steps = stepsText.split('\n').map((v) => v.trim()).filter(Boolean);
    if (!title.trim()) {
      showAlert('Nama resep wajib diisi', 'Masukkan nama resep terlebih dahulu.');
      return;
    }
    if (ingredients.length === 0) {
      showAlert('Bahan belum diisi', 'Tambahkan minimal satu bahan.');
      return;
    }
    if (steps.length === 0) {
      showAlert('Langkah belum diisi', 'Tambahkan minimal satu langkah pembuatan.');
      return;
    }
    const minutes = Number(prepTime);
    const portions = Number(servings);
    if (!Number.isFinite(minutes) || minutes < 1 || !Number.isFinite(portions) || portions < 1) {
      showAlert('Data tidak valid', 'Waktu dan porsi harus berupa angka minimal 1.');
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        title: title.trim(),
        category,
        prepTimeMinutes: Math.round(minutes),
        servings: Math.round(portions),
        difficulty,
        description: description.trim(),
        ingredients,
        steps,
        notes: notes.trim() || undefined,
        imageUri: imageUri || undefined,
        isFavorite: initialRecipe?.isFavorite ?? false,
      });
      if (resetOnSubmit) {
        setImageUri('');
        setTitle('');
        setCategory(BREW_CATEGORIES[0]);
        setPrepTime('5');
        setServings('1');
        setDifficulty('Mudah');
        setDescription('');
        setIngredientsText('');
        setStepsText('');
        setNotes('');
      }
    } catch (error) {
      console.error('Failed to save recipe:', error);
      showAlert('Gagal menyimpan', 'Terjadi kendala saat menyimpan resep. Coba lagi.');
    } finally {
      setSaving(false);
    }
  };

  const fieldStyle = [styles.input, {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    color: colors.text,
  }];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={[styles.heading, { color: colors.text }]}>{submitLabel}</Text>
          <Text style={[styles.helper, { color: colors.textSecondary }]}>
            Lengkapi informasi resep kopi kamu di bawah ini.
          </Text>

          <Pressable onPress={pickImage} style={[styles.photoBox, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
            <Image source={getRecipeImageSource(imageUri || undefined)} style={styles.photo} />
            <View style={[styles.photoAction, { backgroundColor: colors.primary }]}>
              <Ionicons name="camera-outline" size={17} color="#FFFFFF" />
              <Text style={styles.photoActionText}>{imageUri ? 'Ganti foto' : 'Pilih foto'}</Text>
            </View>
          </Pressable>

          <Text style={[styles.label, { color: colors.text }]}>Nama Resep *</Text>
          <TextInput value={title} onChangeText={setTitle} placeholder="Contoh: Es Kopi Susu Gula Aren" placeholderTextColor={colors.textMuted} style={fieldStyle} />

          <Text style={[styles.label, { color: colors.text }]}>Kategori</Text>
          <View style={styles.chips}>
            {BREW_CATEGORIES.map((item) => (
              <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, { backgroundColor: category === item ? colors.primary : colors.surfaceMuted }]}>
                <Text style={{ color: category === item ? '#FFFFFF' : colors.text, fontSize: 12, fontWeight: '600' }}>{item}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <Text style={[styles.label, { color: colors.text }]}>Waktu (menit)</Text>
              <TextInput value={prepTime} onChangeText={setPrepTime} keyboardType="number-pad" style={fieldStyle} />
            </View>
            <View style={styles.column}>
              <Text style={[styles.label, { color: colors.text }]}>Porsi</Text>
              <TextInput value={servings} onChangeText={setServings} keyboardType="number-pad" style={fieldStyle} />
            </View>
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Tingkat Kesulitan</Text>
          <View style={styles.chips}>
            {DIFFICULTIES.map((item) => (
              <Pressable key={item} onPress={() => setDifficulty(item)} style={[styles.chip, { backgroundColor: difficulty === item ? colors.primary : colors.surfaceMuted }]}>
                <Text style={{ color: difficulty === item ? '#FFFFFF' : colors.text, fontSize: 13, fontWeight: '600' }}>{item}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Deskripsi Singkat</Text>
          <TextInput value={description} onChangeText={setDescription} multiline placeholder="Ceritakan rasa atau karakter minuman..." placeholderTextColor={colors.textMuted} style={[...fieldStyle, styles.multiline]} />

          <Text style={[styles.label, { color: colors.text }]}>Bahan-bahan * (1 baris = 1 bahan)</Text>
          <TextInput value={ingredientsText} onChangeText={setIngredientsText} multiline textAlignVertical="top" placeholder={'Espresso — 30 ml\nSusu — 150 ml'} placeholderTextColor={colors.textMuted} style={[...fieldStyle, styles.largeMultiline]} />

          <Text style={[styles.label, { color: colors.text }]}>Langkah-langkah * (1 baris = 1 langkah)</Text>
          <TextInput value={stepsText} onChangeText={setStepsText} multiline textAlignVertical="top" placeholder={'Siapkan gelas.\nTuang espresso.\nTambahkan susu.'} placeholderTextColor={colors.textMuted} style={[...fieldStyle, styles.largeMultiline]} />

          <Text style={[styles.label, { color: colors.text }]}>Catatan Tambahan</Text>
          <TextInput value={notes} onChangeText={setNotes} multiline placeholder="Tips seduh atau catatan pribadi (opsional)" placeholderTextColor={colors.textMuted} style={[...fieldStyle, styles.multiline]} />

          <Pressable disabled={saving} onPress={submit} style={[styles.submit, { backgroundColor: colors.primary, opacity: saving ? 0.6 : 1 }]}>
            <Ionicons name="save-outline" size={18} color="#FFFFFF" />
            <Text style={styles.submitText}>{saving ? 'Menyimpan...' : submitLabel}</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: SPACING.lg, paddingBottom: 40, gap: 10 },
  heading: { fontSize: 26, fontWeight: '700' },
  helper: { fontSize: 14, marginBottom: 8 },
  photoBox: { borderWidth: 1, borderRadius: RADIUS.lg, overflow: 'hidden', marginBottom: 8 },
  photo: { width: '100%', height: 190 },
  photoAction: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  photoActionText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  label: { fontSize: 14, fontWeight: '700', marginTop: 8 },
  input: { minHeight: 48, borderWidth: 1, borderRadius: RADIUS.md, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  multiline: { minHeight: 82, textAlignVertical: 'top' },
  largeMultiline: { minHeight: 132, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 13, paddingVertical: 10, borderRadius: RADIUS.full },
  twoColumns: { flexDirection: 'row', gap: 12 },
  column: { flex: 1, gap: 6 },
  submit: { minHeight: 52, borderRadius: RADIUS.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 14 },
  submitText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
