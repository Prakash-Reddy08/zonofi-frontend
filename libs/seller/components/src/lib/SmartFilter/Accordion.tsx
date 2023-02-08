import Icon from 'react-native-easy-icon';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { List } from 'react-native-paper';
import { colors } from './colors';

interface AccordionProps {
  list: {
    title: string;
    icon?: React.ReactChild;
    contents: React.ReactNode;
    onPress?: () => {};
  }[];
}

export const SmartFilterAccordion: React.FC<AccordionProps> = ({ list }) => {
  const [expandedId, setExpandedId] = React.useState('');
  return (
    <List.AccordionGroup
      expandedId={expandedId}
      onAccordionPress={(id) =>
        setExpandedId(expandedId === id.toString() ? '' : id.toString())
      }
    >
      <ScrollView contentContainerStyle={{ maxHeight: '28vh' }}>
        {list.map((item, index) => {
          return (
            <List.Accordion
              id={index.toString()}
              title={
                <View
                  style={{
                    flexDirection: 'row',
                  }}
                >
                  {item.icon}
                  {item.title}
                </View>
              }
              titleStyle={[
                styles.titleStyle,
                {
                  color:
                    expandedId === index.toString()
                      ? colors.mayaBlue
                      : colors.white,
                },
              ]}
              style={{
                backgroundColor:
                  expandedId === index.toString()
                    ? colors.gunmetal
                    : colors.onyx,
                padding: 0,
              }}
              right={() => (
                <Icon
                  type="font-awesome"
                  name={
                    expandedId === index.toString() ? 'caret-up' : 'caret-down'
                  }
                  color={colors.manatee}
                  size={30}
                />
              )}
              onPress={item.onPress}
            >
              <View
                style={[
                  {
                    backgroundColor:
                      expandedId === index.toString() && colors.gunmetal,
                  },
                  styles.container,
                ]}
              >
                {item.contents}
              </View>
            </List.Accordion>
          );
        })}
      </ScrollView>
    </List.AccordionGroup>
  );
};

const styles = StyleSheet.create({
  container: { padding: 12 },
  titleStyle: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
});
