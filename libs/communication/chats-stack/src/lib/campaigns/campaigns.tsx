import { SideBar } from './sidebar';
import { CampaignLayout } from './campaignLayout';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { ThemeContext, colors } from '@zonofi/shared';
import Colours from './colours';
import ContentEditable from 'react-contenteditable';
import { Backgrounds } from './backgrounds';
import { TextTab } from './textTab';
import _ from 'lodash';
import { Templates } from './templates';
import { BackgroundImage } from './backgroundImage';
import Images from './images';
import { Elements } from './elements';
import { Shapes } from './shapes';
import { Resize, SelectedSize } from './resize';
import {
  SignedUrlResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import axios from 'axios';
export enum elementEnum {
  IMAGE = 'IMAGE',
  SHAPE = 'SHAPE',
  TEXT = 'TEXT',
  BACKGROUND = 'BACKGROUND',
  NONE = 'NONE',
}

export interface StylesObj {
  textEditVisible?: boolean;
  fill?: string;
  textX?: number;
  textY?: number;
  textYTextArea?: number;
  textXTextArea?: number;
  textValue?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  width?: number;
  y?: number;
  x?: number;
  height?: number;
  fontStyle?: string;
  align?: string;
  id?: string;
  type?: string;
  image?: any;
  src?: string;
  textDecoration?: string;
  textAlign?: string;
  backgroundColor?: string;
  background?: boolean;
  zIndex?: number;
  fillLinearGradientColorStops?: any[];
  fillLinearGradientStartPointX?: number;
  fillLinearGradientStartPointY?: number;
  fillPriority?: string;
  sticker?: boolean;
}

export const sidebarNav = [
  { id: 'IMAGES', text: 'Images' },
  { id: 'TEXT', text: 'Text' },
  { id: 'SHAPES', text: 'Shapes' },
];

export interface StylesObject {
  textAlign?: string;
  fontStyle?: string;
  textDecoration?: string;
  fontWeight?: string;
  fontFamily?: string;
  fontSize?: string;
  color?: string;
}

interface linearGradientColorProps {
  fillLinearGradientStartPoint?: {
    x: number;
    y: number;
  };
  fillLinearGradientEndPoint?: {
    x: number;
    y: number;
  };
  fillLinearGradientColorStops: (string | number)[];
  fillPriority: string;
  fillLinearGradientStartPointX?: number;
  fillLinearGradientStartPointY?: number;
}

export interface CanvasBackground {
  backgroundImage?: string;
  backgroundColor?: string;
  backgroundGradientString?: string;
  backgroundGradients?: linearGradientColorProps;
  styles?: StyleProp<ViewStyle>;
}

export const Campaigns: React.FC = () => {
  const [arrayObjectsLayer, setArrayObjectsLayer] = useState<StylesObj[]>([]);
  const [selectedObject, setSelectedObject] = useState<StylesObj>();
  const [indexHistory, setindexHistory] = useState(-1);
  const [History, setHistory] = useState<StylesObj[][]>([]);
  const [getData, dataResponse] = useLazyGetSignedUrlListQuery();
  const [canvasData, setCanvasData] = useState<any[]>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCanvasLayout, setSelectedCanvasLayout] = useState({});
  const [entityId, setEntityId] = useState('');
  const [selectedSidebar, setSelectedSidebar] = useState('');
  const [Tab, setTab] = useState(sidebarNav[1].id);
  const [selectedSize, setSelectedSize] = useState<SelectedSize>({
    width: 570,
    height: 570,
    percentage: 100,
  });
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [html, setHtml] = useState('');
  const [selectedRange, setSelectedRange] = useState(null);
  const editableRef = useRef(null);
  const [updatedHtml, setUpdatedHtml] = useState([]);
  const [showCanvas, setShowCanvas] = useState(false);
  const [selectedElementType, setSelectedElementType] = useState<elementEnum>(
    elementEnum.NONE
  );
  const [backgroundCanvasImage, setBackgroundCanvasImage] =
    useState<CanvasBackground>({
      backgroundImage: '',
      backgroundColor: '',
      backgroundGradients: {
        fillLinearGradientStartPoint: {
          x: 0,
          y: 0,
        },
        fillLinearGradientEndPoint: { x: window.innerWidth, y: 0 },
        fillLinearGradientColorStops: [],
        fillPriority: '',
      },
      styles: {},
    });

  const [selectedStyles, setSelectedStyles] = useState<StylesObject>({
    textAlign: 'flex-start',
    fontStyle: 'normal',
    textDecoration: '',
    fontWeight: '500',
    fontFamily: 'Arial',
    fontSize: '22px',
    color: theme.text.primary,
  });

  const getHtmlFromRange = (range) => {
    const container = document.createElement('div');
    container.appendChild(range.cloneContents());
    return container.innerHTML;
  };

  const restoreSelection = () => {
    const textNode = document.createTextNode('');
    const range = document.createRange();
    range.selectNodeContents(textNode);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection?.addRange(range);
  };

  const loadCanvasData = () => {
    getData({
      id: 'campaigns',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
    });
  };

  useEffect(() => {
    loadCanvasData();
  }, []);

  useEffect(() => {
    if (!_.isEmpty(selectedCanvasLayout)) {
      setSelectedSize({
        height: { ...(selectedCanvasLayout as any) }?.attrs?.height,
        width: { ...(selectedCanvasLayout as any) }?.attrs?.width,
        percentage: { ...(selectedCanvasLayout as any) }?.percentage,
      });
    }
  }, [selectedCanvasLayout]);

  const fetchData = async (url) => {
    const response = await axios.get(url);
    return response?.data;
  };

  const getCanvasData = async () => {
    const canvasData_ = await dataResponse?.data?.map(async (each) => {
      const data = await fetchData(each?.file);
      return data;
    });
    const resolvedCanvasData = await Promise.all(canvasData_);
    setCanvasData(resolvedCanvasData);
  };

  useEffect(() => {
    if (dataResponse?.isSuccess && dataResponse?.data?.length > 0) {
      getCanvasData();
    }
  }, [dataResponse?.data]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      document.execCommand(
        'insertHTML',
        false,
        '<div style="font-size: 16px; color: #000000; font-family:Arial; line-height:0.7;"><br></div>'
      );
    }
  };

  const handleElementClick = (event) => {
    const styles = event.target.style;
    const fontSize = styles.fontSize;
    const fontStyle = styles.fontStyle;
    const fontFamily = styles.fontFamily;
    const color = styles.color;
    const textDecoration = styles.textDecoration;
    const textAlign = styles.textAlign;

    setSelectedStyles({
      fontSize,
      fontStyle,
      fontFamily,
      color,
      textDecoration,
      textAlign,
    });
  };

  const divideParts = (parts, subParts) => {
    const subPartsMap = subParts.reduce((map, subPart) => {
      map[subPart.textContent] = subPart;
      return map;
    }, {});

    const result = [];
    let currentSegment = [];

    for (const part of parts) {
      let remainingPart = part;

      while (remainingPart.length > 0) {
        let matchedSubPart = null;

        for (const key in subPartsMap) {
          if (
            remainingPart.startsWith(key) &&
            (!matchedSubPart || key.length > matchedSubPart.textContent.length)
          ) {
            matchedSubPart = subPartsMap[key];
          }
        }

        if (matchedSubPart) {
          const splitIndex =
            remainingPart.indexOf(matchedSubPart.textContent) +
            matchedSubPart.textContent.length;
          currentSegment.push({
            ...matchedSubPart,
            textContent: remainingPart.substring(0, splitIndex),
          });
          remainingPart = remainingPart.substring(splitIndex);
        } else {
          currentSegment.push({ textContent: remainingPart });
          remainingPart = '';
        }

        if (remainingPart.length === 0) {
          result.push([...currentSegment]);
          currentSegment = [];
        }
      }
    }

    return result;
  };

  const findCommonSubstring = (stringA, stringB) => {
    const shorterString = stringA.length <= stringB.length ? stringA : stringB;
    const longerString = stringA.length > stringB.length ? stringA : stringB;

    let commonSubstring = '';
    for (let i = 0; i < shorterString.length; i++) {
      for (let j = i + 1; j <= shorterString.length; j++) {
        const currentSubstring = shorterString.substring(i, j);
        if (
          longerString.includes(currentSubstring) &&
          currentSubstring.length > commonSubstring.length
        ) {
          commonSubstring = currentSubstring;
        }
      }
    }

    return commonSubstring;
  };

  function fixIncompleteHtml(htmlString) {
    const div = document.createElement('div');
    div.innerHTML = htmlString;
    return div.innerHTML;
  }

  const extractTextInfo = (element, isSelected) => {
    let textInfoList = [];

    element.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const styles = child.parentElement.style;
        textInfoList.push({
          textContent: child.textContent.trim(),
          styles: {
            ...(!_.isEmpty(styles.fontSize) && {
              'font-size': styles.fontSize,
            }),
            ...(!_.isEmpty(styles.fontStyle) && {
              'font-style': styles.fontStyle,
            }),
            ...(!_.isEmpty(styles.color) && {
              color: styles.color,
            }),
            ...(!_.isEmpty(styles.fontFamily) && {
              'font-family': styles.fontFamily,
            }),
            ...(!_.isEmpty(styles.textDecoration) && {
              'text-decoration': styles.textDecoration,
            }),
            ...(!_.isEmpty(styles.textAlign) && {
              'text-align': styles.textAlign,
            }),
          },
          isSelected,
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        textInfoList = textInfoList.concat(extractTextInfo(child, isSelected));
      }
    });

    return textInfoList;
  };

  const getContentWithLineBreaks = (element) => {
    let content = '';
    element.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        content += node.textContent;
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const computedStyle = window.getComputedStyle(node);
        const display = computedStyle.getPropertyValue('display');
        if (display === 'block') {
          content += '\\';
        }
        content += getContentWithLineBreaks(node);
      }
    });
    return content;
  };

  const handleSelectionChange = (event) => {
    const selectedHtml_ = event.target.innerHTML;
    const fullHtml = event.currentTarget.innerHTML;
    const selection = window.getSelection();

    const selectedRange = selection.getRangeAt(0);

    const string_ = getHtmlFromRange(selectedRange);

    const selectedHtml = findCommonSubstring(string_, fullHtml);

    const firstPart = fixIncompleteHtml(fullHtml.split(selectedHtml)[0]);
    const lastPart = fixIncompleteHtml(fullHtml.split(selectedHtml)[1]);

    const textContent = getContentWithLineBreaks(event.target);

    const textContentList = textContent
      ?.split('\n')
      .flatMap((part) => part.split('\\'));

    const firstElement = document.createElement('div');
    firstElement.innerHTML = fixIncompleteHtml(firstPart);
    const firstTextList = extractTextInfo(firstElement, false);

    const lastElement = document.createElement('div');
    lastElement.innerHTML = fixIncompleteHtml(lastPart);
    const lastTextList = extractTextInfo(lastElement, false);

    const selectedElement = document.createElement('div');
    selectedElement.innerHTML = string_;

    const selectedElementList = extractTextInfo(selectedElement, true);

    if (
      !fullHtml.split(selectedHtml)[0]?.endsWith('>') &&
      selectedElementList?.length > 0
    ) {
      const firstSelectedStyles =
        firstTextList[firstTextList?.length - 1]?.styles;
      selectedElementList[0].styles = firstSelectedStyles;
    }

    if (!lastPart?.startsWith('<')) {
      const lastSelectedLine =
        selectedElementList[selectedElementList?.length - 1];
      const index_ = lastPart?.indexOf('<');
      const index = index_ === -1 ? lastPart?.length : index_;
      const content = lastPart?.slice(0, index);
      if (content?.length > 0) {
        lastTextList[0].styles = lastSelectedLine?.styles;
      }
    }

    const allElementsList = [
      ...firstTextList,
      ...selectedElementList,
      ...lastTextList,
    ];

    const allHtmlParts = divideParts(textContentList, allElementsList);

    setUpdatedHtml(allHtmlParts);
  };

  const getStyleString = (styleObj) => {
    return Object.keys(styleObj)
      .map((key) => `${key}: ${styleObj[key] ?? ''}`)
      .join('; ');
  };

  const handleStyleChange = (selectedObject: StylesObj) => {
    const styles = {
      ...(selectedObject?.fill && { color: selectedObject.fill }),
      ...(selectedObject?.fontSize && {
        'font-size': `${selectedObject.fontSize}px`,
      }),
      ...(selectedObject?.fontFamily && {
        'font-family': selectedObject.fontFamily,
      }),
      ...(selectedObject?.fontWeight && {
        'font-weight': selectedObject.fontWeight,
      }),
      ...(selectedObject?.textDecoration && {
        'text-decoration': selectedObject.textDecoration,
      }),
      ...(selectedObject?.fontStyle && {
        'font-style': selectedObject.fontStyle,
      }),
      ...(selectedObject?.textAlign && {
        'text-align': selectedObject.textAlign,
      }),
    };

    if (!_.isEmpty(updatedHtml)) {
      const htmlManipulation = updatedHtml
        ?.map((line, index) => {
          const replacedLine = line
            ?.map(
              (y) =>
                `<span style="${getStyleString({
                  ...y?.styles,
                  ...(y?.isSelected ? styles : {}),
                })}">${y.textContent}</span>`
            )
            ?.join('');
          if (index !== updatedHtml?.length - 1) {
            return `${replacedLine}<div></div>`;
          } else {
            return replacedLine;
          }
        })
        ?.join('');

      if (!_.isEmpty(htmlManipulation)) {
        setHtml(htmlManipulation);
      }
    }
  };

  const canvasAreaLayout = (textInput) => {
    // setHtml(textInput);
    return (
      <ContentEditable
        ref={editableRef}
        id="canva"
        html={html}
        tagName="div"
        style={{
          ...styles.textInputArea,
          ...{
            color: theme.text.primary,
          },
        }}
        onSelect={handleSelectionChange}
        onChange={(e) => setHtml(e.target.value)}
        onClick={handleElementClick}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          restoreSelection();
        }}
      />
    );
  };

  const getStyles = (): Record<string, React.CSSProperties> => ({
    container: {
      display: 'flex',
      flex: 1,
      border: '1px solid #BFC0C2',
      borderRadius: 4,
      margin: 8,
      background: colors.white.color,
      overflow: 'hidden',
    },
    content: {
      flex: 1,
      borderLeft: '1px solid #BFC0C2',
      display: 'flex',
    },
  });

  const newStyles = getStyles();

  return showCanvas ? (
    <div style={newStyles['container']}>
      <View style={styles.container}>
        <View
          style={{
            maxWidth: 270,
            width: 270,
            zIndex: 4535334,
            backgroundColor: colors.white.color,
          }}
        >
          <SideBar
            setArrayObjectsLayer={setArrayObjectsLayer}
            setSelectedObject={setSelectedObject}
            setHistory={setHistory}
            setindexHistory={setindexHistory}
            selectedObject={selectedObject}
            arrayObjectsLayer={arrayObjectsLayer}
            setTab={setTab}
            selectedStyles={selectedStyles}
            Tab={Tab}
            setShowCanvas={setShowCanvas}
            handleStyleChange={handleStyleChange}
          />
          {selectedSidebar === 'colors' && _.isEmpty(Tab) ? (
            <Colours
              setArrayObjectsLayer={setArrayObjectsLayer}
              setSelectedObject={setSelectedObject}
              setHistory={setHistory}
              setindexHistory={setindexHistory}
              selectedObject={selectedObject}
              arrayObjectsLayer={arrayObjectsLayer}
              handleStyleChange={handleStyleChange}
              setShowCanvas={setShowCanvas}
            />
          ) : //
          selectedSidebar === 'backgrounds' && _.isEmpty(Tab) ? (
            <Backgrounds
              setArrayObjectsLayer={setArrayObjectsLayer}
              setSelectedObject={setSelectedObject}
              setHistory={setHistory}
              setindexHistory={setindexHistory}
              selectedObject={selectedObject}
              arrayObjectsLayer={arrayObjectsLayer}
              handleStyleChange={handleStyleChange}
              setBackgroundCanvasImage={setBackgroundCanvasImage}
              setShowCanvas={setShowCanvas}
              selectedElementType={selectedElementType}
            />
          ) : selectedSidebar === 'backgroundImage' && _.isEmpty(Tab) ? (
            <BackgroundImage
              setHistory={setHistory}
              setBackgroundCanvasImage={setBackgroundCanvasImage}
              setShowCanvas={setShowCanvas}
            />
          ) : selectedSidebar === 'resize' && _.isEmpty(Tab) ? (
            <Resize
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              setArrayObjectsLayer={setArrayObjectsLayer}
              arrayObjectsLayer={arrayObjectsLayer}
            />
          ) : selectedSidebar === 'fontFamily' && _.isEmpty(Tab) ? (
            <TextTab
              setArrayObjectsLayer={setArrayObjectsLayer}
              arrayObjectsLayer={arrayObjectsLayer}
              setSelectedObject={setSelectedObject}
              setHistory={setHistory}
              setindexHistory={setindexHistory}
              selectedObject={selectedObject}
              handleStyleChange={handleStyleChange}
            />
          ) : (
            <>
              {Tab === 'IMAGES' && (
                <Images
                  setSelectedObject={setSelectedObject}
                  setArrayObjectsLayer={setArrayObjectsLayer}
                  setHistory={setHistory}
                  setindexHistory={setindexHistory}
                  selectedSize={selectedSize}
                />
              )}
              {Tab === 'SHAPES' && (
                <Shapes
                  setSelectedObject={setSelectedObject}
                  setArrayObjectsLayer={setArrayObjectsLayer}
                  setHistory={setHistory}
                  setindexHistory={setindexHistory}
                  selectedSize={selectedSize}
                />
              )}
              {Tab === 'TEXT' && (
                <Elements
                  setArrayObjectsLayer={setArrayObjectsLayer}
                  setSelectedObject={setSelectedObject}
                  selectedSize={selectedSize}
                />
              )}
            </>
          )}
        </View>

        <View style={styles.hrline} />
        <View
          // @ts-ignore
          style={{ flex: 1, width: '100vw' }}
        >
          {!_.isElement(entityId) && (
            <CampaignLayout
              setSelectedObject={setSelectedObject}
              setindexHistory={setindexHistory}
              setHistory={setHistory}
              setArrayObjectsLayer={setArrayObjectsLayer}
              arrayObjectsLayer={arrayObjectsLayer}
              History={History}
              indexHistory={indexHistory}
              setSelectedSidebar={setSelectedSidebar}
              selectedObject={selectedObject}
              selectedStyles={selectedStyles}
              setTab={setTab}
              backgroundCanvasImage={backgroundCanvasImage}
              handleStyleChange={handleStyleChange}
              setBackgroundCanvasImage={setBackgroundCanvasImage}
              selectedCanvasLayout={selectedCanvasLayout}
              entityId={entityId}
              setShowCanvas={setShowCanvas}
              loadCanvasData={loadCanvasData}
              setSelectedElementType={setSelectedElementType}
              selectedElementType={selectedElementType}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
            />
          )}
        </View>
      </View>
    </div>
  ) : (
    <div style={newStyles['container']}>
      <Templates
        canvasDataList={canvasData}
        setSelectedCanvasLayout={setSelectedCanvasLayout}
        setShowCanvas={setShowCanvas}
        setBackgroundCanvasImage={setBackgroundCanvasImage}
        setEntityId={setEntityId}
        setSelectedSize={setSelectedSize}
      />
    </div>
  );
};

const styles = StyleSheet.create({
  hrline: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
    zIndex: 4535334,
  },
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  textInputArea: {
    width: 'auto',
    alignSelf: 'center',
    height: 'auto',
    minWidth: 40,
    backgroundColor: 'transparent',
    letterSpacing: 1.3,
    color: '#000',
    border: 'none',
    fontSize: 30,
    fontWeight: 500,
    lineHeight: 0.9,
  },
});
