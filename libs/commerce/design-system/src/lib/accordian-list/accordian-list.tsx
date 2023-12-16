import Icon from 'react-native-easy-icon';
import React, { useContext } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { List } from 'react-native-paper';
import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import EStyleSheet from 'react-native-extended-stylesheet';

interface AccordionListProps {
  list: {
    title: string;
    // icon?: React.ReactChild;
    icon?: JSX.Element;
    contents: React.ReactNode;
    selectedIcon?: JSX.Element;
  }[];
}

export const AccordionList: React.FC<AccordionListProps> = ({ list }) => {
  const [expandedId, setExpandedId] = React.useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <List.AccordionGroup
      expandedId={expandedId}
      onAccordionPress={(id) => {
        setExpandedId(expandedId === id.toString() ? '' : id.toString());
      }}
    >
      {list.map((item, index) => {
        return (
          <View style={{ marginTop: 15 }}>
            <List.Accordion
              id={index.toString()}
              title={item.title}
              left={({ color }) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      // console.log(color, 'COLOR');
                    }}
                  >
                    {expandedId === index.toString()
                      ? item.selectedIcon
                      : item.icon}
                  </TouchableOpacity>
                );
              }}
              titleStyle={[styles.titleStyle, { color: theme.text.primary }]}
              style={{
                // backgroundColor: colors.gunMetal.teritiary,
                backgroundColor: theme.drawer.foreground,
                padding: 0,
                borderRadius: 3,
                // marginTop: 15,
              }}
              right={() => (
                <Icon
                  type="feather"
                  name={expandedId === index.toString() ? 'minus' : 'plus'}
                  color={theme.text.primary}
                  size={30}
                />
              )}
            >
              <View
                style={[
                  {
                    backgroundColor:
                      expandedId === index.toString()
                        ? theme.drawer.expandedId.secondary
                        : theme.drawer.expandedId.primary,
                  },
                  styles.container,
                ]}
              >
                {item.contents}
              </View>
            </List.Accordion>
          </View>
        );
      })}
    </List.AccordionGroup>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingRight: 12,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingLeft: '4%',
  },
  titleStyle: {
    fontSize: 14,
    ...fontConfig.default.medium,
    // color: colors.white.color,
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  margin: { marginRight: 10 },
  focusedTitle: {
    fontSize: 18,
    ...fontConfig.default.semiBold,
    color: colors.mediumAquamarine.color,
  },
});
