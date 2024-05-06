import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Image, Text } from 'react-native-svg';
import { StylesObj } from './campaigns';
import { IndividualStickerData } from './IndividualStickerData';
import SingleImage from './singleImage';
import { Texto } from './texto';

interface CanvasAreaProps {
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
}

export const CanvasArea: React.FC<CanvasAreaProps> = ({
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setArrayObjectsLayer,
  setindexHistory,
  setHistory,
}) => {
  const setArrayObject = (items) => {
    setArrayObjectsLayer(items);
    setHistory((prevHistory) => prevHistory.concat([items]));
    setindexHistory((prevIndex) => prevIndex + 1);
  };

  const setArrayObjectEvent = (items) => {
    setArrayObjectsLayer(items);
  };

  const handleTextDblClick = (e, index) => {
    for (let i; i < arrayObjectsLayer.length; i++) {
      arrayObjectsLayer[i].textEditVisible = false;
    }
    arrayObjectsLayer[index].textEditVisible = true;
    setArrayObjectsLayer(arrayObjectsLayer);
    setSelectedObject(arrayObjectsLayer[index]);
    setHistory((prevHistory) => prevHistory.concat([arrayObjectsLayer]));
    setindexHistory((prevIndex) => prevIndex + 1);
  };

  const selectShape = (item, index = undefined) => {
    for (let i; i < arrayObjectsLayer.length; i++) {
      arrayObjectsLayer[i].textEditVisible = false;
    }
    setSelectedObject(item);
  };

  return (
    <View style={styles.container}>
      <Svg width="100%" height="100%">
        {arrayObjectsLayer &&
          arrayObjectsLayer.map((item, index) => {
            return item.type === 'StickerImage' ? (
              <IndividualStickerData
                imageProps={item}
                isSelected={selectedObject && item.id === selectedObject.id}
                onSelect={() => {
                  setSelectedObject(item);
                }}
                onChange={(newAttrs) => {
                  const items = arrayObjectsLayer.slice();
                  items[index] = newAttrs;
                  setArrayObject(items);
                }}
              />
            ) : item.type === 'uploadImage' ? (
              <SingleImage
                imageProps={item}
                isSelected={selectedObject && item.id === selectedObject.id}
                onSelect={() => {
                  setSelectedObject(item);
                }}
                onChange={(newAttrs) => {
                  const items = arrayObjectsLayer.slice();
                  items[index] = newAttrs;
                  setArrayObject(items);
                }}
              />
            ) : item.type === 'text' ? (
              null
              // <Texto

              //   index={index}
              //   onSelect={() => {
              //     selectShape(item, index + 1);
              //   }}
              //   shapeProps={item}
              //   isSelected={selectedObject && item.id === selectedObject.id}
              //   onChange={(newAttrs) => {
              //     const items = arrayObjectsLayer.slice();
              //     items[index] = newAttrs;
              //     setArrayObject(items);
              //   }}
              //   onChangeEvent={(newAttrs) => {
              //     const items = arrayObjectsLayer.slice();
              //     items[index] = newAttrs;
              //     setArrayObjectEvent(items);
              //   }}
              // />
            ) : (
              false
            );
          })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CanvasArea;
