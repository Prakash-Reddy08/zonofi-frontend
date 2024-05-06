import React, { useRef, useContext, useState } from 'react';
import { Text } from 'react-konva';
import { CanvasBackground } from './campaigns';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { StyleSheet, TextInput } from 'react-native';
import { ThemeContext, colors } from '@zonofi/shared';
import { v4 as uuidv4 } from 'uuid';
import './konva.scss';
import _ from 'lodash';
import { randomObj } from './diwali';
import { SelectedSize } from './resize';

interface TemplatesProps {
  canvasDataList: any[];
  setSelectedCanvasLayout: any;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
  setBackgroundCanvasImage: React.Dispatch<
    React.SetStateAction<CanvasBackground>
  >;
  setEntityId: React.Dispatch<React.SetStateAction<string>>;
  setSelectedSize: React.Dispatch<React.SetStateAction<SelectedSize>>
}

export const Templates: React.FC<TemplatesProps> = ({
  canvasDataList,
  setSelectedCanvasLayout,
  setShowCanvas,
  setBackgroundCanvasImage,
  setEntityId,
  setSelectedSize,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [events, setEvents] = useState([{ name: 'All Events', id: '1' }]);
  const [isSearchActive, setSearchActive] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const inputRef = useRef(null) as any;

  const getText = (text, fontFamily) => (
    <Text
      style={{
        fontFamily: fontFamily,
        color: theme.text.primary,
        fontSize: 16,
      }}
    >
      {text}
    </Text>
  );

  const parseLinearGradientString = (linearGradientString) => {
    const angleRegex = /(\d+)deg/;
    const colorStops = [];
    let startPointX = 0;
    let startPointY = 0;

    const angleMatch = linearGradientString.match(angleRegex);
    if (angleMatch) {
      const startYMatch = linearGradientString.match(/(\d+)%\)/);
      startPointY = startYMatch ? parseFloat(startYMatch[1]) * 10.8 : 0; // Convert percentage to pixels
    }

    const regex = /rgba?\([^)]+\)\s*\d*%?/g;
    linearGradientString.replace(regex, (match, offset) => {
      if (offset === 0) {
        const angleXMatch = linearGradientString.match(/(\d+)deg/);
        startPointX = angleXMatch ? parseInt(angleXMatch[1]) * 10.8 : 0;
      } else {
        const stopParts = match.split(' ');
        const color = stopParts.slice(0, -1).join(' ');
        colorStops.push(parseFloat(stopParts[stopParts.length - 1]) / 100);
        colorStops.push(color);
      }
    });

    return {
      fillLinearGradientColorStops: colorStops,
      fillLinearGradientStartPointX: startPointX,
      fillLinearGradientStartPointY: startPointY,
      fillPriority: 'linear-gradient',
    };
  }
  const transformToExpectedFormat = (randomObj) => {
    const expectedFormatJson = {
      attrs: {
        width: randomObj.width,
        height: randomObj.height,
      },
      className: 'Stage',
      children: [],
      preview: '',
      entityId: '7b2372ce-ad78-4ec9-b663-1740d54c7f9a',
    };

    randomObj.pages.forEach((page) => {
      const layer = {
        attrs: {},
        className: 'Layer',
        children: [],
      };

      page.children.forEach((child) => {
        let childObject = null;

        if (child.type === 'figure' && child.subType === 'rect') {
          childObject = {
            className: 'Rect',
            attrs: {
              width: child.width,
              height: child.height,
              ...parseLinearGradientString(child.fill),
              background: false,
            },
          };
        } else if (child.type === 'image') {
          childObject = {
            className: 'Image',
            attrs: {
              width: child.width,
              height: child.height,
              src: child.src,
              x: child.x,
              y: child.y,
              draggable: child.draggable,
              id: child.id,
            },
          };
        } else if (child.type === 'text') {
          // Convert 'text' to Text object
          childObject = {
            className: 'Text',
            attrs: {
              textEditVisible: false,
              fill: child.fill,
              textValue: child.text,
              fontSize: child.fontSize,
              fontFamily: child.fontFamily,
              width: child.width,
              y: child.y,
              x: child.x,
              height: child.height,
              fontStyle: child.fontStyle,
              id: child.id,
              type: 'text',
              draggable: child.draggable,
            },
          };
        }

        // Add the converted child object to the layer's children array
        if (childObject) {
          layer.children.push(childObject);
        }
      });

      // Add the layer to the expectedFormatJson children array
      expectedFormatJson.children.push(layer);
    });

    return expectedFormatJson;
  };

  const transformed = transformToExpectedFormat(randomObj);


  return (
    <div style={styles.container}>
      <div style={{ maxWidth: 260, width: 260 }}>
        <Hoverable>
          {({ hovered }) => (
            <div
              style={{
                ...styles.textInput,
                ...{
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
              }}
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
                placeholder={'Search events'}
                placeholderTextColor={
                  theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
                }
              />
            </div>
          )}
        </Hoverable>
        <ul style={styles.scrollContainer}>
          {events?.map((event) => (
            <Hoverable>
              {({ hovered }) => (
                <div style={{ flexDirection: 'column' }}>
                  <div
                    style={{
                      ...styles.flexRow,
                      ...{
                        justifyContent: 'space-between',
                        backgroundColor: hovered ? '#f3f2f5' : 'transparent',
                        paddingHorizontal: 17,
                      },
                    }}
                  >
                    <div
                      style={{ ...styles.flexRow, ...styles.eventContainer }}
                    >
                      <p
                        style={{
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          fontSize: 16,
                          width: 145,
                          marginLeft: 10,
                        }}
                        onClick={() => {}}
                      >
                        {event?.name}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </Hoverable>
          ))}
        </ul>
      </div>
      <div style={styles.hrLine} />
      <div style={styles.container2}>
        <div style={styles.header}>
          <p
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
              fontSize: 16,
            }}
          >
            Select a template to create WhatsApp Campaign
          </p>
        </div>
        <div style={styles.separator} />
        <div style={styles.templateContainer}>
          <div style={styles.spaceBetween}>
            {getText('Your Creatives', theme.fontConfig.semiBold.fontFamily)}
          </div>
          <ul
            style={{
              ...styles.templatesContainer,
              ...{
                listStyleType: 'none',
              },
            }}
          >
            <Hoverable>
              {({ hovered }) => (
                <div
                  style={{
                    ...styles.template,
                    ...styles.flexCenter,
                    borderWidth: hovered ? 2 : 0,
                    borderStyle: hovered && 'solid',
                    borderColor: hovered ? '#d2a0d0' : 'none',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setEntityId(uuidv4());
                    setSelectedCanvasLayout({});
                    setSelectedSize({
                      width: 570,
                      height: 570,
                      percentage: 100,
                    })
                    setBackgroundCanvasImage({});
                    setShowCanvas(true);
                  }}
                >
                  {getText(
                    'Create Template',
                    theme.fontConfig.regular.fontFamily
                  )}
                </div>
              )}
            </Hoverable>
            {canvasDataList?.map((data) => {
              return (
                <Hoverable>
                  {({ hovered }) => (
                    <div
                      style={{
                        ...styles.template,
                        ...styles.flexCenter,
                        borderWidth: hovered ? 2 : 0,
                        borderStyle: hovered && 'solid',
                        borderColor: hovered ? '#d2a0d0' : 'none',
                        cursor: 'pointer',
                        marginBottom: 14,
                      }}
                      onClick={() => {
                        setEntityId(data?.entityId);
                        setSelectedCanvasLayout(data);
                        setShowCanvas(true);
                      }}
                    >
                      <div
                        style={{
                          backgroundImage: `url(${data?.preview})`,
                          backgroundSize: 'cover',
                          transform: `scale(${1})`,
                          ...styles.template,
                          ...{
                            width: hovered ? 192 : 200,
                            height: hovered ? 155 : 163,
                            borderRadius: hovered ? 0 : 4,
                            marginRight: 0,
                            transition: 'width 0.1s ease, height 0.1s ease',
                          },
                        }}
                      />
                    </div>
                  )}
                </Hoverable>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
  },
  container2: {
    flex: 1,
    width: '100%',
    // height: 53,
    backgroundColor: '#ebedf1',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    elevation: 5,
    height: 43,
    maxHeight: 43,
    backgroundColor: '#fff',
    paddingHorizontal: 10,

    width: '100%',
  },
  spaceBetween: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  flexRow: {
    display: 'flex',
    alignItems: 'center',
  },
  flexCenter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
  },
  stageContainer: {
    // position: 'absolute',
    // marginTop: 50,
    // marginLeft: 108,
  },
  selectedText: {
    color: 'red',
  },
  textInput: {
    display: 'flex',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    width: '96%',
    height: 40,
    paddingHorizontal: 4,
  },
  scrollContainer: {
    flexDirection: 'column',
    display: 'flex',
    width: '100%',
    overflow: 'scroll',
    height: 500,
    marginTop: 10,
    paddingLeft: 0,
  },
  hrLine: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
  },
  eventContainer: {
    height: 40,
  },
  templatesContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    paddingLeft: 0,
  },
  template: {
    width: 200,
    height: 163,
    marginRight: 12,
    backgroundColor: colors.white.color,
    borderRadius: 4,
  },
  templateContainer: {
    padding: 12,
  },
});
