import { router } from 'expo-router';
import { Alert } from 'react-native';
import RecipeForm from '../../components/RecipeForm';
import { addRecipe } from '../../services/recipeStorage';
import { RecipeInput } from '../../types/recipe';

export default function TambahResepScreen() {
  const handleSubmit = async (input: RecipeInput) => {
    const recipe = await addRecipe(input);
    Alert.alert('Resep tersimpan', 'Resep baru berhasil ditambahkan.');
    router.replace(`/recipe/${recipe.id}`);
  };

  return <RecipeForm submitLabel="Simpan Resep" onSubmit={handleSubmit} />;
}
