import React, { useContext, useEffect, useRef, useState } from 'react';

import { StylesObj, CanvasBackground } from './campaigns';
import { backgrounds } from './stickerdata';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { convertImageUrlToBase64 } from './images';


interface BackgroundImageProps {
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setBackgroundCanvasImage: React.Dispatch<
    React.SetStateAction<CanvasBackground>
  >;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
}

export const BackgroundImage: React.FC<BackgroundImageProps> = ({
  setHistory,
  setBackgroundCanvasImage,
  setShowCanvas,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchInput, setSearchInput] = useState('');
  const [isSearchActive, setSearchActive] = useState(false);
  const [backgroundData, setBackgroundData] = useState<any[]>([]);



  const getBackgroundImages = async () => {
    const backgroundData_ = backgrounds?.map(async (x) => {
      const backgroundUrl = await convertImageUrlToBase64(x);
      return backgroundUrl;
    });
    const result: any[] = await Promise.all(backgroundData_);
    setBackgroundData(result);
  };

  useEffect(() => {
    getBackgroundImages();
  }, []);

  const inputRef = useRef(null) as any;


  const getBackgrounds = () => {
    return (
      <div style={styles.backgroundContainer}>
        {backgroundData.map((src) => (
          <img
            src={src}
            alt={src}
            style={styles.backgroundStyles}
            onClick={() =>
              setBackgroundCanvasImage({
                backgroundImage: src,
                backgroundColor: '',
              })
            }
          />
        ))}
      </div>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.colorsContainer}>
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
                value={searchInput}
                onChangeText={(text) => setSearchInput(text)}
                ref={inputRef}
                placeholder={'Try "blue" or "#00c4cc"'}
                placeholderTextColor={
                  theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
                }
              />
            </View>
          )}
        </Hoverable>
        <ScrollView
          style={{ height: 500 }}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={true}
        >
          {searchInput?.length > 1 ? null : (
            <>
              <View style={[styles.flexRow, { marginBottom: 10 }]}>
                <Image
                  source={{ uri: SHARED_SVGS.DefaultColour }}
                  style={styles.imageStyles}
                />
                <Text
                  style={{
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  }}
                >
                  backgrounds
                </Text>
              </View>
              <View style={styles.documentColorsContainer}>
                {getBackgrounds()}
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 15,
  },
  colorsContainer: {
    flex: 1,
  },
  flexColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  textInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    width: '96%',
    height: 40,
    paddingHorizontal: 4,
  },
  scrollContainer: {
    flexDirection: 'column',
    display: 'flex',
    width: '100%',
    height: '100%',
    paddingHorizontal: 8,
    marginTop: 10,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageStyles: {
    height: 24,
    width: 24,
    marginRight: 5,
  },
  backgroundStyles: {
    width: 100,
    height: 120,
    marginBottom: 10,
    borderRadius: 4,
    cursor: 'pointer',
  },
  colorPicker: {
    height: 44.5,
    width: 44.5,
    maxWidth: 44.5,
    maxHeight: 44.5,
    marginTop: 10,
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorPickerContainer: {
    backgroundImage: `url(${SHARED_SVGS.ColorPicker})`,
    BackgroundImageize: 'cover',
    height: 44.5,
    width: 44.5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
  addButtonStyles: {
    backgroundColor: '#fff',
    borderRadius: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    height: 24,
    width: 24,
  },
  colorContainer: {
    width: 44.5,
    height: 44.5,
    marginRight: 15,
    zIndex: 2344,
    marginBottom: 15,
  },
  documentColorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  button: {
    height: 50,
    width: '100%',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    borderRadius: 4,
    maxHeight: 40,
    height: 36,
    width: 234,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  backgroundContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-evenly',
  },
  directionContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    height: 'auto',
    paddingLeft: 10,
    // alignItems: 'center',
  },
  directionText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    borderRadius: 4,
    marginRight: 5,
    marginBottom: -8,
    height: 25,
    width: 65,
    color: '#fff',
    cursor: 'pointer',
  },
  chromePickerContainer: {
    borderRadius: 4,
    width: 225,
  },
  text: {
    marginTop: -13,
    paddingLeft: 10,
  },
  crossText: {
    fontSize: 10,
    cursor: 'pointer',
    color: '#fff',
  },
  crossContainer: {
    alignSelf: 'flex-end',
    backgroundColor: 'grey',
    height: 15,
    width: 15,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    cursor: 'pointer',
    zIndex: 3232,
    position: 'absolute',
    marginTop: -8,
  },
});

export default BackgroundImage;
