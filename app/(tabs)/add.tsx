import { router } from 'expo-router';
import RecipeForm from '../../components/RecipeForm';
import { addRecipe } from '../../services/recipeStorage';
import { RecipeInput } from '../../types/recipe';
import { showAlert } from '../../utils/alert';

export default function TambahResepScreen() {
  const handleSubmit = async (input: RecipeInput) => {
    const recipe = await addRecipe(input);
    showAlert('Resep tersimpan', 'Resep baru berhasil ditambahkan.');
    router.push(`/recipe/${recipe.id}`);
  };

  return <RecipeForm submitLabel="Simpan Resep" resetOnSubmit onSubmit={handleSubmit} />;
}
