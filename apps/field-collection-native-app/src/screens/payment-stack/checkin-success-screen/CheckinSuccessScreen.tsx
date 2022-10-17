import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { fontConfig, SVGS } from '@zonofi/zono-money-design-system';
import {
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import Icon from 'react-native-easy-icon';
import {
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  store,
  useGetVisitsMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import moment from 'moment';

export const CheckinSuccessScreen: React.FC<
  PaymentStackNavProps<'CheckInSuccessScreen'>
> = ({ route, navigation }) => {
  const customer = useAppSelector(getSelectedCustomerInfo);
  const [fetchVisits, visitResponse] = useGetVisitsMutation();
  const teamMember = useAppSelector(getTeamMember);

  React.useEffect(() => {
    if (teamMember?.teamInviteId) {
      fetchVisits({
        userId: teamMember.teamInviteId,
        startDate: `${moment().format('YYYY-MM-DD')} 00:00:00`,
        endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
      });
    }
  }, [teamMember]);

  return (
    <GradientView>
      <View style={styles.container}>
        <View style={styles.svgViewStyles}>
          <SVGS.CheckIn />
        </View>
        <View>
          <Text style={styles.checkInTextStyles}>{Strings.CHECKED_IN}</Text>
          <Text style={styles.dateTextStyles}>
            {visitResponse?.data &&
              moment(_.first(visitResponse?.data)?.visitedDateTime).format(
                'MMMM DD, YYYY [At] hh:mm A'
              )}
          </Text>
          {/* <Text style={styles.dateTextStyles}>{moment().utc().format('MMMM ddd, YYYY [at] hh:mm A')}</Text> */}
          <Text style={styles.completedTextStyles}>
            {Strings.COMPLETED_CHECKIN}
          </Text>
          <Text style={styles.customerTextViewStyles}>
            <Text style={styles.smallCheckInTextStyles}>
              {Strings.CHECK_IN}
            </Text>
            <Text style={styles.customerTextStyles}>
              {' '}
              {customer?.companyName}
            </Text>
          </Text>

          {/* <View style={styles.sectionSecondStyles}>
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
              {customer?.address}
            </Text>
          </View> */}
          {/* <View style={styles.subContainerStyles}>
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
              {`+91 ${customer?.phone}`}
            </Text>
          </View> */}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          text={Strings.DONE}
          variant="gradient"
          onPress={() => {
            navigation.navigate(
              FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK,
              {
                screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
              }
            );
          }}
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
