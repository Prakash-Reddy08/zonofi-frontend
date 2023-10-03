import React from 'react';
import { Z_SVGS } from "@zonofi/seller-design-system";
import { ThemeContext, colors } from "@zonofi/shared";
import { useContext } from "react";
import { Image, StyleSheet, Text } from "react-native";
import { View } from "react-native"
import Icon from "react-native-easy-icon";
interface Props {
    headerText: string;
    component: React.ReactElement
}
export const  WrapperChartComponent: React.FC<Props> = ({
    headerText,
    component
}) => {
 const {theme } = useContext(ThemeContext);
    const Header = () => {
        return (
          <View style={[styles.header]}>
            <Text style={{ ...theme.fontConfig.segoeUIBold, fontSize: 14 }}>
              {' '}
             {headerText}
            </Text>
            <View style={[styles.headerRightSection]}>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={{
                    ...theme.fontConfig.segoeUISemiBold,
                    fontSize: 14,
                    color: colors.steelBlue.color,
                  }}
                >
                  This Month
                </Text>{' '}
                <View style={{ marginLeft: 4 }}>
                  <Icon
                    type={'entypo'}
                    name={'chevron-thin-down'}
                    size={14}
                    color={colors.steelBlue.color}
                  />
                </View>
              </View>
              <Image
                source={{ uri: Z_SVGS.DownloadNew }}
                style={{
                  width: 24,
                  height: 24,
                }}
              />
            </View>
          </View>
        );
      };
    
    return <View style={[styles.container]}>
        <Header />
        {component}
      </View>
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
      backgroundColor: colors.zonoWhite.color,
      borderWidth: 1,
      borderColor: '#DFE0E0',
      borderRadius: 8,
    },
    header: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
    },
    headerRightSection: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: 10,
    },
  });