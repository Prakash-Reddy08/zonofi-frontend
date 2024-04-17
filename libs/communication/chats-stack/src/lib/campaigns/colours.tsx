import React, { useContext, useEffect, useRef, useState } from 'react';

import { StylesObj } from './campaigns';
import { v4 as uuidv4 } from 'uuid';
import { defaultColorCodes } from './defaultColors';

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
  CustomPopUp,
  SHARED_SVGS,
  ThemeContext,
  colors,
  Button,
  fontConfig,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { ChromePicker } from 'react-color';
import './styles.scss';

interface ColorPalette {
  colorId: string;
  colorCode: string;
}

interface ColorsProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  handleStyleChange: (selectedObject: StylesObj) => void;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Colors: React.FC<ColorsProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setHistory,
  setindexHistory,
  handleStyleChange,
  setShowCanvas,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchInput, setSearchInput] = useState('');
  const [isSearchActive, setSearchActive] = useState(false);
  const [colourPopup, setColourPopup] = useState(false);
  const [color, setColor] = useState('#000');
  const [colorId, setColorId] = useState('');

  const [colorPalettes, setColorPalettes] = useState<ColorPalette[]>([]);

  const defaultColors: ColorPalette[] = defaultColorCodes?.map((x, index) => ({
    colorId: `${index}`,
    colorCode: x,
  }));

  const handleColorChange = (colorCode: string) => {
    let index;
    if (selectedObject) {
      index = arrayObjectsLayer.findIndex(
        (item) => item.id === selectedObject.id
      );
    }
    const selection = window.getSelection();
    console.log('selection', selection?.toString());
    handleStyleChange({ fill: colorCode });
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.fill = colorCode;
      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  useEffect(() => {
    setColorPalettes([
      {
        colorId: uuidv4(),
        colorCode: theme.text.primary,
      },
      {
        colorId: uuidv4(),
        colorCode: '#285376',
      },
      {
        colorId: uuidv4(),
        colorCode: '#4481B4',
      },
    ]);
  }, []);

  const [popup, setPopup] = useState({
    id: '',
    active: false,
  });

  const inputRef = useRef(null) as any;

  const getCustomPopup = (content: JSX.Element, id: string) => (
    <CustomPopUp
      icon={content}
      arrow={true}
      color={'transparent'}
      position={['bottom left']}
      event={'click'}
      boxShadow={false}
      onOpen={() => setColorId(id)}
      onClose={() => {
        setPopup({ id: '', active: false });
        setTimeout(() => {
          setColourPopup(false);
        }, 300);
      }}
      content={
        colourPopup && (
          <View style={{ padding: 2 }}>
            <ChromePicker
              color={color}
              onChange={(val) => {
                setColor(val.hex);
                const updatedColorPalettes = colorPalettes?.map((x) =>
                  x?.colorId === id ? { ...x, colorCode: val.hex } : x
                );
                setColorPalettes(updatedColorPalettes);
              }}
              styles={customColorPickerStyles}
              className="chrome-picker"
            />
          </View>
        )
      }
      padding={'0px'}
      arrowStyles={{ marginTop: 4 }}
    />
  );

  const getToolTip = (content: JSX.Element, title: string) => (
    <CustomPopUp
      icon={content}
      arrow={true}
      color={'#9399B0'}
      event={'hover'}
      open={popup.id === title && popup.active}
      boxShadow={false}
      onOpen={() => {
        setPopup({ id: title, active: true });
      }}
      //   onClose={() => {
      //     setPopup({ id: '', active: false });
      //   }}
      content={
        <span
          style={{
            backgroundColor: '#9399B0',
            color: colors.white.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
            fontWeight: 500,
            paddingLeft: 4,
            paddingRight: 4,
            paddingTop: 1.1,
            paddingBottom: 1.8,
            zIndex: 1000000,
          }}
        >
          {title}
        </span>
      }
      padding={'4px'}
      borderRadius={6}
      border={{
        borderRadius: 6,
      }}
      containerStyles={{ borderRadius: 6, zIndex: 1000000 }}
      arrowStyles={{ marginTop: 4 }}
    />
  );

  const isAddColorActive = popup.id === 'Add a new colour' && popup.active;

  const customColorPickerStyles = {
    saturation: {
      borderRadius: '5px',
    },
    hue: {
      height: '10px',
    },
  };

  const getColors = (colorPalettes: ColorPalette[], isDefault: boolean) =>
    colorPalettes?.map((data) => {
      const isColorActive =
        (popup.id === data?.colorCode && popup.active) ||
        data?.colorCode === '#FFFFFF';
      return (
        <View style={styles.colorContainer}>
          {getCustomPopup(
            getToolTip(
              <div
                style={{
                  ...styles.colorPicker,
                  ...{
                    borderWidth: isColorActive ? 2 : 0,
                    borderStyle: isColorActive && 'solid',
                    width: isColorActive ? 41.5 : 44.5,
                    height: isColorActive ? 41.5 : 44.5,
                    borderColor: colourPopup
                      ? '#b88bfe'
                      : isColorActive
                      ? '#969ba0'
                      : theme.enableEdit
                      ? 'transparent'
                      : '#bfc4c8',
                  },
                }}
                onClick={() => {
                  handleColorChange(data?.colorCode);
                  !isDefault && setColourPopup(!colourPopup);
                }}
              >
                <div
                  style={{
                    ...styles.colorPickerContainer,
                    ...{
                      backgroundImage: 'none',
                      backgroundColor: data?.colorCode,
                      width: isColorActive ? 36.5 : 44.5,
                      height: isColorActive ? 36.5 : 44.5,
                      borderRadius: isColorActive ? 0 : 5,
                      transition: 'width 0.1s ease, height 0.1s ease',
                    },
                  }}
                ></div>
              </div>,
              data?.colorCode
            ),
            data?.colorId
          )}
        </View>
      );
    });

  return (
    <View style={styles.container}>
      <View style={styles.colorsContainer}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowCanvas(false)}>
            <Icon
              type="antdesign"
              name="left"
              color="#000000"
              size={16}
              style={{ marginRight: 10 }}
            />
          </TouchableOpacity>

          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 16,
              marginBottom: 3,
            }}
          >
            Back to Templates
          </Text>
        </View>
        <View style={[styles.separator, { marginVertical: 0 }]} />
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
              <View style={[styles.flexRow, { marginBottom: 5 }]}>
                <Image
                  source={{ uri: SHARED_SVGS.DocumentColour }}
                  style={styles.imageStyles}
                />
                <Text
                  style={{
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  }}
                >
                  Document Colours
                </Text>
              </View>
              <View style={styles.documentColorsContainer}>
                <View style={styles.colorContainer}>
                  {getCustomPopup(
                    getToolTip(
                      <div
                        style={{
                          ...styles.colorPicker,
                          ...{
                            borderWidth: isAddColorActive ? 2 : 0,
                            borderStyle: isAddColorActive && 'solid',
                            width: isAddColorActive ? 41.5 : 44.5,
                            height: isAddColorActive ? 41.5 : 44.5,
                            borderColor: colourPopup
                              ? '#b88bfe'
                              : isAddColorActive
                              ? '#969ba0'
                              : theme.enableEdit
                              ? 'transparent'
                              : '#bfc4c8',
                            padding:
                              popup.id === 'Add a new colour' && popup.active
                                ? 0
                                : 0,
                          },
                        }}
                        onClick={() => setColourPopup(!colourPopup)}
                      >
                        <div
                          style={{
                            ...styles.colorPickerContainer,
                            ...{
                              width: isAddColorActive ? 36.5 : 44.5,
                              height: isAddColorActive ? 36.5 : 44.5,
                              borderRadius: isAddColorActive ? 0 : 5,
                              transition: 'width 0.1s ease, height 0.1s ease',
                            },
                          }}
                        >
                          <div style={styles.addButtonStyles}>+</div>
                        </div>
                      </div>,
                      'Add a new colour'
                    ),
                    'custom'
                  )}
                </View>

                {getColors(colorPalettes, false)}
              </View>
              <View style={styles.separator} />
              <View style={[styles.flexRow]}>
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
                  Default Colours
                </Text>
              </View>
              <Text
                style={{
                  color: colors.gray.color,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 12,
                  marginTop: 8,
                  marginBottom: -1,
                }}
              >
                Solid Colours
              </Text>
              <View style={styles.documentColorsContainer}>
                {getColors(defaultColors, true)}
              </View>
            </>
          )}
        </ScrollView>
        {colourPopup && colorId === 'custom' && (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={'Done'}
              onPress={
                () => {
                  // if(colorPalettes?.every((x) => x?.colorCode !== color)) {
                  setColorPalettes([
                    ...colorPalettes,
                    {
                      colorId: uuidv4(),
                      colorCode: color,
                    },
                  ]);
                }

                //   }
              }
              disabled={false}
              style={styles.buttonContainer}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                styles.buttonText,
                { fontFamily: theme.fontConfig.regular.fontFamily },
              ]}
            />
          </View>
        )}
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
    marginVertical: 20,
  },
  colorsContainer: {
    flex: 1,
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
    backgroundSize: 'cover',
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
});

export default Colors;
