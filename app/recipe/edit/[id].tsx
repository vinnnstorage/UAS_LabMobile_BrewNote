import { useLocalSearchParams } from 'expo-router';
import { ScreenPlaceholder } from '../../../components/ScreenPlaceholder';

export default function EditResepScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenPlaceholder
      title={`07_Edit Resep (${id ?? 'preview'})`}
      subtitle="Form edit resep kopi yang sudah terisi otomatis (pre-filled) untuk memperbarui data."
      owner="Orang 2 (Data & CRUD)"
      filePath="app/recipe/edit/[id].tsx"
    />
  );
}
