import React, { useRef, useEffect, useContext, useState } from 'react';
import SingleImage from './singleImage';
import { CampaignHeader } from './campaignHeader';
import { Layer, Stage, Text, Rect } from 'react-konva';
import { IndividualStickerData } from './IndividualStickerData';
import { Texto } from './texto';
import { StylesObj, StylesObject } from './campaigns';
import Icon from 'react-native-easy-icon';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import './styles.css';
import { TextInput } from 'react-native-paper';
import ContentEditable from 'react-contenteditable';

import { CanvasArea } from './canvasArea';

interface CampaignLayoutProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  History: StylesObj[][];
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  indexHistory: number;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  setColorsSidebar: React.Dispatch<React.SetStateAction<boolean>>;
  setTab: React.Dispatch<React.SetStateAction<string>>;
  canvasAreaLayout: JSX.Element;
  selectedStyles: StylesObject
  handleStyleChange: (selectedObject: StylesObj) => void
}

export const CampaignLayout: React.FC<CampaignLayoutProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  History,
  setHistory,
  indexHistory,
  setindexHistory,
  setColorsSidebar,
  setTab,
  canvasAreaLayout,
  selectedStyles,
  handleStyleChange
}) => {
  const stageRef = useRef() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // useEffect(()=>{
  //      setHistory((prev)=>[...prev])
  // },[arrayObjectsLayer,setArrayObjectsLayer])

  const setArrayObject = (items) => {
    setArrayObjectsLayer(items);
    setHistory((prevHistory) => prevHistory.concat([items]));
    setindexHistory((prevIndex) => prevIndex + 1);
  };

  const setArrayObjectEvent = (items) => {
    setArrayObjectsLayer(items);
  };

  const handleUndo = () => {
    if (indexHistory > 0) {
      setindexHistory((prevIndex) => prevIndex - 1);
      setArrayObjectsLayer(History[indexHistory - 1]);
    }
  };

  const handleRedo = () => {
    if (indexHistory < History.length - 1) {
      setindexHistory((prevIndex) => prevIndex + 1);
      setArrayObjectsLayer(History[indexHistory + 1]);
    }
  };

  const selectShape = (item, index = undefined) => {
    for (let i; i < arrayObjectsLayer.length; i++) {
      arrayObjectsLayer[i].textEditVisible = false;
    }
    setSelectedObject(item);
  };

  const handleExport = async () => {
    await setSelectedObject(null);
    const stage = stageRef.current.getStage();

    const dataURL = stage.toDataURL();
    const link = document.createElement('a');
    link.download = 'canvas_image.png';
    link.href = dataURL;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={{
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            color: theme.text.primary,
            fontSize: 16,
          }}
        >
          Post for customers missing orders cycle
        </Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={handleUndo}>
            <Icon
              type="material-community"
              name="arrow-u-left-top"
              color="#1D1D22"
              size={20}
              style={{ marginRight: 10 }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleRedo}>
            <Icon
              type="material-community"
              name="arrow-u-right-top"
              color="#1D1D22"
              size={20}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={handleExport}
          >
            <Text style={styles.downloadButtonText}>Download</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.separator} />
      <CampaignHeader
        setArrayObjectsLayer={setArrayObjectsLayer}
        setSelectedObject={setSelectedObject}
        setHistory={setHistory}
        setindexHistory={setindexHistory}
        arrayObjectsLayer={arrayObjectsLayer}
        selectedObject={selectedObject}
        setColorsSidebar={setColorsSidebar}
        setTab={setTab}
        selectedStyles={selectedStyles}
        handleStyleChange={handleStyleChange}
      />
      <View style={styles.separator} />
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={[
          styles.stageContainer,
          {
            width: '100%',
            height: '100%',
          },
        ]}
      >
  

        {canvasAreaLayout}

        {/* <Stage
          ref={stageRef}
          width={(window.innerWidth * 100) / 100}
          height={(window.innerHeight * 100) / 100}
        >
          <Layer>
        <Rect
              width={window.innerWidth}
              height={window.innerHeight}
              fill="white"
              class=""
              onMouseDown={(e) => {
                //deselect when clicking an empty area
                const clickedOnEmpty = e.target === e.target.getStage();
                if (clickedOnEmpty) {
                  setSelectedObject(null);
                }
              }}
            /> */}

        {/* {arrayObjectsLayer &&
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
                  <Texto
                    index={index}
                    onSelect={() => {
                      selectShape(item, index + 1);
                    }}
                    shapeProps={item}
                    isSelected={selectedObject && item.id === selectedObject.id}
                    onChange={(newAttrs) => {
                      const items = arrayObjectsLayer.slice();
                      items[index] = newAttrs;
                      setArrayObject(items);
                    }}
                    onChangeEvent={(newAttrs) => {
                      const items = arrayObjectsLayer.slice();
                      items[index] = newAttrs;
                      setArrayObjectEvent(items);
                    }}
                  />
                ) : (
                  false
                );
              })} */}
        {/* </Layer>
        </Stage> */}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    elevation: 5,
    height: 53,
    maxHeight: 53,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    width: '97%',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  downloadButton: {
    backgroundColor: '#e1e1e1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginLeft: 10,
  },
  downloadButtonText: {
    color: '#000',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
  },
  stageContainer: {
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    padding: 30,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'scroll',
  },
  textInputArea: {
    width: '100%',
    alignSelf: 'center',
    height: 595,
    zIndex: -22,
    backgroundColor: '#fff',
    color: '#000',
    border: 'none',
    fontSize: 22,
    lineHeight: 1.5,
  },
  selectedText: {
    color: 'red',
  },
});
