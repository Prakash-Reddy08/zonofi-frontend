import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { IconButton, ToggleButton } from 'react-native-paper';
import { widthPercentageToDP as wp,heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface OptionsButtonProps {
  data: {
    headerText?: string;
    dataValue: string | number;
    icon?: any;
  }[];
  prefix?: string;
  optionWidth?: string | number;
  optionHeight: string | number;
  value: string;
  setValue: (value: string) => void;
  optionTextStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  optionStyle?: StyleProp<ViewStyle>;
}

// eslint-disable-next-line no-empty-pattern
export const OptionsButton: React.FC<OptionsButtonProps> = ({
  data,
  prefix,
  optionHeight,
  optionWidth,
  value,
  setValue,
  style,
  optionStyle,
  optionTextStyle,
}) => {
  return (
    <ToggleButton.Row
      onValueChange={(value) => setValue(value)}
      value={value}
      style={[
        { justifyContent: 'flex-start', width: wp('100%') },
        style,
      ]}
    >
      {data.map((item, index) => {
        return (
          <ToggleButton
            icon={() => (
              <View style={{ flexDirection: 'row' }}>
                <View style={{ flexDirection: 'column' }}>
                  {item.icon}
                  <Text style={styles.headerTextStyle}>{item.headerText}</Text>
                  <Text
                    style={[
                      styles.optionText,
                      item.dataValue.toString() === value
                        ? styles.selectedTextStyle
                        : styles.unselectedTextStyle,
                      optionTextStyle,
                    ]}
                  >
                    {prefix} {item.dataValue.toString()}
                  </Text>
                </View>
                {item.dataValue.toString() === value ? (
                  <IconButton
                    icon="check-circle"
                    color={colors.tickColor.green}
                  />
                ) : (
                  //@ts-ignore
                  <IconButton icon={undefined} />
                )}
              </View>
            )}
            value={item.dataValue.toString()}
            style={[
              // item.dataValue.toString() === value
              //   ? styles.selectedButton
              //   : styles.unselectedButton,
              { width: optionWidth, height: optionHeight },
              optionStyle,
              // {paddingLeft: index===0?0:widthPercentageToDP('20%')}
            ]}
            key={index}
          />
        );
      })}
    </ToggleButton.Row>
  );
};

const styles = StyleSheet.create({
  optionButton: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
    // margin: 5,
    borderColor: colors.containerColor.color,
    // textAlign:'left'
  },
  unselectedButton: {
    backgroundColor: 'transparent',
    // backgroundColor: colors.cardBackgrounds.blue,
  },
  selectedButton: {
    backgroundColor: colors.cardBackgrounds.blue,
  },
  headerTextStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 12,
    color: colors.zonoWhite.color,
    paddingTop:hp('1%')
    // textAlign:'left',
    // justifyContent:'flex-start'
  },
  optionText: {
    fontSize: 16,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    // paddingTop:hp('1%')
    // textAlign:'left',
    // justifyContent:'flex-start'
  },
  unselectedTextStyle: {
    color: colors.zonoGrey.color,
    paddingTop:hp('0.5%')
    // alignSelf:'flex-start',
    // textAlign:'left'
  },
  selectedTextStyle: {
    color: colors.zonoWhite.color,
    paddingTop:hp('0.5%')
    // textAlign:'left',
    // alignItems:'flex-start'
  },
});

export default OptionsButton;
