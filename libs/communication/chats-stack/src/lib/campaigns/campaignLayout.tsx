import React, { useRef, useEffect, useContext, useState } from 'react';
import SingleImage from './singleImage';
import { CampaignHeader } from './campaignHeader';
import { Layer, Stage, Text, Rect, Image } from 'react-konva';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { IndividualStickerData } from './IndividualStickerData';
import { Texto } from './texto';
import {
  CanvasBackground,
  StylesObj,
  StylesObject,
  elementEnum,
} from './campaigns';
import Icon from 'react-native-easy-icon';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import {
  useUploadWorkspaceDocumentsMutation,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  ThemeContext,
  colors,
  fontConfig,
  SHARED_SVGS,
  CustomPopUp,
  CustomSvg,
  CustomFooter,
} from '@zonofi/shared';
import { SelectedSize } from './resize';
import { Html } from 'react-konva-utils';
import './konva.scss';
import _ from 'lodash';

interface CampaignLayoutProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  History: StylesObj[][];
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  indexHistory: number;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  setSelectedSidebar: React.Dispatch<React.SetStateAction<string>>;
  setTab: React.Dispatch<React.SetStateAction<string>>;
  selectedStyles: StylesObject;
  handleStyleChange: (selectedObject: StylesObj) => void;
  backgroundCanvasImage: CanvasBackground;
  setBackgroundCanvasImage: React.Dispatch<
    React.SetStateAction<CanvasBackground>
  >;
  selectedCanvasLayout: any;
  entityId: string;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
  loadCanvasData: () => void;
  setSelectedElementType: React.Dispatch<React.SetStateAction<elementEnum>>;
  selectedElementType: elementEnum;
  selectedSize: SelectedSize;
  setSelectedSize: React.Dispatch<React.SetStateAction<SelectedSize>>;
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
  setSelectedSidebar,
  setTab,
  selectedStyles,
  handleStyleChange,
  backgroundCanvasImage,
  setBackgroundCanvasImage,
  selectedCanvasLayout,
  entityId,
  setShowCanvas,
  loadCanvasData,
  setSelectedElementType,
  selectedElementType,
  selectedSize,
  setSelectedSize,
}) => {
  const stageRef = useRef(null);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [rectElement, setRectElement] = useState<StylesObj>();
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isCanvasHovered, setIsCanvasHovered] = useState(false);
  const [isCanvasClicked, setIsCanvasClicked] = useState(false);

  const [popup, setPopup] = useState({
    id: '',
    active: false,
  });

  const stageWidth = Math.round(
    (selectedSize?.percentage / 100) * selectedSize?.width
  );
  const stageHeight = Math.round(
    (selectedSize?.percentage / 100) * selectedSize?.height
  );

  const scaleX = stageWidth / selectedSize?.width;
  const scaleY = stageHeight / selectedSize?.height;

  const scale = selectedSize?.percentage / 100;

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

  const removeItem = (selectedObject) => {
    console.log('updateArrayhh', selectedObject);
    if (selectedObject) {
      const updateArray = arrayObjectsLayer.filter(
        (each) => each.id !== selectedObject.id
      );

      console.log('updateArray', updateArray);

      setArrayObjectsLayer(updateArray);
      setHistory((prevHistory) => prevHistory.concat([updateArray]));
      setindexHistory((prevIndex) => prevIndex + 1);
      setSelectedObject(null);
    }
  };

  const selectShape = (item, index = undefined) => {
    for (let i; i < arrayObjectsLayer.length; i++) {
      arrayObjectsLayer[i].textEditVisible = false;
    }
    setSelectedObject(item);
  };

  const image_ = new window.Image();
  image_.src = backgroundCanvasImage?.backgroundImage;

  const handleExport = async () => {
    await setSelectedObject(null);
    const stage = stageRef.current.getStage();
    const dataURL = stage.toDataURL();

    const data = stage.toJSON();
    const stageData = JSON.parse(data);
    stageData.preview = dataURL;
    stageData.percentage = selectedSize?.percentage;
    stageData.entityId = entityId;
    stageData.attrs.width = selectedSize?.width;
    stageData.attrs.height = selectedSize?.height;
    const modifiedJson = JSON.stringify(stageData);

    const response = await upload({
      documentType: 'campaigns',
      entityId: `${entityId}`,
      mimeType: `application/json`,
      // sequenceNo: '1',
      workspaceId,
    }).unwrap();

    try {
      await axios.put(response.presignedUrl, modifiedJson, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      setShowCanvas(false);
      setTimeout(() => {
        loadCanvasData();
      }, 600);
    } catch (e) {
      console.log('error', e);
    }

    setHistory([]);
  };

  const handlePercentageChange = (event) => {
    const newPercentage = parseInt(event.target.value);
    setSelectedSize({ ...selectedSize, percentage: newPercentage });
  };

  const onDownload = async () => {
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

  const results: StylesObj[] = [];
  const extractAttributes = (data: any) => {
    if (data.className === 'Text' || data.className === 'Image') {
      const attrs = data.attrs;
      const newObj: StylesObj = {};

      Object.keys(attrs).forEach((key) => {
        newObj[key] = attrs[key];
      });
      !newObj?.background
        ? results.push(newObj)
        : setBackgroundCanvasImage({ backgroundImage: newObj?.src });
      if (data.className === 'Text') {
        newObj.type = 'text';
        newObj.zIndex = 344344;
      } else if (data.className === 'Image') {
        newObj?.sticker
          ? (newObj.type = 'StickerImage')
          : (newObj.type = 'uploadImage');
      }
    }

    if (data.className === 'Rect') {
      const newObj: StylesObj = {};
      const attrs = data.attrs;
      Object.keys(attrs).forEach((key) => {
        newObj[key] = attrs[key];
      });
      setBackgroundCanvasImage({
        backgroundImage: '',
        backgroundGradients: {
          fillLinearGradientStartPointX: newObj?.fillLinearGradientStartPointX,
          fillLinearGradientColorStops: newObj?.fillLinearGradientColorStops,
          fillLinearGradientStartPointY: newObj?.fillLinearGradientStartPointY,
          fillPriority: newObj?.fillPriority,
        },
      });
      setRectElement(newObj);
    }

    if (data.children) {
      data.children.forEach((child: any) => {
        extractAttributes(child);
      });
    }
  };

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

  const isCanvasSelected = isCanvasHovered || isCanvasClicked;

  useEffect(() => {
    if (
      !_.isUndefined(selectedCanvasLayout) &&
      !_.isEmpty(selectedCanvasLayout)
    ) {
      extractAttributes(selectedCanvasLayout);
    }
    setArrayObjectsLayer(results);
  }, []);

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

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Delete' || event.key === 'Backspace') {
        removeItem(selectedObject);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
  }, [selectedObject]);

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
          <TouchableOpacity style={{ marginLeft: 10, marginRight: 2 }}>
            <Icon
              type={'material-community'}
              name={'auto-download'}
              size={25}
              onPress={() => onDownload()}
            />
          </TouchableOpacity>

          <Button
            variant={'gradient'}
            text={'Save'}
            onPress={() => {
              handleExport();
            }}
            disabled={false}
            style={styles.buttonContainer}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          />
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
        setSelectedSidebar={setSelectedSidebar}
        setTab={setTab}
        selectedStyles={selectedStyles}
        handleStyleChange={handleStyleChange}
        backgroundCanvasImage={backgroundCanvasImage}
        setSelectedElementType={setSelectedElementType}
        selectedElementType={selectedElementType}
      />
      <View style={styles.separator} />

      {arrayObjectsLayer &&
        arrayObjectsLayer.map((item, index) => {
          const scaledX = item.x * scaleX;
          const scaledY = item.y * scaleY;
          return (
            item?.id === selectedObject?.id && (
              <div
                style={{
                  ...styles.canvasToolTipContainer,
                  ...{
                    top: scaledY + 80,
                    left: item?.x + 152 + item?.width / 2,
                  },
                }}
              >
                {getToolTip(
                  <div
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setArrayObjectsLayer([
                        ...arrayObjectsLayer,
                        { ...item, y: 90, x: 90, id: uuidv4() },
                      ]);
                    }}
                  >
                    <Icon
                      type="ionicon"
                      name="duplicate-outline"
                      color={theme.text.primary}
                      size={22}
                      style={{ marginRight: 10 }}
                    />
                  </div>,
                  'Duplicate'
                )}

                {getToolTip(
                  <div
                    style={{
                      ...styles.styleButton,
                      ...{
                        backgroundColor:
                          popup.id === 'Trash' && popup.active
                            ? '#f3f2f5'
                            : 'transparent',
                      },
                    }}
                    onClick={() => {
                      removeItem(selectedObject);
                    }}
                  >
                    <CustomSvg
                      colors={{ fill: theme.text.primary }}
                      width={23}
                      height={23}
                      svg={SHARED_SVGS.DeleteIconComponent}
                    />
                  </div>,
                  'Delete'
                )}
                {getToolTip(
                  <Icon
                    type="entypo"
                    name="dots-three-vertical"
                    color={theme.text.primary}
                    size={18}
                    style={{ marginRight: 10, marginLeft: -2 }}
                  />,
                  'More'
                )}
              </div>
            )
          );
        })}

      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        onMouseUp={() => setIsCanvasClicked(false)}
        onMouseEnter={() => {
          setIsCanvasHovered(true);
        }}
        onMouseLeave={() => setIsCanvasHovered(false)}
        style={{
          ...styles.stageContainer,
          ...{
            borderColor: isCanvasSelected ? '#cc66c9' : '#d5d5d4',
          },
        }}
        // onClick={()=> {
        //   setSelectedElementType(elementEnum.BACKGROUND);
        // }}
        onMouseDown={(e) => {
          setIsCanvasClicked(true);
          setSelectedElementType(elementEnum.BACKGROUND);
          const clickedOnEmpty = e.target === e.target.getStage();
          if (clickedOnEmpty) {
            setSelectedObject(null);
          }
        }}
      >
        <Layer scaleX={scaleX} scaleY={scaleY}>
          {!_.isEmpty(backgroundCanvasImage?.backgroundImage) ? (
            <Image
              image={image_}
              width={selectedSize?.width}
              zIndex={-1}
              height={selectedSize?.height}
              // draggable={true}
              src={backgroundCanvasImage?.backgroundImage}
              background
              onMouseDown={(e) => {
                setSelectedObject(null);
              }}
            />
          ) : (
            <Rect
              {...rectElement}
              width={selectedSize?.width}
              height={selectedSize?.height}
              zIndex={-1}
              fill={
                !_.isEmpty(backgroundCanvasImage?.backgroundColor)
                  ? backgroundCanvasImage?.backgroundColor
                  : rectElement?.fill ?? '#FFFFFF'
              }
              {...(!_.isEmpty(
                backgroundCanvasImage?.backgroundGradients
                  ?.fillLinearGradientColorStops
              )
                ? { ...backgroundCanvasImage?.backgroundGradients }
                : {})}
              // draggable
              onMouseDown={(e) => {
                setSelectedElementType(elementEnum.BACKGROUND);
                setSelectedObject(null);
              }}
            />
          )}

          {arrayObjectsLayer &&
            arrayObjectsLayer.map((item, index) => {
              return item.type === 'StickerImage' ||
                item.type === 'ShapeImage' ? (
                <IndividualStickerData
                  imageProps={item}
                  isSelected={selectedObject && item.id === selectedObject.id}
                  onSelect={() => {
                    setSelectedObject(item);
                    item.type === 'ShapeImage'
                      ? setSelectedElementType(elementEnum.SHAPE)
                      : setSelectedElementType(elementEnum.IMAGE);
                  }}
                  onChange={(newAttrs) => {
                    const items = arrayObjectsLayer.slice();
                    items[index] = newAttrs;
                    setArrayObject(items);
                  }}
                />
              ) : item.type === 'uploadImage' ? (
                <SingleImage
                  imageProps={{
                    ...item,
                    image: item?.src || item?.image,
                  }}
                  isSelected={selectedObject && item.id === selectedObject.id}
                  onSelect={() => {
                    setSelectedObject(item);
                    setSelectedElementType(elementEnum.IMAGE);
                  }}
                  onChange={(newAttrs) => {
                    const items = arrayObjectsLayer.slice();
                    items[index] = newAttrs;
                    setArrayObject(items);
                  }}
                />
              ) : item?.type === 'text' ? (
                <Texto
                  onSelect={() => {
                    selectShape(item, index + 1);
                    setSelectedElementType(elementEnum.TEXT);
                  }}
                  shapeProps={item}
                  isSelected={selectedObject && item.id === selectedObject.id}
                  handleTextDblClick={(e) => handleTextDblClick(e, index)}
                  index={index}
                  onChange={(newAttrs) => {
                    const items = arrayObjectsLayer.slice();
                    items[index] = newAttrs;
                    setArrayObject(items);
                    setSelectedElementType(elementEnum.TEXT);
                  }}
                  onChangeEvent={(newAttrs) => {
                    const items = arrayObjectsLayer.slice();
                    items[index] = newAttrs;
                    setArrayObjectEvent(items);
                  }}
                />
              ) : null;
            })}
        </Layer>
      </Stage>

      <div
        style={{
          zIndex: 999999,
          top: '95%',
          position: 'absolute',
          bottom: 0,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '98%',
            height: 35,
            backgroundColor: theme.feed.background,
            justifyContent: 'space-between',
            paddingLeft: 10,
            paddingRight: 10,
            boxShadow:
              '0px 1px 2px rgba(0, 0, 0, 0.1), 0px -1px 2px rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderStyle: 'solid',
            borderColor: '#d5d5d4',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div />
          <div style={{ marginRight: 10 }}>
            <label
              style={{
                ...styles.rangerLabel,
                ...{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  marginRight: 12,
                },
              }}
            >
              <input
                type="range"
                min="0"
                max="250"
                value={selectedSize?.percentage}
                onChange={(e) => {
                  handlePercentageChange(e);
                }}
                className="range-input"
              />
              <span>{selectedSize?.percentage}%</span>
            </label>
          </div>
        </div>
      </div>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#ebedf1',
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
    width: '100%',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  downloadButton: {
    backgroundColor: '#e1e1e1',
    borderRadius: 20,
    height: 34,
    width: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginRight: 8,
  },
  downloadButtonText: {
    color: '#000',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
  },
  stageContainer: {
    position: 'absolute',
    top: 108,
    marginTop: 30,
    alignSelf: 'center',
    borderColor: '#d5d5d4',
    borderStyle: 'solid',
    bordereWidth: 3,
  },
  selectedText: {
    color: 'red',
  },
  rangerLabel: {
    display: 'flex',
    alignItems: 'center',
    fontSize: 14,
  },
  buttonContainer: {
    marginLeft: 10,
    marginRight: 8,
    maxHeight: 40,
    height: 34,
    borderRadius: 20,
    width: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
    marginTop: -4,
  },
  backgroundContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-evenly',
  },
  canvasToolTipContainer: {
    backgroundColor: colors.white.color,
    width: 215,
    height: 40,
    position: 'absolute',
    zIndex: 923932424242334,
    elevation: 3, // Android elevation
    boxShadow:
      '0px 1px 2px rgba(0, 0, 0, 0.1), 0px -1px 2px rgba(0, 0, 0, 0.1)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#d5d5d4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderRadius: 4,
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
});
