import { router } from 'expo-router';
import { useEffect } from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { COFFEE_IMAGES } from '../constants/coffeeImages';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Pressable style={styles.container} onPress={() => router.replace('/welcome')}>
      <ImageBackground
        source={COFFEE_IMAGES.splash}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <View style={styles.content}>
          <Text style={styles.brand}>BrewNote</Text>
          <Text style={styles.subtitle}>Catatan resep kopi</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(52, 33, 25, 0.58)',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: '500',
    color: '#F2E7D9',
  },
});
