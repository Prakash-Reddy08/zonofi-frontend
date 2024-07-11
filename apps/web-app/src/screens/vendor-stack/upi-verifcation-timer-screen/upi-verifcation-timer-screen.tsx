import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  colors,
  fontConfig,
  IconList,
  LinearBackgroundWrapper,
} from '@zonofi/zono-money-design-system';
import {
  getUPIAppString,
  isUpiAppCheck,
  PaymentRequestStatusEnum,
  Strings,
  UrlParamKeys,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  SelectedUPIApp,
  getPaymentDetails,
  store,
} from '@zonofi/zono-money-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { UpiVerificationTimer } from '@zonofi/zono-money-vendor-stack';

const infoList = [
  {
    icon: { type: 'cellphone', color: colors.zonoGrey.color },
    text: Strings.UPI_INSTRUCTIONS_STEP1,
  },
  {
    icon: { type: 'bell-ring', color: colors.zonoGrey.color },
    text: Strings.UPI_INSTRUCTIONS_STEP2,
  },
];

export const UpiVerificationTimerScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const paymentRequestId = searchParams.get(UrlParamKeys.PAYMENT_REQUEST_ID);

  const paymentDetails = getPaymentDetails(store.getState());
  const selectedApp = paymentDetails.selectedUPIOption;

  return (
    <LinearBackgroundWrapper headerShown={true}>
      <View style={styles.container}>
        <View style={styles.topText}>
          <Text style={styles.status}>{Strings.WAIT_PAYMENT_STATUS}</Text>
          {selectedApp !== SelectedUPIApp.OTHERS && (
            <Text style={styles.completeMessage}>
              {Strings.PLEASE_COMPLETE_YOU_PAYMENT.replace(
                'X',
                getUPIAppString(selectedApp)
              )}
            </Text>
          )}
        </View>

        <View style={styles.centerAlign}>
          <UpiVerificationTimer
            navigate={(status) => {
              switch (status) {
                case PaymentRequestStatusEnum.SUCCESS:
                  navigate(
                    `${WEBROUTES.PAYMENT_RESPONE_SCREEN}?${UrlParamKeys.ORDER_ID}=${paymentRequestId}`
                  );
                  break;
                case PaymentRequestStatusEnum.FAILED:
                  navigate(WEBROUTES.UPI_PAYMENT_OPTIONS_SCREEN);
                  break;
                default:
                  break;
              }
            }}
            paymentRequestId={paymentRequestId}
          />
          <Text style={[styles.approve, styles.warningBack]}>
            {Strings.BACK_BUTTON_PRESS}
          </Text>
          {!isUpiAppCheck(selectedApp) ? (
            <IconList
              isSectionHeader={true}
              list={infoList}
              sectionHeader={Strings.UPI_HOW_IT_WORKS}
              sectionHeaderStyle={styles.listHeader}
              listItemTextStyle={styles.listTitle}
              iconStyle={styles.listIcon}
              fontColor={colors.zonoWhite.color}
              fontType={fontConfig.default.circularStdRegular}
              fontSize={14}
              lineHeight={18}
            />
          ) : (
            <Text style={styles.completeMessageAmount}>
              {Strings.PLEASE_COMPLETE_AMOUNT.replace(
                'X',
                paymentDetails.amountToPay.toString()
              ).replace('Y', getUPIAppString(selectedApp))}
            </Text>
          )}
        </View>
        <View>
          <Text style={styles.approve}>{Strings.UNABLE_TO_UPI}</Text>
          <TouchableOpacity
            onPress={() => {
              navigate(WEBROUTES.UPI_PAYMENT_OPTIONS_SCREEN);
            }}
          >
            <Text style={styles.cancel}>{Strings.CHOOSE_ANOTHER_OPTION}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  listHeader: {
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    color: colors.zonoWhite.color,
  },
  listTitle: {
    fontSize: 14,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    lineHeight: 18,
  },
  listIcon: {
    backgroundColor: colors.lightvioletLineargradient.secondcolor,
    borderRadius: 50,
  },
  cancel: {
    fontSize: 16,
    ...fontConfig.default.mulishBold,
    color: colors.zonoGreen.color,
    alignSelf: 'center',
    paddingBottom: hp(4),
  },
  approve: {
    ...fontConfig.default.circularStdRegular,
    color: colors.lightGrey.color,
    fontSize: 12,
    marginTop: hp(2),
    textAlign: 'center',
    marginRight: wp(5),
    marginLeft: wp(5),
  },
  warningBack: {
    marginTop: hp(2),
  },
  status: {
    fontSize: 20,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    paddingLeft: 10,
  },
  completeMessageAmount: {
    fontSize: 17,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    paddingLeft: 10,
    textAlign: 'center',
    marginTop: hp(5),
    marginRight: wp(4),
    marginLeft: wp(4),
  },
  completeMessage: {
    fontSize: 15,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    paddingLeft: 10,
    alignSelf: 'center',
  },
  centerAlign: { alignItems: 'center', marginBottom: hp(10), marginTop: hp(2) },
  container: { justifyContent: 'space-around', flex: 1, width: wp(90) },
  topText: { alignItems: 'center' },
});
