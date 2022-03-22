import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { ToggleButton } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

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
  value: any;
  setValue: (value: any) => void;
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
  optionStyle,
  optionTextStyle,
}) => {
  return (
    <ToggleButton.Row onValueChange={(value) => setValue(value)} value={value}>
      {data.map((item, index) => {
        return (
          <ToggleButton
            key={index}
            value={item.dataValue.toString()}
            icon={() => (
              <View style={styles.buttonStyle}>
                <View style={styles.infoStyle}>
                  {item.icon && (
                    <View
                      style={{
                        alignItems: 'center',
                        paddingVertical: hp(1),
                        paddingHorizontal: wp(1),
                      }}
                    >
                      {item.icon}
                    </View>
                  )}
                  <Text style={styles.headerTextStyle}>{item.headerText}</Text>
                  <Text
                    style={[
                      styles.optionText,
                      item.dataValue.toString() === value
                        ? { color: colors.zonoWhite.color }
                        : { color: colors.zonoGrey.color },
                      optionTextStyle,
                    ]}
                  >
                    {prefix} {item.dataValue.toString()}
                  </Text>
                </View>
                <View style={{ justifyContent: 'center' }}>
                  {item.dataValue.toString() === value && (
                    <Icon
                      size={24}
                      color={colors.tickColor.green}
                      name="check-circle"
                    />
                  )}
                </View>
              </View>
            )}
            style={[
              {
                width: optionWidth,
                height: optionHeight,
                borderColor: colors.containerColor.color,
                borderRadius: 10,
              },
              item.dataValue.toString() === value && {
                backgroundColor: colors.cardBackgrounds.blue,
              },
              optionStyle,
            ]}
          />
        );
      })}
    </ToggleButton.Row>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoStyle: { flexDirection: 'column', justifyContent: 'center' },
  headerTextStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 12,
    color: colors.zonoWhite.color,
    textAlign: 'left',
  },
  optionText: {
    fontSize: 16,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    paddingTop: hp('0.5%'),
  },
});

export default OptionsButton;
