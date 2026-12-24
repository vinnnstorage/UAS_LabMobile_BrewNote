import { ImageSourcePropType } from 'react-native';

export const COFFEE_IMAGES = {
  splash: require('../assets/images/coffee/splash.jpg'),
  'caramel-macchiato': require('../assets/images/coffee/caramel-macchiato.png'),
  'iced-latte': require('../assets/images/coffee/iced-latte.png'),
  'matcha-fusion': require('../assets/images/coffee/matcha-fusion.png'),
  'vanilla-latte': require('../assets/images/coffee/vanilla-latte.png'),
  americano: require('../assets/images/coffee/americano.png'),
  'dirty-coffee': require('../assets/images/coffee/dirty-coffee.png'),
} as const;

export type LocalCoffeeImageKey = keyof typeof COFFEE_IMAGES;

/**
 * Resolve recipe image source:
 * - "local:caramel-macchiato" -> bundled local asset from Figma
 * - "file://..." or "https://..." -> user picked or remote URI
 * - fallback -> Caramel Macchiato local asset
 */
export function getRecipeImageSource(imageUri?: string): ImageSourcePropType {
  if (!imageUri) {
    return COFFEE_IMAGES['caramel-macchiato'];
  }
  if (imageUri.startsWith('local:')) {
    const key = imageUri.replace('local:', '') as LocalCoffeeImageKey;
    return COFFEE_IMAGES[key] ?? COFFEE_IMAGES['caramel-macchiato'];
  }
  return { uri: imageUri };
}
