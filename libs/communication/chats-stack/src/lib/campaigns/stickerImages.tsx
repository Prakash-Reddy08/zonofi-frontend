import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { StylesObj } from './campaigns';
import axios from 'axios';

import box from './Images/box.png';
import deliveryImage from './Images/delivery (1).png';
import orderNow from './Images/order-now (1).png';
import telePhone from './Images/telephone.png';
import tracking from './Images/tracking.png';
import restaurant from './Images/restaurant-app.png';
import checkout from './Images/checkout.png';
import order from './Images/order.png';
import boxCheck from './Images/box-check.png';
import { ThemeContext, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface StickerImageProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
}

interface Sticker {
  url: string;
  width: number;
  alt: string;
}

const StickerImage: React.FC<StickerImageProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
  setHistory,
  setindexHistory,
}) => {
  const [stickers, setStickers] = useState<Sticker[]>();
  const [serchText, setSearchText] = useState('e-commerce');
  const API_KEY = '42852045-d8d24af352bcce4c7a2754614';
  const BASE_URL = 'https://pixabay.com/api/';

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const inputRef = useRef(null) as any;

  const fetchStickers = async () => {
    try {
      const response = await axios.get(`${BASE_URL}`, {
        params: {
          key: API_KEY,
          q: serchText,
          per_page: 20,
          safesearch: true,
          category: 'business',
        },
      });

      const stickers = response?.data?.hits?.map((x) => ({
        url: x?.previewURL,
        width: 90,
        alt: '-',
      }));
      setStickers(stickers);
      return response.data;
    } catch (error) {
      console.error('Error fetching stickers:', error);
      return [];
    }
  };

  useEffect(() => {
    fetchStickers();
  }, [serchText]);

  return (
    <>
      <View
        style={[
          styles.textInput,
          {
            alignSelf: 'center',
            margin: 10,
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
          },
        ]}
      >
        <Icon
          type={'feather'}
          name={'search'}
          size={20}
          style={{ marginRight: 10, marginLeft: 4 }}
          color={colors.gray.primary}
        />
        <TextInput
          style={[
            {
              fontSize: 14,
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
              marginBottom: 3
            },
          ]}
          value={serchText}
          onChangeText={(text) => setSearchText(text)}
          ref={inputRef}
          placeholder={'Search by random'}
          placeholderTextColor={
            theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
          }
        />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={true}>
        {stickers?.map((sticker) => (
          <TouchableOpacity
            key={sticker.url}
            style={styles.button}
            onPress={() => {
              const idres = uuidv4();
              setArrayObjectsLayer((prevArray) => [
                ...prevArray,
                {
                  id: idres,
                  src: sticker.url,
                  width: sticker.width,
                  height: 150,
                  x: 400,
                  y: 150,
                  type: 'StickerImage',
                },
              ]);
              setSelectedObject({
                id: idres,
                src: sticker.url,
                width: sticker.width,
                height: 150,
                x: 40,
                y: 40,
                type: 'StickerImage',
              });
              setHistory((prevHistory) => [
                ...prevHistory,
                [
                  {
                    id: idres,
                    src: sticker.url,
                    width: sticker.width,
                    height: 150,
                    x: 40,
                    y: 40,
                    type: 'StickerImage',
                  },
                ],
              ]);
              setindexHistory((prevIndex) => prevIndex + 1);
            }}
          >
            <Image
              source={{ uri: sticker.url }}
              style={{ width: sticker.width, height: 150, marginRight: 2 }}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  button: {
    marginVertical: 5,
    marginHorizontal: 2,
  },
  textInput: {
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3, // Android elevation
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    borderRadius: 4,
    shadowOpacity: 0.6,
    shadowRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    width: 222,
    height: 36,
    paddingHorizontal: 4,
  },
});

export default StickerImage;
