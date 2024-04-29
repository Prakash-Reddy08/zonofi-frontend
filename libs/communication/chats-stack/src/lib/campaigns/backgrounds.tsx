import React, { useContext, useEffect, useRef, useState } from 'react';

import { StylesObj, CanvasBackground, elementEnum } from './campaigns';
import { v4 as uuidv4 } from 'uuid';
import { defaultColorCodes } from './defaultColors';
import { backgrounds } from './stickerdata';
import { Buffer } from 'buffer';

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
  GradientButton,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { ChromePicker } from 'react-color';
import './backgroundStyles.scss';
import { convertImageUrlToBase64 } from './images';

interface BackgroundPalette {
  backgroundId: string;
  backgroundCode: string;
}

interface BackgroundsProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  handleStyleChange: (selectedObject: StylesObj) => void;
  setBackgroundCanvasImage: React.Dispatch<
    React.SetStateAction<CanvasBackground>
  >;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
  selectedElementType: elementEnum;
}

interface Gradient {
  direction: string;
  colors: string[];
}

export const Backgrounds: React.FC<BackgroundsProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setHistory,
  setindexHistory,
  handleStyleChange,
  setBackgroundCanvasImage,
  setShowCanvas,
  selectedElementType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchInput, setSearchInput] = useState('');
  const [isSearchActive, setSearchActive] = useState(false);
  const [colourPopup, setColourPopup] = useState(false);
  const [color, setColor] = useState('#4072D2');
  const [colorId, setColorId] = useState('');
  const [backgroundsData, setBackgroundData] = useState<any[]>([]);
  const [loadedGradientColors, setLoadedGradientColor] = useState<Gradient[]>(
    []
  );
  const [defaultGradientColors, setDefaultGradientColors] = useState<
    Gradient[]
  >([]);

  const gradientDirections = [
    'to bottom',
    'to top',
    'to right',
    'to left',
    '45deg',
    '135deg',
  ];
  const [gradient, setGradient] = useState<Gradient>({
    direction: gradientDirections[0],
    colors: [],
  });

  const [backgroundPalettes, setBackgroundPalettes] = useState<
    BackgroundPalette[]
  >([]);
  const [photoBackgroundPalettes, setphotoBackgroundPalettes] = useState<
    BackgroundPalette[]
  >([]);

  const defaultColors: BackgroundPalette[] = defaultColorCodes?.map(
    (x, index) => ({
      backgroundId: `${index}`,
      backgroundCode: x,
    })
  );

  const getloadedGradientsPalettes = (list: string[][]) => {
    return list?.map((data: string[]) => ({
      direction: 'to right',
      colors: data,
    }));
  };

  React.useEffect(() => {
    const loadedGradients = [
      ['#a6a6a6', '#ffffff'],
      ['#fff7ad', '#ffa9f9'],
      ['#cdffd8', '#94b9ff'],
    ];
    const defaultGradients = [
      ['#000000', '#737373'],
      ['#000000', '#c89116'],
      ['#000000', '#3533cd'],
      ['#ff3131', '#ff914d'],
      ['#ff5757', '#8c52ff'],
      ['#5170ff', '#ff66c4'],
      ['#004aad', '#cb6ce6'],
      ['#8c52ff', '#5ce1e6'],
      ['#5de0e6', '#004aad'],
      ['#ffde59', '#ff914d'],
      ['#ff66c4', '#ffde59'],
      ['#8c52ff', '#ff914d'],
    ];
    setLoadedGradientColor(getloadedGradientsPalettes(loadedGradients));
    setDefaultGradientColors(getloadedGradientsPalettes(defaultGradients));
  }, []);

  const getStartEnd = (direction: string) => {
    switch (direction) {
      case 'to bottom':
        return {
          start: { x: 0, y: window.innerHeight },
          end: { x: 0, y: 0 },
        };
      case 'to top':
        return {
          start: { x: 0, y: 0 },
          end: { x: 0, y: window.innerHeight },
        };
      case 'to right':
        return {
          start: { x: 0, y: 0 },
          end: { x: window.innerWidth, y: 0 },
        };
      case 'to left':
        return {
          start: { x: window.innerWidth, y: 0 },
          end: { x: 0, y: 0 },
        };
      case '45deg':
        return {
          start: { x: 0, y: 0 },
          end: { x: window.innerWidth, y: window.innerHeight },
        };
      case '135deg':
        return {
          start: { x: window.innerWidth, y: 0 },
          end: { x: 0, y: window.innerHeight },
        };
      default:
        return {
          start: { x: 0, y: 0 },
          end: { x: 0, y: 0 },
        };
    }
  };

  const getColorsList = (colors: string[], length) => {
    switch (length) {
      case 2:
        return [0, colors[0], 1, colors[1]];
      case 3:
        return [0, colors[0], 0.5, colors[1], 1, colors[2]];
      case 4:
        return [0, colors[0], 0.33, colors[1], 0.66, colors[2], 1, colors[3]];
      default:
        return [];
    }
  };

  const handleBackgroundChange = (backgroundCode: string) => {
    let index;
    if (selectedObject) {
      index = arrayObjectsLayer.findIndex(
        (item) => item.id === selectedObject.id
      );
    }
    handleStyleChange({ backgroundColor: backgroundCode });
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.backgroundColor = backgroundCode;
      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };
  const getBackgroundColorPalettes = (
    list: string[]
  ): {
    backgroundId: string;
    backgroundCode: string;
  }[] => {
    return list?.map((x) => ({
      backgroundId: uuidv4(),
      backgroundCode: x,
    }));
  };
  useEffect(() => {
    const defaultBackgrounds = [
      '#cf703b',
      '#ebdacc',
      '#70c1cf',
      '#d1c39c',
      '#516f96',
      '#FFFFFF',
    ];
    const photoBackgrounds = ['#3b3b47', '#5c5b67', '#918b91', '#dbc9c0'];

    // const backgroundPalettes = defaultBackgrounds?.map((x) => ({
    //   backgroundId: uuidv4(),
    //   backgroundCode: x,
    // }));
    setBackgroundPalettes(getBackgroundColorPalettes(defaultBackgrounds));
    setphotoBackgroundPalettes(getBackgroundColorPalettes(photoBackgrounds));
  }, []);

  const [popup, setPopup] = useState({
    id: '',
    active: false,
  });

  const getBackgroundsData = async () => {
    const backgroundData_ = backgrounds?.map(async (x) => {
      const backgroundUrl = await convertImageUrlToBase64(x);
      return backgroundUrl;
    });
    const result: any[] = await Promise.all(backgroundData_);
    setBackgroundData(result);
  };

  useEffect(() => {
    getBackgroundsData();
  }, []);

  const inputRef = useRef(null) as any;

  const getCustomPopup = (content: JSX.Element, id: string) => (
    <CustomPopUp
      icon={content}
      arrow={true}
      color={'transparent'}
      position={['top left']}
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
          <div style={styles.chromePickerContainer}>
            <ChromePicker
              color={color}
              onChange={(val) => {
                setColor(val.hex);
                const updatedBackgroundPalettes = backgroundPalettes?.map((x) =>
                  x?.backgroundId === id ? { ...x, backgroundCode: val.hex } : x
                );
                setBackgroundPalettes(updatedBackgroundPalettes);
              }}
              styles={customColorPickerStyles}
              className="chrome-picker"
            />
            <div style={{ marginTop: -160 }}>
              <p
                style={{
                  ...styles.text,
                  ...{
                    fontSize: 14,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                }}
              >
                Directions
              </p>
              <div
                style={{
                  ...styles.directionContainer,
                  ...{ marginTop: -19, position: 'relative', zIndex: 23234234 },
                }}
              >
                {gradientDirections?.map((x) => (
                  <p
                    onClick={() => {
                      setGradient({ ...gradient, direction: x });
                    }}
                    style={{
                      ...styles.directionText,
                      ...{
                        backgroundColor:
                          gradient?.direction === x ? '#70AEF8' : '#A3A7A9',
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    }}
                  >
                    {x}
                  </p>
                ))}
              </div>

              <p
                style={{
                  ...styles.text,
                  ...{
                    marginTop: 11,
                    color: gradient.colors?.length < 4 ? '#3A80C5' : '#626262',
                    fontSize: 14,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    cursor: gradient.colors?.length < 4 ? 'pointer' : 'text',
                    textDecoration: 'underline',
                  },
                }}
                onClick={() => {
                  const colors = [...gradient.colors, color];
                  gradient.colors?.length < 4 &&
                    setGradient({ ...gradient, colors });
                }}
              >
                Add Color
              </p>
              <div style={styles.directionContainer}>
                {gradient.colors?.map((colorCode: string) => (
                  <div
                    style={{
                      ...styles.flexColumn,
                      ...{ width: 48, marginRight: 4 },
                    }}
                  >
                    <div
                      style={styles.crossContainer}
                      onClick={() => {
                        const filteredColors = gradient.colors?.filter(
                          (code) => code !== colorCode
                        );
                        setGradient({ ...gradient, colors: filteredColors });
                      }}
                    >
                      <p style={styles.crossText}>✖</p>
                    </div>

                    <div
                      style={{
                        ...styles.colorContainer,
                        ...{ backgroundColor: colorCode, marginTop: -4 },
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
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

  const isAddColorActive = popup.id === 'Add a new Gradient' && popup.active;

  const customColorPickerStyles = {
    saturation: {
      borderRadius: '5px',
    },
    hue: {
      height: '10px',
    },
  };

  const getColors = (
    backgroundPalettes: BackgroundPalette[],
    isDefault: boolean
  ) =>
    backgroundPalettes?.map((data) => {
      const isColorActive =
        (popup.id === data?.backgroundCode && popup.active) ||
        data?.backgroundCode === '#FFFFFF';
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
                  if (selectedElementType === elementEnum?.SHAPE) {
                    const index = arrayObjectsLayer?.findIndex(
                      (item) => item?.id === selectedObject?.id
                    );
                    if (arrayObjectsLayer[index]) {
                      const updateObject = { ...arrayObjectsLayer[index] };
                      const svgString = updateObject?.src.replace(
                        /^data:image\/svg\+xml;base64,/,
                        ''
                      );
                      const decodedSVG = Buffer.from(
                        svgString,
                        'base64'
                      ).toString('utf-8');
                      const removedLightGrey = decodedSVG.replace(
                        'lightgray',
                        data?.backgroundCode
                      );
                      const modifiedSVG = removedLightGrey.replace(
                        /fill="#[a-fA-F0-9]{6}"/g,
                        `fill="${data?.backgroundCode}"`
                      );
                      const base64ModifiedSVG =
                        Buffer.from(modifiedSVG).toString('base64');

                      const updatedData = {
                        ...updateObject,
                        src: `data:image/svg+xml;base64,${base64ModifiedSVG}`,
                      };

                      const newArrayObjectLayer = arrayObjectsLayer?.map(
                        (x) => {
                          if (x?.id === selectedObject?.id) {
                            return updatedData;
                          } else {
                            return x;
                          }
                        }
                      );
                      setSelectedObject(updatedData);
                      setArrayObjectsLayer(newArrayObjectLayer);
                      setHistory((prevHistory) =>
                        prevHistory.concat([newArrayObjectLayer])
                      );
                      setindexHistory((prevIndex) => prevIndex + 1);
                    }
                  } else {
                    setBackgroundCanvasImage({
                      backgroundImage: '',
                      backgroundColor: data?.backgroundCode,
                      backgroundGradients: {
                        fillLinearGradientStartPoint: {
                          x: 0,
                          y: 0,
                        },
                        fillLinearGradientEndPoint: {
                          x: 0,
                          y: 0,
                        },
                        fillLinearGradientColorStops: [],
                        fillPriority: '',
                      },
                    });
                    handleBackgroundChange(data?.backgroundCode);
                  }
                  !isDefault && setColourPopup(!colourPopup);
                }}
              >
                <div
                  style={{
                    ...styles.colorPickerContainer,
                    ...{
                      backgroundImage: 'none',
                      backgroundColor: data?.backgroundCode,
                      width: isColorActive ? 36.5 : 44.5,
                      height: isColorActive ? 36.5 : 44.5,
                      borderRadius: isColorActive ? 0 : 5,
                      transition: 'width 0.1s ease, height 0.1s ease',
                    },
                  }}
                ></div>
              </div>,
              data?.backgroundCode
            ),
            data?.backgroundId
          )}
        </View>
      );
    });

  const getGradientColors = (gradients: Gradient[]) => {
    return gradients?.map((data) => {
      const isColorActive =
        popup.id === `${data?.colors?.join(',')}` && popup.active;
      const gradientBackground = `linear-gradient(${
        data?.direction
      }, ${data?.colors?.join(', ')})`;

      const startEnd = getStartEnd(data?.direction);
      const colors = getColorsList(data?.colors, data?.colors?.length);

      const linearGradient = {
        ...startEnd,
        colors,
      };
      return (
        <View style={styles.colorContainer}>
          {getToolTip(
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
                if (selectedElementType === elementEnum?.SHAPE) {
                  const index = arrayObjectsLayer?.findIndex(
                    (item) => item?.id === selectedObject?.id
                  );
                  if (arrayObjectsLayer[index]) {
                    const updateObject = { ...arrayObjectsLayer[index] };
                    const svgString = updateObject?.src.replace(
                      /^data:image\/svg\+xml;base64,/,
                      ''
                    );
                    const decodedSVG = Buffer.from(
                      svgString,
                      'base64'
                    ).toString('utf-8');
                    const removedLightGrey = decodedSVG.replace(
                      'lightgray',
                      '#1f1f1f'
                    );

                    let modifiedSVG = removedLightGrey;

                    // console.log('modifiedSVG', modifiedSVG)
                    linearGradient.colors.forEach((color, index) => {
                      const regex = new RegExp(
                        `stop-color="#[a-fA-F0-9]{6}"`,
                        'g'
                      );
                      modifiedSVG = modifiedSVG.replace(
                        regex,
                        `stop-color="${color}"`
                      );
                    });

                    const base64ModifiedSVG =
                      Buffer.from(modifiedSVG).toString('base64');

                    const updatedData = {
                      ...updateObject,
                      src: `data:image/svg+xml;base64,${base64ModifiedSVG}`,
                    };

                    const newArrayObjectLayer = arrayObjectsLayer?.map((x) => {
                      if (x?.id === selectedObject?.id) {
                        return updatedData;
                      } else {
                        return x;
                      }
                    });
                    setSelectedObject(updatedData);
                    setArrayObjectsLayer(newArrayObjectLayer);
                    setHistory((prevHistory) =>
                      prevHistory.concat([newArrayObjectLayer])
                    );
                    setindexHistory((prevIndex) => prevIndex + 1);
                  }
                } else {
                  setBackgroundCanvasImage({
                    backgroundImage: '',
                    backgroundColor: '',
                    backgroundGradientString: gradientBackground,
                    backgroundGradients: {
                      fillLinearGradientStartPoint: linearGradient.start,
                      fillLinearGradientEndPoint: linearGradient.end,
                      fillLinearGradientColorStops: linearGradient.colors,
                      fillPriority: 'linear-gradient',
                    },
                  });
                  handleBackgroundChange(gradientBackground);
                }
              }}
            >
              <div
                style={{
                  ...styles.colorPickerContainer,
                  ...{
                    background: gradientBackground,
                    width: isColorActive ? 36.5 : 44.5,
                    height: isColorActive ? 36.5 : 44.5,
                    borderRadius: isColorActive ? 0 : 5,
                    transition: 'width 0.1s ease, height 0.1s ease',
                  },
                }}
              ></div>
            </div>,
            `${data?.colors?.join(',')}`
          )}
        </View>
      );
    });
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
                  Background colors
                </Text>
              </View>
              <View style={styles.documentColorsContainer}>
                {getColors(backgroundPalettes, false)}
              </View>
              <View style={styles.separator} />

              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                }}
              >
                Create Gradient
              </Text>
              <View style={[styles.documentColorsContainer]}>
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
                              popup.id === 'Add a new Gradient' && popup.active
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
                      'Add a new Gradient'
                    ),
                    'custom'
                  )}
                </View>

                {getGradientColors(loadedGradientColors)}
              </View>

              <View style={styles.separator} />
              <View style={[styles.flexRow, { marginBottom: 5 }]}>
                <Image
                  source={{ uri: SHARED_SVGS.PhotoIcon }}
                  style={styles.imageStyles}
                />
                <Text
                  style={{
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  }}
                >
                  Photo colours
                </Text>
              </View>
              <View style={styles.documentColorsContainer}>
                {getColors(photoBackgroundPalettes, true)}
              </View>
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
              <Text
                style={{
                  color: colors.gray.color,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 12,
                  marginTop: 8,
                  marginBottom: -1,
                }}
              >
                Gradient colors
              </Text>
              <View style={[styles.documentColorsContainer]}>
                {getGradientColors(defaultGradientColors)}
              </View>
            </>
          )}
        </ScrollView>
        {colourPopup && colorId === 'custom' && (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={'Done'}
              onPress={() => {
                setLoadedGradientColor([...loadedGradientColors, gradient]);
                setGradient({
                  direction: gradientDirections[0],
                  colors: [],
                });
              }}
              disabled={gradient.colors?.length > 1 ? false : true}
              style={styles.buttonContainer}
              gradientColors={
                gradient.colors?.length > 1
                  ? Object.values(theme.gradientButton)
                  : ['#999', '#999']
              }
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

export default Backgrounds;
