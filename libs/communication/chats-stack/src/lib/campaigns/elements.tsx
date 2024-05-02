import React, { useContext, useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TextStyle from './textStyles';
import { StylesObj } from './campaigns';
import { Hoverable } from 'react-native-web-hover';

import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

import Icon from 'react-native-easy-icon';
import { ThemeContext, SHARED_SVGS, colors } from '@zonofi/shared';

interface ElementsProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  selectedObject: StylesObj;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  handleStyleChange: (selectedObject: StylesObj) => void;
}

export const Elements: React.FC<ElementsProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  setSelectedObject,
  selectedObject,
  setHistory,
  setindexHistory,
  handleStyleChange,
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
      fontSize: 18,
      fontFamily: 'Arial',
      width: 300,
      y: 100,
      x: 100,
      height: 100,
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
        <TouchableOpacity style={styles.addButton} onPress={addButton}>
          <Text
            style={[styles.addButtonText, { ...theme.fontConfig.semiBold }]}
          >
            Add
          </Text>
        </TouchableOpacity>
      </View>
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
              updateText({ ...eachButton, id: uuidv4() });
            }}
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
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    marginHorizontal: 20,
    marginBottom: 8,
  },
  textArea: {
    flex: 1,
    height: 80,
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
    marginHorizontal: 20,
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
  },
  button: {
    width: '100%',
    height: 39,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    margin: 5,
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
});
