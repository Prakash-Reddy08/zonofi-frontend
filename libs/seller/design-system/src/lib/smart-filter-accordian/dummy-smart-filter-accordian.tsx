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

export const DummySmartAccordian: React.FC<AccordionProps> = ({ list }) => {
  const [expandedId, setExpandedId] = React.useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div style={{ flexDirection: 'column', height: 'auto' }}>
      <div
        style={{
          flexDirection: 'column',
          flexWrap: 'wrap',
          margin: '4px',
          gap: '4px',
        }}
      >
        {list?.map((item, index) => (
          <>
            {item.type === 'stringinput' && (
              <div>
                <span
                  style={{
                    fontWeight: '400',
                    color: 'rgb(36, 43, 53)',
                    fontFamily: 'Segoe-UI-Bold',
                  }}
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
            )}
            {item.type === 'listinput' && (
              <ScrollView>
                <div>
                  <div>{item.contents}</div>
                </div>
              </ScrollView>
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
