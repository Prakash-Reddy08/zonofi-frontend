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

import { ThemeContext, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';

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
  const [isSearchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('e-commerce');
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
          q: searchText,
          per_page: 40,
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
  }, [searchText]);

  return (
    <View style={styles.container1}>
      <Hoverable>
        {({ hovered }) => (
          <View
            style={[
              styles.textInput,
              {
                alignSelf: 'center',
                margin: 10,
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
        style={{ height: 500 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={true}
      >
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
              style={{ width: 80, height: 80, marginRight: 2 }}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: 10,
    width: '100%',
    height: '100%',
    paddingHorizontal: 10,
  },
  container1: {
    width: 359,
  },
  button: {
    width: 80,
    marginVertical: 5,
    marginRight: 2,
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
});

export default StickerImage;
