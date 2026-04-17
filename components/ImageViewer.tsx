import { Image } from 'expo-image';
import { ImageSourcePropType, StyleSheet } from 'react-native';

type Props = {
  imgSource: ImageSourcePropType;
  selectedImage?: string; // <-- Puede recibir una imagen seleccionada
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  // Si hay una imagen seleccionada, úsala. Si no, usa la por defecto.
  const imageSource = selectedImage ? { uri: selectedImage } : imgSource;

  return <Image source={imageSource} style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
});