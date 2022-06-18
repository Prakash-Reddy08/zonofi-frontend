import { Button, ButtonVariants, colors, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export interface CheckIn {}

export const CheckIn: React.FC<CheckIn> = ({}) => {
  return (
    <View style={styles.mainPrimaryContainerStyle}>
      <View style={styles.container}>
        <View style={styles.primaryConatiner}>
          <Text style={styles.primaryHeaderStyle}></Text>
        </View>
      </View>
      <ScrollView style={styles.secondaryMainConatiner}>
        <View style={styles.svgViewStyles}>
          <SVGS.CheckIn />
        </View>
        <View>
          <Text style={styles.checkInTextStyles}>{Strings.CHECKED_IN}</Text>
          <Text style={styles.dateTextStyles}>April 11, 2022 At 9:37 Am</Text>
          <Text style={styles.completedTextStyles}></Text>
          <Text style={styles.customerTextViewStyles}>
            <Text style={styles.smallCheckInTextStyles}>Check-In </Text>
            <Text style={[styles.customerTextStyles]}>
              Amaresh Interiors Amaresh Interiors Amaresh Interiors Amaresh
            </Text>
          </Text>

          <View style={styles.sectionSecondStyles}>
            <View style={[styles.iconContainerView]}>
              <View style={styles.iconContainer}>
                <SVGS.Share height="11px" />
              </View>
            </View>
            <Text style={styles.addressTextStyles}>
              Banjara Hills Road No.11
            </Text>
          </View>
          <View style={styles.subContainerStyles}>
            <View style={styles.iconContainerView}>
              <View style={styles.iconContainer}>
                <SVGS.Share height="11px" />
              </View>
            </View>
            <Text style={styles.numberTextStyles}>+91 8889990000</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          text={Strings.DONE}
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={
            true
              ? [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
              : [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
          }
          onPress={() => console.log('click')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  smallCheckInTextStyles: {
    color: 'white',
    fontSize: 18,
  },
  sectionSecondStyles: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('2.4%'),
  },
  customerTextViewStyles: {
    color: 'white',
    fontSize: 18,
    alignSelf: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    // marginLeft: wp('11%'),
    width: wp('67%'),
    borderColor: 'red',
    borderWidth: 1,
    textAlign: 'center',
  },
  customerTextStyles: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  numberTextStyles: {
    color: 'white',
    fontSize: 14,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  subContainerStyles: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('2%'),
  },
  addressTextStyles: {
    color: 'white',
    fontSize: 14,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  completedTextStyles: {
    color: 'white',
    fontSize: 18,
    alignSelf: 'center',
    marginTop: hp('2.4%'),
  },
  dateTextStyles: {
    color: 'white',
    fontSize: 14,
    alignSelf: 'center',
  },
  checkInTextStyles: {
    color: '#64E6BA',
    fontSize: 48,
    fontWeight: '600',
    alignSelf: 'center',
    marginTop: hp('2.4%'),
    marginLeft: wp('2%'),
  },
  svgViewStyles: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp('6%'),
  },
  secondaryMainConatiner: {
    height: hp('80%'),
  },
  iconContainer: {
    width: wp('6%'),
    backgroundColor: '#232630',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: hp('3%'),
    borderRadius: 17,
  },
  iconContainerView: {
    width: wp('9%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    // marginBottom: hp('2%'),
    padding: 8,
  },
  mainPrimaryContainerStyle: {
    paddingBottom: hp('3%'),
  },
  container: {
    // height: hp('7%'),
    width: wp('100%'),
    backgroundColor: '#13151A',
    padding: 5,
    flexDirection: 'row',
    paddingBottom: hp('3%'),
  },
  primaryConatiner: {
    width: wp('84%'),
  },
  primaryHeaderStyle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
    marginLeft: wp('4.6%'),
    width: wp('20%'),
  },
});
