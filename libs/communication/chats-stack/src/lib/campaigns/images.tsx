import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  Text,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { StylesObj } from './campaigns';
import { pickImagesWeb } from '@zonofi/seller-utilities';
import axios from 'axios';

import { ThemeContext, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { stickersData } from './stickerdata';
import { SelectedSize } from './resize';

interface ImagesProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  selectedSize: SelectedSize;
}

interface Sticker {
  url: any;
  width: number;
  alt: string;
}

export const convertImageUrlToBase64 = async (imageUrl) => {
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onloadend = () => {
        resolve(reader.result);
      };

      reader.onerror = () => {
        reject('Error reading the image blob');
      };
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Error converting image URL to base64:', error);
    return '';
  }
};

export const Images: React.FC<ImagesProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
  setHistory,
  setindexHistory,
  selectedSize,
}) => {
  const [stickers, setStickers] = useState<Sticker[]>();
  const [isSearchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  // const API_KEY = '42852045-d8d24af352bcce4c7a2754614';
  // const BASE_URL = 'https://pixabay.com/api/';

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const inputRef = useRef(null) as any;

  const canvasWidth = selectedSize?.width;
  const canvasHeight = selectedSize?.height;

  const calculateImageWidth = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.3;
  };

  const calculateImageHeight = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.3;
  };
  const calculateX = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.14;
  };

  const calculateY = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.14;
  };
  const handleImageLoad = async () => {
    const media = await pickImagesWeb();

    const newImage = {
      x: calculateX(),
      y: calculateY(),
      image: media[0].path,
      width: calculateImageWidth(),
      height: calculateImageHeight(),
      type: 'uploadImage',
      id: `image_${media[0].path}`,
    };

    setArrayObjectsLayer((prevArray) => [...prevArray, newImage]);
    setSelectedObject(newImage);
  };

  const setStickersData = async () => {
    const stickersData_ = stickersData?.map(async (x) => {
      const stickerUrl = await convertImageUrlToBase64(x?.url);
      return {
        ...x,
        url: stickerUrl,
      };
    });
    const result: Sticker[] = await Promise.all(stickersData_);
    setStickers(result);
  };

  useEffect(() => {
    setStickersData();
  }, []);

  return (
    <div style={styles.container1}>
      <div style={styles.uploadImageContainer}>
        <p
          style={{
            ...styles.text,
            ...{ color: theme.text.primary, ...theme.fontConfig.semiBold },
          }}
        >
          Do you want to upload your own images?
        </p>
        <div onClick={handleImageLoad} style={styles.button2}>
          <p
            style={{ ...styles.buttonText, ...{ ...theme.fontConfig.regular } }}
          >
            Upload Image
          </p>
        </div>
      </div>

      <p
        style={{
          ...styles.text,
          ...{
            color: theme.text.primary,
            ...theme.fontConfig.semiBold,
            marginLeft: 10,
          },
        }}
      >
        Stickers
      </p>
      <Hoverable style={{ marginHorizontal: 6 }}>
        {({ hovered }) => (
          <View
            style={[
              styles.textInput,
              {
                alignSelf: 'center',
                marginBottom: 10,
                marginTop: -6,
                backgroundColor: theme?.menu?.background,
                borderColor: isSearchActive
                  ? '#b88bfe'
                  : hovered
                  ? '#969ba0'
                  : theme.enableEdit
                  ? 'transparent'
                  : '#bfc4c8',
              },
            ]}
          >
            <Icon
              type={'evilicon'}
              name={'search'}
              size={30}
              style={{ marginRight: 8, marginLeft: 0, marginTop: -1 }}
              color={theme.enableEdit ? theme.text.primary : '#0d1317'}
            />
            <TextInput
              style={[
                {
                  fontSize: 14,
                  color: theme.text.primary,
                  ...theme.fontConfig.semiBold,
                  marginBottom: 3,
                },
              ]}
              onBlur={() => setSearchActive(false)}
              onFocus={() => setSearchActive(true)}
              value={searchText}
              onChangeText={(text) => setSearchText(text)}
              ref={inputRef}
              placeholder={'Search by random'}
              placeholderTextColor={
                theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
              }
            />
          </View>
        )}
      </Hoverable>
      <ScrollView
        style={{ height: '67.5%' }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={true}
      >
        {stickers?.map((sticker) => {
          return (
            <TouchableOpacity
              key={sticker.url}
              style={styles.button}
              onPress={() => {
                const idres = uuidv4();
                const stickerProps = {
                  id: idres,
                  src: sticker.url,
                  width: calculateImageWidth(),
                  height: calculateImageHeight(),
                  x: calculateX(),
                  y: calculateY(),
                  type: 'StickerImage',
                }
                setArrayObjectsLayer((prevArray) => [
                  ...prevArray,
                  stickerProps,
                ]);
                setSelectedObject(stickerProps);
                setHistory((prevHistory) => [
                  ...prevHistory,
                  [
                    stickerProps
                  ],
                ]);
                setindexHistory((prevIndex) => prevIndex + 1);
              }}
            >
              <Image
                source={{ uri: sticker.url }}
                style={{ width: sticker.width, height: 80 }}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </div>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  container1: {
    width: 258,
  },
  button: {
    width: 80,
    marginVertical: 5,
    marginHorizontal: 15,
  },
  textInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    fontSize: 16,
    width: '96%',
    height: 40,
    paddingHorizontal: 4,
  },
  text: {
    fontSize: 16,
  },
  button2: {
    backgroundColor: '#2196F3',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    width: 110,
    height: 36,
    cursor: 'pointer',
    marginTop: -5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadImageContainer: {
    margin: 10,
    marginTop: -5,
  },
});

export default Images;
