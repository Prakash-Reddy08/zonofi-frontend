import { UPI } from '@zonofi/zono-money-payment-stack';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ItemUpiOptions } from '@zonofi/zono-money-vendor-stack';
import { UpiOptionsWeb } from '../upi-options-web/upi-options-web';
import {
  BrowserType,
  ErrorVariants,
  getBrowserType,
  isWeb,
  PaymentProvider,
  SelectedUPIApp,
  Strings,
  UPIValidate,
  UrlParamKeys,
  valueRequired,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  Button,
  ButtonVariants,
  colors,
  FloatingLabelInput,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import {
  getCustomerInvite,
  getPaymentDetails,
  showToast,
  store,
  updateSelectedUPIApp,
  useCreateCFOrderMutation,
  useCreatePaymentMutation,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/zono-money-store';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface UpiOptionsProps {
  data: [UPI[]];
  upiId: string | undefined;
  onPress: (id: string) => void;
  navigate: (
    route: 'qr' | 'timer',
    params: { paymentRequestId: string }
  ) => void;
}

export const UpiOptions: React.FC<UpiOptionsProps> = ({
  data,
  upiId,
  onPress,
  navigate,
}) => {
  const [openForm, setOpenForm] = React.useState(false);
  const customerInviteData = getCustomerInvite(store.getState());
  const paymentData = useSelector((state) =>
    getPaymentDetails(store.getState())
  );

  const [createPayment, createPaymentResponse] =
    useCreatePaymentWithOutTokenMutation();
  const [createCFOrder, createCFOrderResponse] = useCreateCFOrderMutation();
  const [upiID, setUPIID] = useState('');
  const dispatch = useDispatch();
  const browserType = isWeb() ? getBrowserType() : '';

  const InitiatePayment = () => {
    if (customerInviteData && customerInviteData?.buyer) {
      createPayment({
        CreatePaymentRequest: {
          sellerWorkspaceId: customerInviteData?.seller?.workspaceId,
          inviteId: customerInviteData?.inviteId,
          amountPaid: paymentData?.amountToPay,
          currencyCode: 'INR',
          paymentProvider: PaymentProvider.CASHFREE,
        },
      });
    }
  };

  useEffect(() => {
    if (
      createPaymentResponse?.isSuccess &&
      createPaymentResponse?.data &&
      createPaymentResponse?.data?.orderToken
    ) {
      createCFOrder({
        order_token: createPaymentResponse?.data?.orderToken!,
        payment_method: {
          upi: {
            channel: 'collect',
            upi_id: upiID,
          },
        },
      });
    } else if (createPaymentResponse.isError && createPaymentResponse?.error)
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createPaymentResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
  }, [createPaymentResponse]);

  useEffect(() => {
    if (
      createCFOrderResponse.isSuccess &&
      createCFOrderResponse?.data &&
      createPaymentResponse?.data?.paymentRequestId
    ) {
      navigate('timer', {
        paymentRequestId: createPaymentResponse.data.paymentRequestId,
      });
    } else if (createCFOrderResponse.isError && createCFOrderResponse?.error)
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createCFOrderResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
  }, [createCFOrderResponse]);
  return (
    <React.Fragment>
      {!_.isEmpty(data[0]) ? (
        data?.map((upi, index) => {
          return (
            <View
              key={index}
              style={{
                flexDirection: 'row',
              }}
            >
              {upi?.map((item) => {
                return (
                  <ItemUpiOptions
                    iconUri={item.icon}
                    id={item.id}
                    name={item.displayName}
                    onPress={(id) => {
                      onPress(id), setOpenForm(false);
                    }}
                  />
                );
              })}
              {index === data.length - 1 && (
                <ItemUpiOptions
                  isSVG={true}
                  iconUri={SVGS.UpiIcon}
                  id={''}
                  name={'Others'}
                  onPress={() => {
                    setOpenForm(!openForm);
                  }}
                />
              )}
            </View>
          );
        })
      ) : isWeb() ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {browserType === BrowserType.MOBILE && (
            <UpiOptionsWeb upiId={upiId} />
          )}
          <ItemUpiOptions
            isSVG={true}
            iconUri={SVGS.UpiIcon}
            id={''}
            name={'Others'}
            onPress={() => {
              setOpenForm(!openForm);
              dispatch(updateSelectedUPIApp(SelectedUPIApp.OTHERS));
            }}
          />
        </View>
      ) : (
        <ItemUpiOptions
          isSVG={true}
          iconUri={SVGS.UpiIcon}
          id={''}
          name={'Others'}
          onPress={() => {
            setOpenForm(!openForm);
            dispatch(updateSelectedUPIApp(SelectedUPIApp.OTHERS));
          }}
        />
      )}
      {openForm && (
        <View>
          <View style={styles.HDivder} />
          <Text style={styles.formHeadingStyle}>{Strings.ENTER_YOUR_UPI}</Text>
          <FloatingLabelInput
            mode={'flat'}
            label={Strings.ENTER_YOUR_UPI}
            initialValue={''}
            outlineColor={colors.darkGreyBorderColor.color}
            validationRules={[valueRequired, UPIValidate]}
            placeholder={Strings.UPI_PLACE_HOLDER}
            onChangeText={(value) => {
              setUPIID(value);
            }}
            labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          />
          <Button
            variant={ButtonVariants.gradient_filled_action}
            text={Strings.PAY_WITH_UPI}
            onPress={InitiatePayment}
            gradientColors={[
              colors.teritiaryButtonBackgroundColor.firstcolor,
              colors.teritiaryButtonBackgroundColor.secondcolor,
            ]}
          />
        </View>
      )}
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  formHeadingStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.zonoWhite.color,
    paddingVertical: hp(1),
  },
  HDivder: {
    height: 2,
    width: '100%',
    backgroundColor: colors.cardBackgrounds.darkerGrey,
    marginTop: hp(2),
  },
});
