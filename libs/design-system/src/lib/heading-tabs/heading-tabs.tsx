import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';
import { ButtonVariants, Button } from '../button/button';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface HeadingTabsProps {
  headings: {
    tabName: string;
    selected?: boolean;
    badge?: boolean;
  }[];
  switchTabs: (selectedValue: string) => void;
}

export const HeadingTabs: React.FC<HeadingTabsProps> = ({
  headings,
  switchTabs,
}) => {
  return (
    <View style={styles.headingStyle}>
      {headings.map((value, index) => {
        return (
          <View style={{ flex: 1 }} key={index}>
            {value.selected ? (
              <Button
                text={value.tabName}
                variant={ButtonVariants.color_filled_action}
                onPress={() => {
                  console.log(value.tabName);
                }}
                style={{
                  backgroundColor: colors.buttoncolor.green,
                  paddingVertical: 10,
                  borderRadius: 6,
                }}
                textStyle={{
                  fontSize: 14,
                  fontFamily: fontConfig.default.circularStdBold.fontFamily,
                  fontWeight: fontConfig.default.circularStdBold.fontWeight,
                  textTransform: 'uppercase',
                }}
              />
            ) : (
              <TouchableOpacity onPress={() => switchTabs(value.tabName)}>
                {value.badge ? (
                  <View
                    style={{ flexDirection: 'row', justifyContent: 'center' }}
                  >
                    <Text style={styles.headingTextStyle}>{value.tabName}</Text>
                    <View style={styles.circle} />
                  </View>
                ) : (
                  <Text style={styles.headingTextStyle}>{value.tabName}</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  headingStyle: {
    backgroundColor: colors.cardBackgrounds.darkgrey,
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 10,
    borderRadius: 10,
    textAlignVertical: 'center',
    marginBottom: hp('3%'),
  },
  headingTextStyle: {
    textAlign: 'center',
    textTransform: 'uppercase',
    color: colors.zonoWhite.opacity50,
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    letterSpacing: 2,
    paddingTop: hp('1%'),
  },
  circle: {
    backgroundColor: 'red',
    borderRadius: 3,
    width: 6,
    height: 6,
    marginTop: hp('1%'),
  },
});

export default HeadingTabs;
