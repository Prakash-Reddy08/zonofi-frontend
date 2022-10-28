/* eslint-disable-next-line */
import {
  Button,
  fontConfig,
  Z_SVGS,
  colors,
} from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { BankDetails } from '../bank-details/bank-details';
import {
  getCustomerInvoiceItemData,
  useGetAccountDetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
} from '@zonofi/zono-money-helpers';
import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { EmptyCheckWrapper } from '@zonofi/shared';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { useSelector } from 'react-redux';
import { useAppSelector } from '@zonofi/seller-utilities';
/* eslint-disable-next-line */
export interface UserAccountDetailsProps {}

export const UserAccountDetails: React.FC<UserAccountDetailsProps> = () => {
  const svgList = [
    { svg: Z_SVGS.GooglePay, height: hvp(25), width: wvp(27) },
    { svg: Z_SVGS.PhonePeLogo, height: hvp(26), width: wvp(26) },
    { svg: Z_SVGS.PaytmLogo, height: hvp(28), width: wvp(51) },
    { svg: Z_SVGS.BhimUpi, height: hvp(30), width: wvp(20) },
  ];
  const [request, response] = useGetAccountDetailsMutation();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  useEffect(() => {
    if (customerItem.inviteId) {
      request({
        inviteId: customerItem.inviteId,
      });
    }
  }, [customerItem]);
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerRefObject>(null);

  useEffect(() => {
    if (response?.isLoading) {
      ref1.current?.hide();
      ref2.current?.hide();
    } else {
      setTimeout(() => {
        ref1.current?.show();
        ref2.current?.show();
      }, 800);
    }
  }, [response?.isLoading]);

  return (
    <>
      {response.isLoading ? (
        <LoadingSpinner />
      ) : (
        <EmptyCheckWrapper
          check={_.isEmpty(response?.data)}
          text={Strings.NO_CUSTOMERS}
          Component={
            <View style={{ marginHorizontal: wp(3) }}>
              <View style={styles.center}>
                <ShimmerView
                  ref={ref2}
                  width={wp(28)}
                  shimmerStyle={styles.shimmer}
                >
                  <Image
                    source={{
                      uri: response?.data?.qrCode,
                      width: wp(28),
                      height: hp(16),
                    }}
                    style={styles.qrCode}
                    resizeMode={'contain'}
                  />
                </ShimmerView>
                <View style={styles.padding}>
                  <View style={styles.accountHolder}>
                    <ShimmerText
                      ref={ref1}
                      textStyle={styles.text}
                      width={wp(40)}
                      text={response?.data?.virtualVpaId ?? '-'}
                    />
                    <View style={styles.iconBackground}>
                      <Icon
                        name="check"
                        type="feather"
                        size={11}
                        color={colors.white.color}
                      />
                    </View>
                  </View>
                  <View style={styles.svgs}>
                    {svgList.map((SVG, index) => (
                      <View key={index}>
                        <SVG.svg
                          //@ts-ignore
                          height={SVG.height}
                          width={SVG.width}
                        />
                      </View>
                    ))}
                  </View>
                  <Button
                    variant={'plain'}
                    text={Strings.SHARE_QR_CODE}
                    style={styles.button}
                    textStyle={styles.buttonText}
                  />
                </View>
              </View>
              <Divider style={styles.divider} />
              <BankDetails
                accountName={response?.data?.vAccountId}
                accountNumber={response?.data?.accountNumber}
                ifsc={response?.data?.ifsc}
              />
            </View>
          }
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  svgs: {
    flexDirection: 'row',
    marginVertical: hp(2),
    alignSelf: 'center',
    width: wp(42),
    justifyContent: 'space-between',
  },
  center: {
    alignItems: 'center',
    marginTop: hp(3),
    flexDirection: 'row',
  },
  qrCode: {
    marginBottom: hp(1),
    marginLeft: wp(2),
    marginRight: wp(1),
  },
  text: {
    ...fontConfig.default.medium,
    color: colors.white.color,
    fontSize: 16,
  },
  iconBackground: {
    height: 16,
    width: 16,
    borderRadius: 8,
    backgroundColor: colors.munsellGreen.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: wp(1.8),
    borderColor: colors.munsellGreen.secondary,
    borderWidth: 1,
  },
  accountHolder: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: colors.babyBlueEyes.opacity20,
    marginBottom: hp(1.5),
  },
  buttonText: {
    ...fontConfig.default.medium,
    letterSpacing: 1.2,
    fontSize: 12,
    textAlign: 'center',
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.chalestonGreen.secondary,
    marginHorizontal: wp(2.2),
    height: 2,
    marginVertical: hp(1.5),
  },
  shimmer: {
    height: hp(16),
    marginBottom: hp(1),
    marginLeft: wp(2),
    marginRight: wp(1),
  },
  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(80),
  },
  emptyText: { color: colors.white.color },
  padding: { paddingLeft: wp(4) },
});
