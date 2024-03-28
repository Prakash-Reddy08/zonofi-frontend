import { SideBar } from './sidebar';
import { CampaignLayout } from './campaignLayout';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import Colours from './colours';
import ContentEditable from 'react-contenteditable';
import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';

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
}

export const sidebarNav = [
  { id: 'STICKERS', text: 'Stickers' },
  { id: 'TEXT', text: 'Font Styles' },
  { id: 'IMAGE', text: 'Image' },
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

export const Campaigns: React.FC = () => {
  const [arrayObjectsLayer, setArrayObjectsLayer] = useState<StylesObj[]>([]);
  const [selectedObject, setSelectedObject] = useState<StylesObj>();
  const [indexHistory, setindexHistory] = useState(-1);
  const [History, setHistory] = useState<StylesObj[][]>([]);
  const currentTheme = useContext(ThemeContext);
  const [showColorsSidebar, setColorsSidebar] = useState(false);
  const [Tab, setTab] = useState(sidebarNav[1].id);
  const { theme } = currentTheme;
  const [html, setHtml] = useState('');
  const [selectedRange, setSelectedRange] = useState(null);
  const [selectedHtmlList, setSelectedHtmlList] = useState<string[]>();
  const [selectedHtml, setSelectedHtml] = useState('');
  const editableRef = useRef(null);
  const [updatedHtml, setUpdatedHtml] = useState({
    firstPart: '',
    lastPart: '',
    selectedHtmlList: [],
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
  let savedRange = null;

  const getHtmlFromRange = (range) => {
    const container = document.createElement('div');
    container.appendChild(range.cloneContents());
    return container.innerHTML;
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      setSelectedRange(selection.getRangeAt(0).cloneRange());
    }
  };

  const saveSelection = () => {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      savedRange = selection.getRangeAt(0).cloneRange();
    }
  };
  
  const restoreSelection = () => {
    if (savedRange) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(savedRange);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const selection = window.getSelection();
      const range = selection.getRangeAt(0);
      const newLine = document.createElement('div');
      newLine.style.fontFamily = 'Arial';
      newLine.style.fontSize = '16px';
      newLine.style.color = '#000';
      newLine.style.lineHeight = '2';
      newLine.appendChild(document.createElement('br')); 
      range.insertNode(newLine);
      range.setStartAfter(newLine); 
      range.collapse(true);
      // const newLineHtml = `<div style="font-size: 16px; color: #000000; font-family:Arial; line-height:2;"><br></div>`;
      // setHtml((prevHtml) => prevHtml + newLineHtml);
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

  const extractTextInfo = (element) => {
    let textInfoList = [];

    element.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const styles = child.parentElement.style;
        textInfoList.push({
          textContent: child.textContent.trim(),
          styles: {
            'line-height': 1.0,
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
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        textInfoList = textInfoList.concat(extractTextInfo(child));
      }
    });

    return textInfoList;
  };

  const handleSelectionChange = (event) => {
    const selectedHtml_ = event.target.innerHTML;
    const fullHtml = event.currentTarget.innerHTML;
    const selection = window.getSelection();

    const selectedRange = selection.getRangeAt(0);

    const string_ = getHtmlFromRange(selectedRange);

    const selectedHtml = findCommonSubstring(string_, fullHtml);

    let firstPart = fixIncompleteHtml(fullHtml.split(selectedHtml)[0]);
    let lastPart = fixIncompleteHtml(fullHtml.split(selectedHtml)[1]);

    firstPart = firstPart?.endsWith('</div>')
      ? firstPart.slice(0, firstPart?.length - 6)
      : firstPart;
    console.log(fullHtml.split(selectedHtml)[0], 'firstHalf');



    console.log('check',  firstPart, '----------', selectedHtml )

    setSelectedHtml(selectedHtml);
    const tempElement = document.createElement('div');
    tempElement.innerHTML = string_;

    const extractedTextList = extractTextInfo(tempElement);

    if (
      !fullHtml.split(selectedHtml)[0].endsWith('>') &&
      extractedTextList?.length > 0
    ) {
      const tempElement = document.createElement('div');
      tempElement.innerHTML = fixIncompleteHtml(firstPart);
      const extractedTextList_ = extractTextInfo(tempElement);
      const firstSelectedStyles =
        extractedTextList_[extractedTextList_?.length - 1]?.styles;
      extractedTextList[0].styles = firstSelectedStyles;
    }

    if (!lastPart?.startsWith('<')) {
      const lastSelectedLine = extractedTextList[extractedTextList?.length - 1];

      const index_ = lastPart?.indexOf('<');
      const index = index_ === -1 ? lastPart?.length : index_;
      const content = lastPart?.slice(0, index);
      const remainingPart = lastPart?.slice(index, lastPart?.length);

      lastPart =
        content?.length > 0
          ? `<span style="${getStyleString({
              ...lastSelectedLine?.styles,
            })}">${content}</span>${remainingPart}`
          : remainingPart;
    }

    if (selection && selection.toString().trim() !== '') {
      const selectedHtmlList = selection
        .toString()
        ?.split('\n')
        .flatMap((part) => part.split('\\'));

      const selectedHtmlParts = divideParts(
        selectedHtmlList,
        extractedTextList
      );

      setUpdatedHtml({
        firstPart,
        lastPart,
        selectedHtmlList: selectedHtmlParts,
      });
      setSelectedHtmlList(selectedHtmlList);
    }
  };


  const getStyleString = (styleObj) => {
    return Object.keys(styleObj)
      .map((key) => `${key}: ${styleObj[key] ?? ''}`)
      .join('; ');
  };

  const handleStyleChange = (selectedObject: StylesObj) => {


    console.log('selectedObject', selectedObject)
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

    if (!_.isEmpty(updatedHtml.selectedHtmlList)) {
      const replacedString = updatedHtml.selectedHtmlList
        ?.map((line, index) => {
          const replacedLine = line
            ?.map(
              (y) =>
                `<span style="${getStyleString({ ...y?.styles, ...styles })}">${
                  y.textContent
                }</span>`
            )
            ?.join('');
          if (index !== updatedHtml.selectedHtmlList?.length - 1) {
            return `${replacedLine}<div></div>`;
          } else {
            return replacedLine;
          }
        })
        ?.join('');

      const newHtml =
        updatedHtml.firstPart + replacedString + updatedHtml.lastPart;
      if (!_.isEmpty(selectedHtml)) {
        setHtml(newHtml);
      }
      setSelectedHtml('');
      setSelectedHtmlList([]);
    }
  };

  const canvasAreaLayout = () => (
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

        restoreSelection()
      } }
    />
  );
  return (
    <View style={styles.container}>
      <View style={{ maxWidth: 359, width: 359 }}>
        {showColorsSidebar ? (
          <Colours
            setArrayObjectsLayer={setArrayObjectsLayer}
            setSelectedObject={setSelectedObject}
            setHistory={setHistory}
            setindexHistory={setindexHistory}
            selectedObject={selectedObject}
            arrayObjectsLayer={arrayObjectsLayer}
            handleStyleChange={handleStyleChange}
          />
        ) : (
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
            handleStyleChange={handleStyleChange}
          />
        )}
      </View>

      <View style={styles.hrline} />
      <View style={{ flex: 1, width: '100vw' }}>
        <CampaignLayout
          setSelectedObject={setSelectedObject}
          setindexHistory={setindexHistory}
          setHistory={setHistory}
          setArrayObjectsLayer={setArrayObjectsLayer}
          arrayObjectsLayer={arrayObjectsLayer}
          History={History}
          indexHistory={indexHistory}
          setColorsSidebar={setColorsSidebar}
          selectedObject={selectedObject}
          selectedStyles={selectedStyles}
          setTab={setTab}
          canvasAreaLayout={canvasAreaLayout()}
          handleStyleChange={handleStyleChange}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hrline: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
  },
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  textInputArea: {
    width: '100%',
    alignSelf: 'center',
    height: 595,
    zIndex: -22,
    backgroundColor: '#fff',
    letterSpacing: 1.3,
    color: '#000',
    border: 'none',
    fontSize: 30,
    fontWeight: 500,
    lineHeight: 0.9
  },
});
