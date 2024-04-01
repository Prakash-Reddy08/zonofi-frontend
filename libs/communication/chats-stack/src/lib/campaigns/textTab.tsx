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
import { FontFamilies, fontFamiliesList, popular } from './fonts';

import Icon from 'react-native-easy-icon';
import { ThemeContext, SHARED_SVGS, colors } from '@zonofi/shared';

interface TextTabProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  selectedObject: StylesObj;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  handleStyleChange: (selectedObject: StylesObj) => void;
}

export const TextTab: React.FC<TextTabProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  setSelectedObject,
  selectedObject,
  setHistory,
  setindexHistory,
  handleStyleChange,
}) => {
  const [text, setText] = useState('');
  const [isSearchActive, setSearchActive] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [fontFamilies, setFontFamilies] = useState([]);
  const [category, setCategory] = useState('Noto Sans Display');
  const inputRef = useRef(null) as any;
  const [extendedId, setExtendedId] = useState('');
  const [activeFontFamily, setActiveFontFamily] = useState({
    font: '',
    type: '',
  });

  const changeEl = (value) => {
    setText(value);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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

  const changeFontFamily = (fontFamily) => {
    handleStyleChange({ fontFamily });
    let index;
    if (selectedObject) {
      index = arrayObjectsLayer.findIndex(
        (item) => item.id === selectedObject.id
      );
    }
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

  const getTypeOfFont = (font: string, text: string) => (
    <Hoverable>
      {({ hovered }) => (
        <View
          style={[
            styles.flexRow,
            {
              justifyContent: 'space-between',
              backgroundColor: hovered ? '#f3f2f5' : 'transparent',
              paddingHorizontal: 17,
              height: 40,
              paddingLeft: 60,
            },
          ]}
        >
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: font,
              fontSize: 16,
              width: 200,
              fontWeight: text === 'Bold' ? '600' : '400',
            }}
            onPress={() => {
              changeFontFamily(font);
              setActiveFontFamily({ font, type: text });
            }}
          >
            {text}
          </Text>
          {activeFontFamily.font === font && activeFontFamily.type === text && (
            <Icon
              type="antdesign"
              name="check"
              color={'#808285'}
              size={20}
              onPress={() => setExtendedId('')}
              style={{ marginRight: 10 }}
            />
          )}
        </View>
      )}
    </Hoverable>
  );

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
        <View style={styles.fontScrollContainer}>
          {fontFamiliesList?.map((item) => (
            <div
              style={{ ...styles.imageStyles }}
              onClick={() => {
                setSearchInput(item?.id);
              }}
            >
              <img
                src={item?.icon}
                alt={item?.id}
                style={{
                  ...styles.image,
                  ...{ overflowClipMargin: 'content-box', overflow: 'clip' },
                }}
              />
            </div>
          ))}
        </View>
        <View
          style={[styles.flexRow, { paddingHorizontal: 18, marginBottom: 6 }]}
        >
          <Image
            source={{ uri: SHARED_SVGS.Popular }}
            style={styles.iconStyles}
          />
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Popular Fonts
          </Text>
        </View>
        {popular?.map((font) => {
          return (
            <Hoverable>
              {({ hovered }) => (
                <View style={{ flexDirection: 'column' }}>
                  <View
                    style={[
                      styles.flexRow,
                      {
                        justifyContent: 'space-between',
                        backgroundColor: hovered ? '#f3f2f5' : 'transparent',
                        paddingHorizontal: 17,
                      },
                    ]}
                  >
                    <View style={[styles.flexRow, styles.fontContainer]}>
                      <Icon
                        type="material"
                        name={
                          extendedId === font
                            ? 'keyboard-arrow-down'
                            : 'keyboard-arrow-right'
                        }
                        size={20}
                        color={'#808285'}
                        onPress={() =>
                          extendedId === font
                            ? setExtendedId('')
                            : setExtendedId(font)
                        }
                        style={{ marginRight: 10 }}
                      />
                      <Text
                        style={{
                          color: theme.text.primary,
                          fontFamily: font,
                          fontSize: 16,
                          width: 200,
                        }}
                        onPress={() => {
                          changeFontFamily(font);
                          setActiveFontFamily({ font, type: '' });
                        }}
                      >
                        {font}
                      </Text>
                    </View>
                    {activeFontFamily.font === font && extendedId !== font && (
                      <Icon
                        type="antdesign"
                        name="check"
                        color={'#808285'}
                        size={20}
                        onPress={() => setExtendedId('')}
                        style={{ marginRight: 10 }}
                      />
                    )}
                  </View>
                  {extendedId === font && (
                    <View style={styles.extendedFontStyles}>
                      {getTypeOfFont(font, 'Regular')}
                      {getTypeOfFont(font, 'Bold')}
                    </View>
                  )}
                </View>
              )}
            </Hoverable>
          );
        })}
      </ScrollView>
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
  },
  textArea: {
    flex: 1,
    height: 100,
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
  scrollContainer: {
    flexDirection: 'column',
    display: 'flex',
    width: '100%',
    height: '100%',
    marginTop: 10,
  },
  fontScrollContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    marginTop: -24,
    overflowY: 'hidden',
    overflowX: 'scroll',
    scrollbarWidth: 'thin',
    scrollbarHeight: 'thin',
    paddingHorizontal: 18,
    scrollbarColor: 'transparent',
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
