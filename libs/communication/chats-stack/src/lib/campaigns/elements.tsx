import React, { useContext, useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TextStyle from './textStyles';
import { StylesObj } from './campaigns';
import { Hoverable } from 'react-native-web-hover';

import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import Icon from 'react-native-easy-icon';
import {
  ThemeContext,
  SHARED_SVGS,
  colors,
  Button,
  fontConfig,
} from '@zonofi/shared';
import { SelectedSize } from './resize';

interface ElementsProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  selectedSize: SelectedSize;
}

export const Elements: React.FC<ElementsProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
  selectedSize,
}) => {
  const [text, setText] = useState('');

  const changeEl = (value) => {
    setText(value);
  };

  const theme = useContext(ThemeContext).theme;

  const updateText = (eachButton) => {
    setArrayObjectsLayer((prevArray) => [...prevArray, eachButton]);
    setSelectedObject(eachButton);
  };

  const canvasWidth = selectedSize?.width;
  const canvasHeight = selectedSize?.height;

  const calculateFontSize = (size: number) => {
    return Math.min(canvasWidth, canvasHeight) * size;
  };

  const calculateWidth = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.38;
  };

  const calculateHeight = (size) => {
    return Math.min(canvasWidth, canvasHeight) * size;
  };

  const calculateX = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.1;
  };

  const calculateY = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.1;
  };

  const addButton = () => {
    const uniqueId = Math.random().toString(36).substr(2, 9);

    const newText = {
      textEditVisible: false,
      fill: 'black',
      textX: 0,
      textY: 0,
      textYTextArea: 0,
      textXTextArea: 0,
      textValue: text,
      fontSize: calculateFontSize(0.043),
      fontFamily: 'Arial',
      width: calculateWidth(),
      y: calculateX(),
      x: calculateY(),
      height: calculateHeight(0.24),
      fontStyle: 'normal',
      align: 'left',
      id: uniqueId,
      type: 'text',
    };
    setArrayObjectsLayer((prevArray) => [...prevArray, newText]);
    setSelectedObject(newText);

    setText('');
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.title,
          {
            ...theme.fontConfig.semiBold,
          },
        ]}
      >
        Default FontStyle
      </Text>
      <View style={styles.buttonContainer}>
        {TextStyle.map((eachButton, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              updateText({
                ...eachButton,
                x: calculateX(),
                y: calculateY(),
                height: calculateHeight(0.05),
                width: calculateWidth(),
                fontSize: calculateFontSize(
                  eachButton.textValue === 'Create Body Text'
                    ? 0.043
                    : eachButton.textValue === 'Create Sub Text'
                    ? 0.04
                    : 0.05
                ),
                id: uuidv4(),
              });
            }}
            //Add Body
            //Add Sub Text
            style={[styles.button]}
          >
            <Text
              //  @ts-ignore
              style={{
                fontFamily: eachButton.fontFamily,
                fontStyle: eachButton.fontStyle,
                fontSize: eachButton.fontSize - 4,
              }}
            >
              {eachButton.textValue}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.textArea,
            { borderColor: theme.enableEdit ? theme.text.primary : '#bfc4c8' },
          ]}
          placeholder="Type something"
          placeholderTextColor="grey"
          numberOfLines={5}
          multiline={true}
          value={text}
          onChangeText={changeEl}
        />

        <div>
          <Button
            variant={'gradient'}
            text={'Add'}
            onPress={addButton}
            disabled={false}
            style={styles.buttonContainer2}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          />
        </div>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
  },
  inputContainer: {
    flexDirection: 'column',
    marginHorizontal: 10,
    marginVertical: 8,
    marginBottom: 12,
  },
  textArea: {
    flex: 1,
    maxHeight: 75,
    borderColor: '#666',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
  },
  addButton: {
    marginLeft: 10,
  },
  title: {
    fontSize: 18,
    marginVertical: 8
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 10,
  },
  button: {
    width: '100%',
    height: 39,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    marginVertical: 5,
    backgroundColor: '#f0f0f0',
  },
  textInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    width: '90.5%',
    height: 40,
    paddingHorizontal: 14,
  },

  imageStyles: {
    height: 40,
    width: 114,
    marginRight: 10,
    borderRadius: 5,
    borderColor: '#BFC0C2',
    borderWidth: 1,
    display: 'flex',
    borderStyle: 'solid',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    paddingLeft: 10,
    paddingRight: 10,
  },
  image: {
    height: 24,
    width: 80,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyles: {
    height: 24,
    width: 24,
    marginRight: 10,
  },
  fontContainer: {
    height: 40,
  },
  extendedFontStyles: {
    flexDirection: 'column',
    height: 80,
  },
  addButtonText: {
    color: '#067bec',
    fontSize: 16,
  },
  buttonContainer2: {
    borderRadius: 4,
    height: 32,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    textAlign: 'center',
  },
});
