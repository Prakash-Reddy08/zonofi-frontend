import React, { useContext, useEffect, useState } from 'react';
import { CustomPopUp, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';

import {
  StylesObj,
  StylesObject,
  elementEnum,
  CanvasBackground,
} from './campaigns';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import _ from 'lodash';

interface CampaignHeaderProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  setSelectedSidebar: React.Dispatch<React.SetStateAction<string>>;
  setTab: React.Dispatch<React.SetStateAction<string>>;
  selectedStyles: StylesObject;
  handleStyleChange: (selectedObject: StylesObj) => void;
  setSelectedElementType: React.Dispatch<React.SetStateAction<elementEnum>>;
  selectedElementType: elementEnum;
  backgroundCanvasImage: CanvasBackground;
}

const alignments = ['left', 'right', 'center'];

export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setHistory,
  setindexHistory,
  setSelectedSidebar,
  setTab,
  selectedStyles,
  handleStyleChange,
  setSelectedElementType,
  selectedElementType,
  backgroundCanvasImage,
}) => {
  const [color, setColor] = useState('');
  const [fontSize, setFotSize] = useState(
    16
    // Number(
    //   selectedStyles?.fontSize?.slice(0, selectedStyles?.fontSize?.length - 2)
    // ) ?? 22
  );
  const [alignment, setAlignment] = useState('left');
  const currentTheme = useContext(ThemeContext);
  const [colorsActive, setColorsActive] = useState(false);
  const [backgroundsActive, setBackgroundsActive] = useState(false);
  const [fontFamilyActive, setFontFamilyActive] = useState(false);
  const [backgroundImageActive, setBackgroundImageActive] =  useState(false);
  const [resizeActive, setResizeActive] = useState(false);

  const { theme } = currentTheme;

  const [popup, setPopup] = useState({
    id: '',
    active: false,
  });

  let index;
  if (selectedObject) {
    index = arrayObjectsLayer.findIndex(
      (item) => item.id === selectedObject.id
    );
  }

  // let fontsizeData=18
  // if (selectedObject && selectedObject.type==="text"){
  //      fontsizeData=parseInt(selectedObject.fontSize)
  // }

  useEffect(() => {
    setFotSize(Number(selectedObject?.fontSize ?? 16));
  }, [selectedStyles, selectedObject]);

  const setUnderline = (underline) => {
    if (arrayObjectsLayer[index]) {
      const updateObject: StylesObj = { ...arrayObjectsLayer[index] };
      updateObject.textDecoration = underline;

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const ChangeFontSize = (fontText: string, fontSize_?: number) => {
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      const prev = updateObject.fontSize
        ? Math.ceil(updateObject.fontSize)
        : Math.ceil(fontSize);
      if (prev > 6 && fontText === 'Decrement') {
        updateObject.fontSize = prev - 2;
        setFotSize(prev - 2);
        handleStyleChange({ fontSize: prev - 2 });
      } else if (prev < 99 && fontText === 'Increment') {
        updateObject.fontSize = prev + 2;
        setFotSize(prev + 2);
        handleStyleChange({ fontSize: prev + 2 });
      } else if (prev < 99 && fontText === 'Manual') {
        updateObject.fontSize = fontSize;
        setFotSize(fontSize ?? 3);
        handleStyleChange({ fontSize: fontSize_ ?? 3 });
      }

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const handleColorChange = (event) => {
    setColor(event?.target?.value ?? '');
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.fill = color;

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const changeStyle = (style) => {
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.fontStyle = style;

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const alignText = (alignment) => {
    let newAlignment;
    if (alignment === 'left') {
      newAlignment = 'center';
    } else if (alignment === 'center') {
      newAlignment = 'right';
    } else if (alignment === 'right') {
      newAlignment = 'left';
    }

    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.align = newAlignment;

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }

    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      const stageWidth = 980;
      const textWidth = updateObject.width;
      let newX;
      if (alignment === 'right') {
        newX = stageWidth - textWidth;
      } else if (alignment === 'center') {
        newX = (stageWidth - textWidth) / 2;
      } else {
        newX = 0;
      }
      updateObject.x = newX;
      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
    setAlignment(newAlignment);
  };

  let alignmentIcon;
  if (alignment === 'left') {
    alignmentIcon = (
      <Image source={{ uri: SHARED_SVGS.AlignLeft }} style={styles.iconImage} />
    );
  } else if (alignment === 'center') {
    alignmentIcon = (
      <Image
        source={{ uri: SHARED_SVGS.AlignCenter }}
        style={styles.iconImage}
      />
    );
  } else if (alignment === 'right') {
    alignmentIcon = (
      <Image
        source={{ uri: SHARED_SVGS.AlignRight }}
        style={styles.iconImage}
      />
    );
  } else {
    alignmentIcon = (
      <Image
        source={{ uri: SHARED_SVGS.AlignRight }}
        style={styles.iconImage}
      />
    );
  }

  let fontsizeData = 18;
  if (selectedObject && selectedObject.type === 'text') {
    fontsizeData = selectedObject.fontSize;
  }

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
      onClose={() => {
        setPopup({ id: '', active: false });
      }}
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
            paddingTop: 0.7,
            paddingBottom: 1.8,
          }}
        >
          {title}
        </span>
      }
      padding={'3.5px'}
      borderRadius={6}
      border={{
        borderRadius: 6,
      }}
      containerStyles={{ borderRadius: 6 }}
      arrowStyles={{ marginTop: 4 }}
    />
  );

  const renderBackgroundColorTool = () =>
    getToolTip(
      <div
        style={{
          ...styles.styleButton,
          ...(backgroundsActive
            ? styles.activeStyleButton
            : {
                backgroundColor:
                  popup.id === 'Background Colour' && popup.active
                    ? '#f3f2f5'
                    : 'transparent',
              }),
          ...{ height: 25, width: 25 },
        }}
        onClick={() => {
          setTab('');
          setBackgroundsActive(!backgroundsActive);
          setBackgroundImageActive(false)
          setResizeActive(false)
          setSelectedSidebar('backgrounds');
          setColorsActive(false);
          setFontFamilyActive(false);
          // handleColorChange(color);
        }}
      >
        {!_.isEmpty(backgroundCanvasImage?.backgroundColor) ? (
          <div
            style={{
              ...styles.imageStyles,
              ...{ backgroundColor: backgroundCanvasImage?.backgroundColor },
            }}
          />
        ) : !_.isEmpty(backgroundCanvasImage?.backgroundGradientString) ? (
          <div
            style={{
              ...styles.imageStyles,
              ...{
                background: backgroundCanvasImage?.backgroundGradientString,
              },
            }}
          />
        ) : (
          <Image
            source={{ uri: SHARED_SVGS.ColorPicker }}
            style={styles.imageStyles}
          />
        )}
      </div>,
      'Background Colour'
    );

  const renderPhotoEditTool = () =>
    getToolTip(
      <div
        style={{
          ...styles.styleButton,
          ...(backgroundImageActive
            ? styles.activeStyleButton
            : {
                backgroundColor:
                  popup.id === 'Background Image' && popup.active
                    ? '#f3f2f5'
                    : 'transparent',
              }),
          ...{ height: 25, width: 25 },
        }}
        onClick={() => {
          setTab('');
          setBackgroundImageActive(!backgroundImageActive)
          setBackgroundsActive(false);
          setResizeActive(false)
          setSelectedSidebar('backgroundImage');
          setColorsActive(false);
          setFontFamilyActive(false);
        }}
      >
        {!_.isEmpty(backgroundCanvasImage?.backgroundImage) ? (
          <img
            style={styles.imageStyles}
            src={backgroundCanvasImage?.backgroundImage}
            alt=""
          />
        ) : (
          <Image
            source={{ uri: SHARED_SVGS.PhotoIcon }}
            style={{height: 29, width: 29}}
          />
        )}
      </div>,
      'Background Image'
    );

  const renderResizeTool = () =>
    getToolTip(
      <div
        style={{
          ...styles.styleButton,
          ...(resizeActive
            ? styles.activeStyleButton
            : {
                backgroundColor:
                  popup.id === 'Resize' && popup.active
                    ? '#f3f2f5'
                    : 'transparent',
              }),
          ...{ height: 25, width: 24 },
        }}
        onClick={() => {
          setTab('');
          setBackgroundsActive(false);
          setSelectedSidebar('resize');
          setColorsActive(false);
          setFontFamilyActive(false);
          setResizeActive(!resizeActive)

        }}
      >
        <Icon
          name="size-fullscreen"
          type="simple-line-icon"
          size={18}
          color="#10171a"
          style={{height: 26, width: 18 , display: 'flex', alignItems: 'center'}}
        />
      </div>,
      'Resize'
    );

  const tools = {
    [elementEnum.IMAGE]: null,
    [elementEnum.TEXT]: (
      <>
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              style={{
                ...styles.fontFamilyPicker,
                ...{
                  backgroundColor: fontFamilyActive
                    ? '#e2e5e6'
                    : hovered
                    ? '#f3f2f5'
                    : 'transparent',
                },
              }}
              onPress={() => {
                setTab('');
                setSelectedSidebar('fontFamily');
                setColorsActive(false);
                setFontFamilyActive(!fontFamilyActive);
                setBackgroundsActive(false);
              }}
            >
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                }}
              >
                {selectedObject?.fontFamily ?? 'Arial'}
              </Text>
              <Icon name="down" type="antdesign" size={10} color="#10171a" />
            </TouchableOpacity>
          )}
        </Hoverable>

        <View style={[styles.fontSizeContainer]}>
          {getToolTip(
            <div
              onClick={() => ChangeFontSize('Decrement')}
              style={{
                ...styles.fontSizeButton,
                ...{
                  borderRightColor: '#cfd1d5',
                  borderRightStyle: 'solid',
                  borderRightWidth: 1,
                  borderTopLeftRadius: 5,
                  borderBottomLeftRadius: 5,
                  backgroundColor:
                    popup.id === 'Decrease Font Size' && popup.active
                      ? '#f3f2f5'
                      : 'transparent',
                },
              }}
            >
              <Text style={{ fontSize: 18, marginTop: -2 }}>-</Text>
            </div>,
            'Decrease Font Size'
          )}
          {getToolTip(
            <TextInput
              style={[
                styles.fontSizeText,
                {
                  height: 30,
                  fontSize: 16,
                  fontFamily: theme.text.primary,
                  backgroundColor:
                    popup.id === 'Font Size' && popup.active
                      ? '#f3f2f5'
                      : 'transparent',
                },
              ]}
              value={Math.ceil(fontSize)?.toString()}
              editable={true}
              onChangeText={(text) => {
                const filteredInput = text.replace(/\D/g, '');
                const results =
                  Number(filteredInput) < 99 ? Number(filteredInput) : 98;
                ChangeFontSize('Manual', results);
              }}
            />,
            'Font Size'
          )}
          {getToolTip(
            <div
              onClick={() => ChangeFontSize('Increment')}
              style={{
                ...styles.fontSizeButton,
                ...{
                  borderLeftColor: '#cfd1d5',
                  borderLeftStyle: 'solid',
                  borderLeftWidth: 1,
                  borderTopRightRadius: 5,
                  borderBottomRightRadius: 5,
                  backgroundColor:
                    popup.id === 'Increase Font Size' && popup.active
                      ? '#f3f2f5'
                      : 'transparent',
                },
              }}
            >
              <Text style={{ fontSize: 18, marginTop: -2 }}>+</Text>
            </div>,
            'Increase Font Size'
          )}
        </View>
        {getToolTip(
          <div
            style={{
              ...styles.styleButton,
              ...(colorsActive
                ? styles.activeStyleButton
                : {
                    backgroundColor:
                      popup.id === 'Text Colour' && popup.active
                        ? '#f3f2f5'
                        : 'transparent',
                  }),
              ...{ height: 25, width: 25 },
            }}
            onClick={() => {
              setTab('');
              setColorsActive(!colorsActive);
              setBackgroundsActive(false);
              setSelectedSidebar('colors');
              setFontFamilyActive(false);
              handleColorChange(color);
            }}
          >
            <Image
              source={{ uri: SHARED_SVGS.TextColor }}
              style={{ width: 24, height: 18 }}
            />
            {color?.length > 0 ? (
              <View style={[styles.colorPreview, { backgroundColor: color }]} />
            ) : (
              <div
                style={{
                  ...styles.colorContainer,
                  ...{
                    background:
                      'linear-gradient(to right, #e2361f, #fe8500, #faf800, #71fe24, #07f7fd, #0191ff, #0d3ee6)',
                  },
                }}
              />
            )}
          </div>,
          'Text Colour'
        )}

        {getToolTip(
          <div
            style={{
              ...styles.styleButton,
              ...(selectedObject?.fontStyle === 'bold'
                ? styles.activeStyleButton
                : {
                    backgroundColor:
                      popup.id === 'Bold' && popup.active
                        ? '#f3f2f5'
                        : 'transparent',
                  }),
            }}
            onClick={() => {
              changeStyle(
                selectedObject?.fontStyle === 'bold' ? 'normal' : 'bold'
              );
            }}
          >
            <Image
              source={{ uri: SHARED_SVGS.BoldText }}
              style={styles.iconImage}
            />
          </div>,
          'Bold'
        )}

        {getToolTip(
          <div
            onClick={() =>
              changeStyle(
                arrayObjectsLayer[index] &&
                  arrayObjectsLayer[index].fontStyle === 'italic'
                  ? 'normal'
                  : 'italic'
              )
            }
            style={{
              ...styles.styleButton,
              ...(arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].fontStyle === 'italic'
                ? styles.activeStyleButton
                : {
                    backgroundColor:
                      popup.id === 'Italics' && popup.active
                        ? '#f3f2f5'
                        : 'transparent',
                  }),
            }}
          >
            <Image
              source={{ uri: SHARED_SVGS.ItalicText }}
              style={styles.iconImage}
            />
          </div>,
          'Italics'
        )}

        {getToolTip(
          <div
            onClick={() =>
              setUnderline(
                arrayObjectsLayer[index] &&
                  arrayObjectsLayer[index].textDecoration === 'underline'
                  ? ''
                  : 'underline'
              )
            }
            style={{
              ...styles.styleButton,
              ...(arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].textDecoration === 'underline'
                ? styles.activeStyleButton
                : {
                    backgroundColor:
                      popup.id === 'Underline' && popup.active
                        ? '#f3f2f5'
                        : 'transparent',
                  }),
            }}
          >
            <Image
              source={{ uri: SHARED_SVGS.UnderLineText }}
              style={styles.iconImage}
            />
          </div>,
          'Underline'
        )}

        {getToolTip(
          <div
            onClick={() =>
              setUnderline(
                arrayObjectsLayer[index] &&
                  arrayObjectsLayer[index].textDecoration === 'line-through'
                  ? ''
                  : 'line-through'
              )
            }
            style={{
              ...styles.styleButton,
              ...(arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].textDecoration === 'line-through'
                ? styles.activeStyleButton
                : {
                    backgroundColor:
                      popup.id === 'Strikethrough' && popup.active
                        ? '#f3f2f5'
                        : 'transparent',
                  }),
            }}
          >
            <Image
              source={{ uri: SHARED_SVGS.StrikeThrough }}
              style={styles.iconImage}
            />
          </div>,
          'Strikethrough'
        )}

        {getToolTip(
          <div
            style={{
              ...styles.styleButton,
              ...{
                backgroundColor:
                  popup.id === 'Alignment' && popup.active
                    ? '#f3f2f5'
                    : 'transparent',
              },
            }}
            onClick={() => {
              alignText(alignment);
            }}
          >
            {alignmentIcon}
          </div>,
          'Alignment'
        )}
      </>
    ),
    [elementEnum.BACKGROUND]: (
      <>
        {renderBackgroundColorTool()}
        {renderPhotoEditTool()}
        {renderResizeTool()}
      </>
    ),

    [elementEnum.SHAPE]: <>{renderBackgroundColorTool()}</>,
    [elementEnum.NONE]: null,
  };

  const renderTools = () => {
    switch (selectedElementType) {
      case elementEnum.IMAGE:
        return tools[elementEnum.IMAGE];
      case elementEnum.TEXT:
        return tools[elementEnum.TEXT];
      case elementEnum.BACKGROUND:
        return tools[elementEnum.BACKGROUND];
      case elementEnum.SHAPE:
        return tools[elementEnum.SHAPE];
      case elementEnum.NONE:
        return tools[elementEnum.NONE];
      default:
        return null;
    }
  };

  return <View style={styles.header}>{renderTools()}</View>;
};

const styles = StyleSheet.create({
  colorInputContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 3,
    marginRight: 8,
    width: 32,
    padding: 3.4,
    height: 32,
  },
  colorContainer: {
    height: 5,
    width: 22,
    borderRadius: 5,
  },
  flexCenter: {
    display: 'flex',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    height: 47,
    zIndex: 32,
    padding: 8,
    width: '100%',
    alignItems: 'center',
  },
  fontFamilyLabel: {
    marginRight: 4,
  },
  fontFamilyPicker: {
    height: 32,
    width: 150,
    borderWidth: 1,
    borderColor: '#cfd1d5',
    borderStyle: 'solid',
    borderRadius: 5,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    justifyContent: 'space-between',
  },
  fontSizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#cfd1d5',
    borderRadius: 5,
    height: 32,
  },
  fontSizeButton: {
    height: 30,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    display: 'flex',
    cursor: 'pointer',
  },
  fontSizeText: {
    width: 36,
    textAlign: 'center',
  },
  colorIcon: {
    width: 24,
    height: 24,
  },
  colorPreview: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  styleButton: {
    marginRight: 8,
    padding: 3.4,
    cursor: 'pointer',
    height: 25,
    width: 25,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: 4,
  },
  activeStyleButton: {
    backgroundColor: '#e2e5e6',
    borderRadius: 4,
    height: 25,
    width: 25,
    marginRight: 8,
  },
  iconImage: {
    width: 24,
    height: 24,
  },
  imageStyles: {
    height: 24,
    width: 24,
    borderRadius: 4,
  },
});
