import React, { useContext, useState } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

import { StylesObj } from './campaigns';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-easy-icon';

const fontFamilies = [
  'Arial',
  'Verdana',
  'Helvetica',
  'Times New Roman',
  'Courier New',
  'Georgia',
  'Palatino',
  'Garamond',
  'Bookman',
  'Comic Sans MS',
  'Trebuchet MS',
  'Arial Black',
  'Impact',
];
interface CampaignHeaderProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
}

const alignments = ['left', 'right', 'center'];

export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setHistory,
  setindexHistory,
}) => {
  const [color, setColor] = useState('');
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontSize, setFotSize] = useState(selectedObject?.fontSize ?? 18);
  const [alignment, setAlignment] = useState('left');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  let index;
  if (selectedObject) {
    index = arrayObjectsLayer.findIndex(
      (item) => item.id === selectedObject.id
    );
  }

  const removeItem = () => {
    if (selectedObject) {
      const updateArray = arrayObjectsLayer.filter(
        (each) => each.id !== selectedObject.id
      );

      setArrayObjectsLayer(updateArray);
      setHistory((prevHistory) => prevHistory.concat([updateArray]));
      setindexHistory((prevIndex) => prevIndex + 1);
      setSelectedObject(null);
    }
  };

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

  const ChangeFontSize = (fontText: string, fontSize?: number) => {
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      const prev = updateObject.fontSize;
      if (prev > 6 && fontText === 'Decrement') {
        updateObject.fontSize = prev - 2;
        setFotSize(prev - 2);
      } else if (prev < 99 && fontText === 'Increment') {
        updateObject.fontSize = prev + 2;
        setFotSize(prev + 2);
      } else if (prev < 99 && fontText === 'Manual') {
        updateObject.fontSize = fontSize;
        setFotSize(fontSize ?? 3);
      }

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const changeFontFamily = (event) => {
    setFontFamily(event.target.value);
    if (arrayObjectsLayer[index]) {
      const updateObject = { ...arrayObjectsLayer[index] };
      updateObject.fontFamily = fontFamily;

      setSelectedObject(updateObject);
      arrayObjectsLayer[index] = updateObject;
      setArrayObjectsLayer(arrayObjectsLayer);
      setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
      setindexHistory((prevIndex) => prevIndex + 1);
    }
  };

  const handleColorChange = (event) => {
    setColor(event.target.value);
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
  console.log('alignment', alignment)
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.fontFamilyPicker} onPress={() => {}}>
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 16,
          }}
        >
          {fontFamily}
        </Text>
        <Icon name="down" type="antdesign" size={16} color="#d2d5d8" />
      </TouchableOpacity>
      {/* (itemValue) => changeFontFamily(itemValue) */}

      <View style={styles.fontSizeContainer}>
        <TouchableOpacity
          onPress={() => ChangeFontSize('Decrement')}
          style={[
            styles.fontSizeButton,
            { borderRightColor: '#d2d5d8', borderRightWidth: 1 },
          ]}
        >
          <Text style={{ fontSize: 18 }}>-</Text>
        </TouchableOpacity>
        <TextInput
          style={[
            styles.fontSizeText,
            { fontSize: 16, fontFamily: theme.text.primary },
          ]}
          value={fontSize?.toString()}
          editable={true}
          onChangeText={(text) => {
            const filteredInput = text.replace(/\D/g, '');
            const results =
              Number(filteredInput) < 99 ? Number(filteredInput) : 98;
            ChangeFontSize('Manual', results);
          }}
        />
        <TouchableOpacity
          onPress={() => ChangeFontSize('Increment')}
          style={[
            styles.fontSizeButton,
            { borderLeftColor: '#d2d5d8', borderLeftWidth: 1 },
          ]}
        >
          <Text style={{ fontSize: 18 }}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.colorInputContainer}
        onPress={() => handleColorChange(color)}
      >
        <Image
          source={{ uri: SHARED_SVGS.TextColor }}
          style={{ width: 24, height: 18 }}
        />
        {color?.length > 0 ? (
          <View style={[styles.colorPreview, { backgroundColor: color }]} />
        ) : (
          <Image
            source={{
              uri: 'https://static.canva.com/web/images/75f2be76da4524599a99a9f6c164e71d.png',
            }}
            style={styles.colorContainer}
          />
        )}
      </TouchableOpacity>

      {/* <input
            type="color"
            className="w-5 h-5 mr-3"
            value={color}
            onChange={handleColorChange}
          /> */}

      <TouchableOpacity
        style={[
          styles.styleButton,
          selectedObject?.fontStyle === 'bold' && styles.activeStyleButton,
        ]}
        onPress={() =>
          changeStyle(selectedObject?.fontStyle === 'bold' ? 'normal' : 'bold')
        }
      >
        <Image
          source={{ uri: SHARED_SVGS.BoldText }}
          style={styles.iconImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          changeStyle(
            arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].fontStyle === 'italic'
              ? 'normal'
              : 'italic'
          )
        }
        style={[
          styles.styleButton,
          arrayObjectsLayer[index] &&
          arrayObjectsLayer[index].fontStyle === 'italic'
            ? styles.activeStyleButton
            : {},
        ]}
      >
        <Image
          source={{ uri: SHARED_SVGS.ItalicText }}
          style={styles.iconImage}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() =>
          setUnderline(
            arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].textDecoration === 'underline'
              ? ''
              : 'underline'
          )
        }
        style={[
          arrayObjectsLayer[index] &&
          arrayObjectsLayer[index].textDecoration === 'underline'
            ? styles.activeStyleButton
            : {},
          styles.styleButton,
        ]}
      >
        <Image
          source={{ uri: SHARED_SVGS.UnderLineText }}
          style={styles.iconImage}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() =>
          setUnderline(
            arrayObjectsLayer[index] &&
              arrayObjectsLayer[index].textDecoration === 'line-through'
              ? ''
              : 'line-through'
          )
        }
        style={[
          styles.styleButton,
          arrayObjectsLayer[index] &&
          arrayObjectsLayer[index].textDecoration === 'line-through'
            ? styles.activeStyleButton
            : {},
        ]}
      >
        <Image
          source={{ uri: SHARED_SVGS.StrikeThrough }}
          style={styles.iconImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.alignmentButton}
        onPress={() => {
          alignText(alignment);
        }}
      >
        {alignmentIcon}
      </TouchableOpacity>
      {/* <TouchableOpacity>
            <FontAwesomeIcon icon={faTrash} onClick={removeItem} />
          </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  colorInputContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 55,
    marginTop: 3,
  },
  colorContainer: {
    height: 5,
    width: 22,
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    height: 47,
    zIndex: 32,
    padding: 8,
    alignItems: 'center',
  },
  fontFamilyLabel: {
    marginRight: 4,
  },
  fontFamilyPicker: {
    height: 30,
    width: 150,
    borderWidth: 1,
    borderColor: '#d2d5d8',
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
    borderColor: '#d2d5d8',
    borderRadius: 5,
    height: 30,
  },
  fontSizeButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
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
    width: 32,
    padding: 3.4,
    height: 32,
  },
  activeStyleButton: {
    backgroundColor: '#e2e5e6',
    borderRadius: 4,
    height: 32,
    width: 32,
    marginRight: 8,
  },
  alignmentButton: {},
  iconImage: {
    width: 24,
    height: 24,
  },
});
