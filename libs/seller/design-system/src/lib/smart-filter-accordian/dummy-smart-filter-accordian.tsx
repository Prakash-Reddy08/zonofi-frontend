import Icon from 'react-native-easy-icon';
import React, { useContext } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { List } from 'react-native-paper';
import { ThemeContext, colors } from '@zonofi/shared';
import { lowerCase, startCase } from 'lodash';

interface AccordionProps {
  list: {
    title: any;
    type: string;
    icon?: React.ReactNode;
    contents: React.ReactNode;
    onPress?: () => {};
  }[];
}

export const DummySmartFilterAccordian: React.FC<AccordionProps> = ({
  list,
}) => {
  const [expandedId, setExpandedId] = React.useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div style={{ flexDirection: 'column', height: 'auto' }}>
      <div
        style={{
          flexDirection: 'column',
          flexWrap: 'wrap',
        }}
      >
        {list?.map((item, index) => (
          <>
            {item.type === 'stringinput' && (
              <div>
                <div onClick={item.onPress}>
                  <span
                    style={{ fontSize: 14, fontFamily: 'Segoe-UI-SemiBold' }}
                  >
                    {item?.title}
                  </span>
                  <div
                    style={{
                      width: '100%',
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      backgroundColor: theme.enableEdit
                        ? 'rgb(52, 53, 62)'
                        : theme.primary,
                    }}
                  >
                    {item.contents}
                  </div>
                </div>
              </div>
            )}
            {item.type === 'listinput' && (
              <div
                id={index.toString()}
                // titleStyle={[
                //   styles.titleStyle,
                //   {
                //     color:
                //       expandedId === index.toString()
                //         ? theme.filter.highlight
                //         : theme.text.primary,
                //     fontFamily: theme.fontConfig.bold.fontFamily,
                //     width: '100%',
                //   },
                // ]}
                style={{
                  backgroundColor:
                    expandedId === index.toString()
                      ? theme.enableEdit
                        ? 'rgb(52, 53, 62)'
                        : theme.primary
                      : theme.filter.header,
                  padding: 0,
                }}
              >
                <View
                  style={[
                    styles.container,
                    {
                      backgroundColor:
                        expandedId === index.toString() && theme.enableEdit
                          ? 'rgb(52, 53, 62)'
                          : theme.primary,
                    },
                  ]}
                >
                  {item.contents}
                </View>
              </div>
            )}
            {item.type === 'treeInput' && (
              <div style={{ textAlign: 'center', fontFamily: '14px' }}>
                <View
                  style={[
                    styles.container,
                    {
                      backgroundColor:
                        expandedId === index.toString() && theme.enableEdit
                          ? 'rgb(52, 53, 62)'
                          : theme.primary,
                    },
                  ]}
                >
                  {item.contents}
                </View>
              </div>
            )}
            {item.type === 'listInputWithSearch' && (
              <div style={{ fontFamily: '14px' }}>
                <div
                  style={{
                    ...(styles?.container || {}),
                    backgroundColor:
                      expandedId === index.toString() && theme.enableEdit
                        ? 'rgb(52, 53, 62)'
                        : theme.primary,
                  }}
                >
                  {item.contents}
                </div>
              </div>
            )}
            {item.type === 'custom' && (
              <div style={{ width: '100%' }}>{item.contents}</div>
            )}
          </>
        ))}
      </div>
    </div>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  titleStyle: {
    fontSize: 14,
    // fontFamily: 'Fira Sans',
    // fontWeight: '600',
  },
});
