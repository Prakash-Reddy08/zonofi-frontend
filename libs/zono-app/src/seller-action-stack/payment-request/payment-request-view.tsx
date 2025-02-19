import React from 'react';
import { ScrollView, View } from 'react-native';
import { Invoice } from '@zonofi/seller-rtk-store';
import { PaymentDetailSection } from './payment-detail-section';
import { isEmpty } from 'lodash';
import { QRCodeList } from './qr-code-list';
import { AnimatedTextInput, GradientButton, Text } from '../../common';
import { globalStyles, colors } from '../../styles';
import { Strings } from '../../locales';
import { InputKeyboardType } from '../../types';
import { formatToIndianCurrency } from '../../helpers';
import { usePaymentRequest } from '../../hooks';
import { QRManageSelectionModal } from './qa-manage-modal';
interface PaymentRequestViewProps {
  navigation: any;
  onAddNewQRPress?: () => void;
  allItems?: Invoice[];
  screen?: string;
}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  navigation,
  onAddNewQRPress,
  allItems,
  screen,
}) => {
  const {
    QRcodeData,
    invoiceState,
    noteState,
    setNoteState,
    loader,
    handleSelect,
    onQrRemovePress,
    onDefaultPress,
    invoiceAmountRef,
    onChangeText,
    validationRules,
    invoiceErrorMessage,
    noteRef,
    scrollViewRef,
    onManagePress,
    fetchPaymentQRListResponse,
    onSendPaymentRequest,
    QRManageModalRef,
    onEditQrPress,
    deleteQrFileResponse,
    uploadDocumentResponse,
  } = usePaymentRequest(allItems, screen);

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pT16, globalStyles.pB80]}
      >
        <View style={[globalStyles.pH12]}>
          <PaymentDetailSection
            title={Strings.PAYMENT_DETAILS}
            subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
          />

          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              globalStyles.mB28,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <AnimatedTextInput
              ref={invoiceAmountRef}
              value={formatToIndianCurrency(String(invoiceState))}
              label={` ${Strings.INVOICE_PAYMENT_AMOUNT} `}
              onChangeText={onChangeText}
              prefix={Strings.RUPEE_SIGN}
              maxLength={16}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB30,
                globalStyles.alignSelfCenter,
                globalStyles.height50,
              ]}
              textInputheight={50}
              validationRules={validationRules}
              prefixTextStyle={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].textPrimary },
              ]}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              checkFocus={false}
              keyboardType={InputKeyboardType.NUMBER}
            />
            {invoiceErrorMessage && (
              <Text
                style={[
                  { color: colors['lightTheme'].danger },
                  globalStyles.ttHovesMedium14,
                ]}
              >
                {invoiceErrorMessage}
              </Text>
            )}

            <AnimatedTextInput
              ref={noteRef}
              value={noteState}
              label={` ${Strings.NOTE} `}
              onChangeText={(text) => {
                setNoteState(text);
              }}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB4,
                globalStyles.alignSelfCenter,
                globalStyles.height140,
              ]}
              textInputheight={140}
              multiline={true}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
            />
          </View>

          <PaymentDetailSection
            title={Strings.PAYMENT_REQUEST_ON}
            subtitle={Strings.PAYMENT_REQUEST_ON_SUB_TEXT}
          />
        </View>

        <QRCodeList
          scrollViewRef={scrollViewRef}
          QRcodeData={QRcodeData}
          handleSelect={handleSelect}
          onAddNewQRPress={onAddNewQRPress}
          onManagePress={onManagePress}
          screen={screen}
          isloading={
            fetchPaymentQRListResponse.isLoading ||
            fetchPaymentQRListResponse.isFetching
          }
        />
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(invoiceState)}
          isLoading={loader}
        />
      </View>
      <QRManageSelectionModal
        ref={QRManageModalRef}
        onClosePress={() => {
          QRManageModalRef.current?.close();
        }}
        onRemovePress={onQrRemovePress}
        onEditPress={onEditQrPress}
        onDefaultPress={onDefaultPress}
        removeLoader={deleteQrFileResponse.isLoading}
        defaultLoader={uploadDocumentResponse.isLoading}
      />
    </View>
  );
};
