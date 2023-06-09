import Icon from 'react-native-easy-icon';
import React, { useContext } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { List } from 'react-native-paper';
import { colors } from './colors';
import { ThemeContext, fontConfig } from '@zonofi/shared';

interface AccordionProps {
  list: {
    title: string;
    type: string;
    icon?: React.ReactChild;
    contents: React.ReactNode;
    onPress?: () => {};
  }[];
}

export const SmartFilterAccordion: React.FC<AccordionProps> = ({ list }) => {
  const [expandedId, setExpandedId] = React.useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View  style={{ maxHeight: 380 }} >
      {list?.map((item, index) => (
        <>
          {
            item.type === "stringinput" && (
              <>
                <List.AccordionGroup
                  expandedId={item.title}
                >
                  <List.Accordion
                    id={item.title}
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
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                      },
                    ]}
                    style={{
                      backgroundColor: theme.filter.background,
                      padding: 0,
                    }}
                    // right={() => (
                    //   <Icon
                    //     type="font-awesome"
                    //     name={
                    //       defaultOpenIndex === index.toString() ? 'caret-up' : 'caret-down'
                    //     }
                    //     color={colors.manatee}
                    //     size={30}
                    //   />
                    // )}
                    onPress={item.onPress}
                  >
                    <View
                      style={[
                        {
                          backgroundColor: theme.filter.background,
                        },
                        styles.container,
                      ]}
                    >
                      {item.contents}
                    </View>
                  </List.Accordion>
                </List.AccordionGroup></>
            )
          }
          {
            item.type === "listinput" && (
              <>
                <List.AccordionGroup
                  expandedId={expandedId}
                  onAccordionPress={(id) =>
                    setExpandedId(expandedId === id.toString() ? '' : id.toString())
                  }
                >
                  <ScrollView >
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
                              ? theme.filter.highlight
                              : theme.text.primary,
                          fontFamily: theme.fontConfig.bold.fontFamily,
                        },
                      ]}
                      style={{
                        backgroundColor:
                          expandedId === index.toString()
                            ? theme.filter.background
                            : theme.filter.header,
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
                              expandedId === index.toString() &&
                              theme.filter.background,
                          },
                          styles.container,
                        ]}
                      >
                        {item.contents}
                      </View>
                    </List.Accordion>
                  </ScrollView>
                </List.AccordionGroup>
              </>
            )
          }
        </>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 12 },
  titleStyle: {
    fontSize: 14,
    // fontFamily: 'Fira Sans',
    // fontWeight: '600',
  },
});
