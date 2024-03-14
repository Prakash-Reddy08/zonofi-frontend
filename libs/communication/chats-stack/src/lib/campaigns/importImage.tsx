import React from 'react';
import { StylesObj } from './campaigns';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { pickImagesWeb } from '@zonofi/seller-utilities';

interface ImportImageProps {
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
}

export const ImportImage: React.FC<ImportImageProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
}) => {

  const handleImageLoad = async () => {
    const media = await pickImagesWeb();

    const newImage = {
      x: 10,
      y: 10,
      image: media[0].path,
      width: 200,
      height: 200,
      type: 'uploadImage',
      id: `image_${media[0].path}`,
    };

    setArrayObjectsLayer((prevArray) => [...prevArray, newImage]);
    setSelectedObject(newImage);
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleImageLoad} style={styles.button}>
          <Text style={styles.buttonText}>Upload Image</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    margin: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
