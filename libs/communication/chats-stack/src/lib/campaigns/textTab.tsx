import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TextStyle from './textStyles';
import { StylesObj } from './campaigns';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

interface TextTabProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
}

export const TextTab: React.FC<TextTabProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
}) => {
  const [text, setText] = useState('');

  const changeEl = (e) => {
    setText(e.target.value);
  };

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
    const length = setArrayObjectsLayer.length;

    setText('');
  };
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textArea}
          placeholder="Type something"
          placeholderTextColor="grey"
          numberOfLines={10}
          multiline={true}
          value={text}
          onChangeText={changeEl}
        />
        <TouchableOpacity style={styles.addButton} onPress={addButton}>
          <Text>Add</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Default FontStyle</Text>
      <View style={styles.buttonContainer}>
        {TextStyle.map((eachButton, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              updateText(eachButton);
            }}
            style={[styles.button]}
          >

            <Text
              //  @ts-ignore 
              style={{
                fontFamily: eachButton.fontFamily,
                fontStyle: eachButton.fontStyle,
                fontSize: eachButton.fontSize,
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
    padding: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  textArea: {
    flex: 1,
    height: 100,
    borderColor: '#666',
    borderWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  addButton: {
    marginLeft: 10,
    padding: 10,
    backgroundColor: '#2196F3',
    borderRadius: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    margin: 5,
    backgroundColor: '#f0f0f0',
  },
});
