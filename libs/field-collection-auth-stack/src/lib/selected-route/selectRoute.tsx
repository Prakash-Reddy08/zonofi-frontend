import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  SVGS,
  ZCard,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Checkbox } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export interface SelectRoute {}

export const SelectRoute: React.FC<SelectRoute> = ({}) => {
  const [route, setRoute] = useState({
    status: false,
    selectedRoute: '',
  });

  let customerRoutesList = [
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
    { id: '1' },
  ];

  const renderRoutesList = (item: any) => {
    return (
      <>
        {
          <Pressable
            onPress={() => {
              setRoute({
                status: true,
                selectedRoute: item.index,
              });
            }}
            style={styles.secondaryContainerCustomer}
          >
            <ZCard style={styles.cardStyle}>
              <View style={styles.sectionStyle}>
                <View
                  style={{
                    padding: 2,
                  }}
                >
                  <SVGS.Share height="17px" />
                </View>
                <Text
                  style={
                    item.index === route.selectedRoute
                      ? styles.outstandingTextStyleSelected
                      : styles.outstandingTextStyleNotSelected
                  }
                >
                  Banjara Hills Road No.11
                </Text>

                <View style={styles.checkBoxStyles}>
                  {item.index === route.selectedRoute && (
                    <Checkbox
                      color={colors.termscolor.green}
                      uncheckedColor={colors.containerColor.color}
                      status={'checked'}
                    />
                  )}
                </View>
              </View>
            </ZCard>
          </Pressable>
        }
      </>
    );
  };
  return (
    <View style={styles.mainPrimaryContainerStyle}>
      <View style={styles.container}>
        <View style={styles.primaryConatiner}>
          <Text style={styles.primaryHeaderStyle}>
            {Strings.SELECTED_ROUTES}
          </Text>
        </View>

        <View style={styles.iconContainerView}>
          <View style={styles.iconContainer}>
            <SVGS.Share height="17px" />
          </View>
        </View>
      </View>

      <FlatList
        data={customerRoutesList}
        keyExtractor={(item, index) => `key-${item?.id}`}
        renderItem={renderRoutesList}
      />

      <View style={styles.buttonContainer}>
        <Button
          text={
            Strings.CONTINUE[0].toLocaleUpperCase() +
            Strings.CONTINUE.slice(1).toLocaleLowerCase()
          }
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={
            route.status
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
  checkBoxStyles: {
    marginTop: hp('-0.7%'),
    width: wp('7%'),
  },
  buttonContainer: {
    // marginBottom: hp('2%'),
    padding: 8,
  },
  secondaryContainerCustomer: {
    alignSelf: 'center',
    marginTop: 7,
  },
  cardStyle: {
    width: wp('94%'),
    backgroundColor: '#232630',
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
  },
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  outstandingTextStyleNotSelected: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: 'white',
    fontSize: 18,
    width: wp('67%'),
  },
  outstandingTextStyleSelected: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#64E6BA',
    fontSize: 18,
    width: wp('67%'),
  },
  mainPrimaryContainerStyle: {
    paddingBottom: hp('3%'),
  },
  //////

  OverDueViewStyles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dueDateTextStyles: { fontSize: 14, color: 'white', fontWeight: '400' },
  overduoTextStyle: {
    color: 'white',
    borderColor: 'red',
    borderWidth: 1,
    backgroundColor: 'red',
    alignSelf: 'center',
    paddingLeft: wp('1.5%'),
    paddingRight: wp('1.5%'),
    fontWeight: '600',
    fontSize: 10,
  },

  overDueBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: 'red',
    textAlign: 'right',
  },
  subOverDueTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('10%'),
    alignSelf: 'flex-end',
  },
  overDueTextStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: 'white',
    textAlign: 'right',
    fontSize: 12,
  },
  subTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('15%'),
    alignSelf: 'flex-end',
    borderColor: 'red',
    borderWidth: 1,
  },
  columnRight: {
    alignContent: 'flex-end',
    width: wp('38%'),
    alignItems: 'flex-end',
  },
  cardShimmerStyle: {
    borderRadius: 10,
    height: hp('1.5%'),
    marginBottom: hp(2),
    width: wp('45%'),
  },

  outstandingBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: 'white',
    fontSize: 14,
  },
  cashShimmerStyle: {
    borderRadius: 10,
    height: hp('3.5%'),
    marginBottom: hp(3.5),
    width: wp('30%'),
  },
  columnLeft: {
    flexDirection: 'column',
    width: wp('47%'),
    justifyContent: 'space-between',
  },

  scrollViewMainContainer: {
    borderColor: 'red',
    borderWidth: 1,
    height: hp('20%'),
    overflow: 'scroll',
  },

  container: {
    width: wp('100%'),
    backgroundColor: '#13151A',
    padding: 5,
    flexDirection: 'row',
    paddingBottom: 12,
  },
  primaryHeaderStyle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
    marginLeft: wp('3%'),
    width: wp('41%'),
    padding: 4,
    paddingTop: 5,
  },
  secondaryContainer: {
    flexDirection: 'row',
    width: wp('80%'),
    marginLeft: '4.6%',
    flexWrap: 'wrap',
  },
  secondaryTextAddress: {
    color: 'white',
    fontSize: 12,
    paddingLeft: wp('1.2%'),
  },
  secondaryChnagesTextStyle: {
    color: '#64E6BA',
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 12,
    paddingLeft: wp('1.3%'),
  },
  listTextSecondaryHeader: {
    color: 'white',
    width: wp('96%'),
    marginTop: 17,
    fontSize: 14,
    paddingLeft: wp('6.4%'),
  },
  iconContainer: {
    width: wp('11%'),
    backgroundColor: '#232630',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: hp('3.9%'),
    borderRadius: 3,
  },
  iconContainerView: {
    width: wp('14%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    paddingTop: 5,
  },
  primaryConatiner: {
    width: wp('84%'),
  },
});
