import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { AnimatedTextInput, EmptyStateView, Text } from '../../../common';
import { Strings } from '../../../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../../../types';
import { amountValidate, valueRequired } from '@zonofi/common';
import {
  getWorkspaceId,
  useAppSelector,
  useGetAccountsMutation,
  PaymentMethodType,
} from '@zonofi/seller-rtk-store';
import { SectionHeader } from './payment-section-header';
import { SVGS } from '../../../assets';
import { useFocusEffect } from '@react-navigation/native';
import { PaymentMethodCard } from './payment-method-card';

interface PaymentRequestViewProps {}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = () => {
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const [paymentMethodData, setPaymentMethodData] = useState<
    PaymentMethodType[]
  >([]);

  const inputFields = [
    {
      key: 'amount',
      ref: invoiceAmountRef,
      value: '',
      label: ` ${Strings.AMOUNT} `,
      prefix: Strings.RUPEE_SIGN,
      maxLength: 16,
      placeholder: Strings.ENTER_AMOUNT,
      onChangeText: () => {},
      textInputheight: 50,
      keyboardType: InputKeyboardType.NUMBER,
      validationRules: [valueRequired, amountValidate],
      prefixTextStyle: [
        globalStyles.ttHovesMedium16,
        { color: colors['lightTheme'].textPrimary },
      ],
      checkFocus: false,
      displayError: true,
      displayErrorTop: globalStyles.mT2,
      errorTextStyle: [
        globalStyles.ttHovesMedium14,
        globalStyles.textAlignLeft,
        { color: colors['lightTheme'].danger },
      ],
      containerStyleAdditions: [globalStyles.mB30, globalStyles.height50],
    },
    {
      key: 'note',
      ref: noteRef,
      value: '',
      label: ` ${Strings.NOTE} `,
      placeholder: Strings.ENTER_MESSAGE,
      onChangeText: () => {},
      textInputheight: 70,
      keyboardType: InputKeyboardType.EMAIL,
      multiline: true,
      containerStyleAdditions: [globalStyles.mB4, globalStyles.height72],
    },
  ];

  useFocusEffect(
    useCallback(() => {
      getAccountsReq({
        params: { sellerWorkspaceId: workspaceId, workspaceId },
      });
    }, [])
  );

  useEffect(() => {
    if (getAccountsRes.isSuccess && getAccountsRes.data) {
      const { upiAccounts = [], bankAccounts = [] } = getAccountsRes.data;
      const newPaymentData: PaymentMethodType[] = [
        ...upiAccounts.map((upiData) => ({ ...upiData, type: 'upi' as const })),
        ...bankAccounts.map((bankData) => ({
          ...bankData,
          type: 'bank' as const,
        })),
      ];

      setPaymentMethodData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(newPaymentData)
          ? newPaymentData
          : prev
      );
    }
  }, [getAccountsRes]);

  return (
    <View style={[globalStyles.flex1, globalStyles.pV12, globalStyles.pH16]}>
      <SectionHeader
        title={Strings.AMOUNT_TO_BE_RECEIVED}
        subtitle={Strings.ENTER_AMOUNT_RECEIVED}
      />

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {inputFields.map((field) => (
          <AnimatedTextInput
            key={field.key}
            ref={field.ref}
            value={field.value}
            label={field.label}
            onChangeText={field.onChangeText}
            prefix={field.prefix}
            maxLength={field.maxLength}
            containerStyle={[
              globalStyles.width100,
              globalStyles.alignSelfCenter,
              ...(field.containerStyleAdditions || []),
            ]}
            validationRules={field.validationRules}
            placeholder={field.placeholder}
            placeholderTextColor={colors['lightTheme'].mistGray}
            textInputheight={field.textInputheight}
            prefixTextStyle={field.prefixTextStyle}
            labelText={globalStyles.ttHovesMedium14.fontFamily}
            bordercolor={colors['lightTheme'].dimGray}
            labeltextColor={colors['lightTheme'].dimGray}
            textFontStyle={globalStyles.ttHovesMedium16}
            checkFocus={field.checkFocus}
            keyboardType={field.keyboardType}
            displayError={field.displayError}
            displayErrorTop={field.displayErrorTop}
            errorTextStyle={field.errorTextStyle}
            multiline={field.multiline}
          />
        ))}
      </View>

      <View style={[globalStyles.mV12]}>
        <SectionHeader
          title={Strings.RECEIVE_PAYMENT_TO}
          subtitle={Strings.RECEIVE_FUNDS}
        />
      </View>

      <View
        style={[
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.pH16, globalStyles.pT16]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.UPI_AND_BANK}
          </Text>
          <View
            style={[
              globalStyles.p8,
              globalStyles.flexRowAlCenter,
              globalStyles.mV12,
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            <SVGS.InfoIcon width={16} height={16} />
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.mL5,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.SELECT_ONLY_ONE_UPI_BANK}
            </Text>
          </View>
        </View>

        <FlatList
          data={paymentMethodData}
          renderItem={({ item, index }) => {
            return (
              <PaymentMethodCard
                item={item}
                isLast={index === paymentMethodData?.length - 1}
                onPress={() => {}}
              />
            );
          }}
          keyExtractor={(item) => item?.id?.toString()}
          ListEmptyComponent={() => (
            <EmptyStateView
              headerText={Strings.NO_UPI_OR_BANK}
              icon={<SVGS.NoProduct />}
              containerStyle={[globalStyles.mH16]}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[globalStyles.pB10]}
        />
      </View>
    </View>
  );
};
