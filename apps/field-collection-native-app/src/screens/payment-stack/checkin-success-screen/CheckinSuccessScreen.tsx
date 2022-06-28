import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { fontConfig, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import Icon from 'react-native-easy-icon';

export const CheckinSuccessScreen: React.FC<
  PaymentStackNavProps<'CheckInSuccessScreen'>
> = ({ route, navigation }) => {
  const MOCK_DATA = {
    sellerName: 'Amaresh Interiors',
    sellerAdd: 'Banjara Hills, Road No.11 ',
    mobileNumber: '8889990000',
    amount: 5000,
    date: 'April 11, 2022 At 9:37 Am',
  };
  return (
    <GradientView>
      <View style={styles.container}>
        <View style={styles.svgViewStyles}>
          <SVGS.CheckIn />
        </View>
        <View>
          <Text style={styles.checkInTextStyles}>{Strings.CHECKED_IN}</Text>
          <Text style={styles.dateTextStyles}>{MOCK_DATA.date}</Text>
          <Text style={styles.completedTextStyles}>
            {Strings.COMPLETED_CHECKIN}
          </Text>
          <Text style={styles.customerTextViewStyles}>
            <Text style={styles.smallCheckInTextStyles}>
              {Strings.CHECK_IN}
            </Text>
            <Text style={styles.customerTextStyles}>
              {' '}
              {MOCK_DATA.sellerName}
            </Text>
          </Text>

          <View style={styles.sectionSecondStyles}>
            <View style={[styles.iconContainerViewLocation]}>
              <View style={styles.icon}>
                <Icon
                  name="location"
                  size={16}
                  type="evilicon"
                  color={colors.mediumAquamarine.color}
                />
              </View>
            </View>
            <Text
              numberOfLines={2}
              ellipsizeMode="tail"
              style={styles.addressTextStyles}
            >
              {MOCK_DATA.sellerAdd}
            </Text>
          </View>
          <View style={styles.subContainerStyles}>
            <View style={styles.iconContainerView}>
              <View style={styles.icon}>
                <Icon
                  name="phone"
                  size={12}
                  type="feather"
                  color={colors.mediumAquamarine.color}
                />
              </View>
            </View>
            <Text style={styles.numberTextStyles}>
              {`+91 ${MOCK_DATA.mobileNumber}`}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          text={Strings.DONE}
          variant="gradient"
          onPress={() => console.log('click')}
        />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  backButton: {
    marginTop: hp(1.3),
  },
  secondaryMainConatiner: {
    height: hp('80%'),
    backgroundColor: colors.backgroundLinearGradient.firstcolor,
  },
  svgViewStyles: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp('6%'),
  },
  checkInTextStyles: {
    color: colors.mediumAquamarine.color,
    ...fontConfig.default.circularStdBold,
    fontSize: 42,
    alignSelf: 'center',
    marginTop: hp('2.4%'),
    marginLeft: wp('2%'),
  },
  dateTextStyles: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
    alignSelf: 'center',
  },
  completedTextStyles: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 18,
    alignSelf: 'center',
    marginTop: hp('2.4%'),
  },
  customerTextViewStyles: {
    color: colors.white.color,
    fontSize: 18,
    alignSelf: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    width: wp('67%'),
    textAlign: 'center',
  },

  smallCheckInTextStyles: {
    color: colors.white.color,
    fontSize: 18,
  },
  customerTextStyles: {
    ...fontConfig.default.circularStdBold,
    color: colors.white.color,
    fontSize: 18,
    marginLeft: '3%',
  },
  sectionSecondStyles: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('2.4%'),
    alignItems: 'center',
    textAlign: 'center',
    alignContent: 'center',
  },
  icon: {
    height: hp(3),
    width: hp(3),
    backgroundColor: colors.darkJungleBlack.color,
    borderRadius: hp(5) / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressTextStyles: {
    width: wp(44),
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  subContainerStyles: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('2%'),
    width: wp(100),
    marginRight: wp(5),
  },

  iconContainerViewLocation: {
    width: wp('9%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    marginLeft: wp(3),
  },
  iconContainerView: {
    width: wp('9%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  numberTextStyles: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  buttonContainer: {
    padding: hp(3),
  },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
