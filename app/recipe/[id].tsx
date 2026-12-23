import { useLocalSearchParams } from 'expo-router';
import { ScreenPlaceholder } from '../../components/ScreenPlaceholder';

export default function DetailResepScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenPlaceholder
      title={`05_Detail Resep (${id ?? 'preview'})`}
      subtitle="Menampilkan foto, takaran bahan, langkah-langkah seduh, toggle favorit, serta tombol Edit & Hapus."
      owner="Orang 2 (Data & CRUD)"
      filePath="app/recipe/[id].tsx"
    />
  );
}
