import Icon from 'react-native-easy-icon';
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { List } from 'react-native-paper';
import { colors, fontConfig } from '@zonofi/shared';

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
              titleStyle={styles.titleStyle}
              style={{
                backgroundColor: colors.gunMetal.teritiary,
                padding: 0,
                borderRadius: 3,
                // marginTop: 15,
              }}
              right={() => (
                <Icon
                  type="feather"
                  name={expandedId === index.toString() ? 'minus' : 'plus'}
                  color={colors.white.color}
                  size={30}
                />
              )}
            >
              <View
                style={[
                  {
                    backgroundColor:
                      expandedId === index.toString()
                        ? colors.eerieBlack.color
                        : colors.white.color,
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

const styles = StyleSheet.create({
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
    color: colors.white.color,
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
