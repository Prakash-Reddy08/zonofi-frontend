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
import { Strings, currencyFormat, isWeb } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import Icon from 'react-native-easy-icon';


/* eslint-disable-next-line */
export interface OptionsButtonProps {
  data: {
    headerText?: string;
    dataValue: string | number;
    icon?: any;
    id?: string;
  }[];
  prefix?: string;
  optionWidth: number;
  optionHeight: number;
  value: any;
  setValue: (value: any) => void;
  optionTextStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  optionStyle?: StyleProp<ViewStyle>;
  isCurrencyFormat?: boolean;
  iconCenter?: boolean;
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
  isCurrencyFormat,
  iconCenter = false,
}) => {
  return (
    <ToggleButton.Row
      onValueChange={(value) => setValue(value)}
      value={value}
      style={{ justifyContent: 'space-between' }}
    >
      {data.map((item, index) => {
        return (
          <ToggleButton
            key={index}
            value={item.id}
            icon={() => (
              <View
                style={[styles.buttonStyle, { width: wp(optionWidth - 5) }]}
              >
                <View
                  style={[
                    styles.infoStyle,
                    iconCenter && { paddingLeft: wp(7) },
                  ]}
                >
                  {item.icon && (
                    <View style={styles.iconStyle}>{item.icon}</View>
                  )}
                  {item.headerText && (
                    <Text style={styles.headerTextStyle}>
                      {item.headerText}
                    </Text>
                  )}
                  <Text
                    style={[
                      styles.optionText,
                      item.id === value
                        ? { color: colors.zonoWhite.color }
                        : { color: colors.zonoGrey.color },
                      optionTextStyle,
                    ]}
                  >
                    {isCurrencyFormat
                      ? currencyFormat.format(Number(item.dataValue))
                      : item.dataValue}
                  </Text>
                </View>
                <View style={styles.tickStyle}>
                  {item.id === value && (
                    <Icon
                      size={24}
                      type={'material-community'}
                      color={colors.tickColor.green}
                      name="check-circle"
                    />
                  )}
                </View>
              </View>
            )}
            style={[
              isWeb()
                ? {
                    width: wp(optionWidth - 2),
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                  }
                : { width: wp(optionWidth), borderRadius: 10 },
              {
                height: hp(optionHeight),
                borderWidth: 1.5,
                borderColor: colors.containerColor.color,
              },
              item.id === value && {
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
    marginLeft: wp(2),
  },
  infoStyle: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  iconStyle: {
    alignItems: 'center',
    paddingVertical: hp(1),
    paddingHorizontal: wp(1),
  },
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
  },
  tickStyle: { justifyContent: 'flex-start' },
});

export default OptionsButton;
