import { Image } from 'expo-image';
import { Button, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedView } from '@/components/ThemedView';
import productsServices from '../services/products.services';
import { useProductsStore } from '../stores/useProducts';

export default function HomeScreen() {
  const { setProducts } = useProductsStore();
  const handleGetProducts = async () => {
    try {
      const products: any = await productsServices.getAllProducts();
      setProducts(products.products);
      console.log(products);
    } catch (error) {
      console.log(error);
    } finally {
      console.log('finally');
    }
  }
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
      <Button title="GetAllProducts" onPress={handleGetProducts} />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
