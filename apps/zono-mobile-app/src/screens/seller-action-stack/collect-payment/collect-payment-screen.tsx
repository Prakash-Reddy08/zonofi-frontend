import React, { FC } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  SVGS,
  GradientButton,
  PaymentDocumentView,
  ParsedDataView,
  EditPaymentDataModal,
  useCollectPaymentDetails,
  CollectPaymentModal,
  DualButtonRow,
  ScreenWrapper,
} from '@zonofi/zono-app';
import { isNull } from 'lodash';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const {
    fileSource = '',
    contentType = '',
    paymentId = '',
  } = route?.params ?? {};

  const {
    editPaymentDataModalRef,
    selectedPaymentMode,
    uploadedFiles,
    parsedData,
    isLoading,
    handleSave,
    backdropPress,
    onBackPress,
    onSendConfirmation,
    onSelectedPaymentMode,
    parseImage,
    paymentModeList,
    setUploadedFiles,
    channelName,
    createPaymentTransactionLoading,
    collectPaymentModalRef,
    handleUploadPic,
    parsedSuccess,
    onAcceptPress,
    acceptLoader,
    onRejectPress,
    rejectLoader,
  } = useCollectPaymentDetails(fileSource, contentType, paymentId);

  const documentActions = paymentId
    ? [
        {
          icon: <SVGS.FirmEdit />,
          label: Strings.EDIT,
          onPress: () => editPaymentDataModalRef.current?.present(),
          style: [globalStyles.mT4],
          textStyle: [globalStyles.mL2],
          disable: isLoading,
        },
      ]
    : [
        ...(parsedSuccess
          ? [
              {
                icon: <SVGS.FirmEdit />,
                label: Strings.EDIT,
                onPress: () => editPaymentDataModalRef.current?.present(),
                style: [globalStyles.mT4, globalStyles.mB20],
                textStyle: [globalStyles.mL2],
                disable: isLoading,
              },
            ]
          : []),
        {
          icon: (
            <Icon
              type={'ionicon'}
              name={'reload'}
              size={17}
              color={colors['lightTheme'].brandiesBlue}
            />
          ),
          label: Strings.REPHRASE_IMAGE,
          onPress: parseImage,
          style: [globalStyles.mL4, globalStyles.mB20],
          textStyle: [globalStyles.mL6],
          disable: isLoading,
        },
        {
          icon: <SVGS.FirmEdit />,
          label: Strings.UPLOAD_IMAGE,
          onPress: () => collectPaymentModalRef?.current?.present(),
          style: [],
          textStyle: [globalStyles.mL2],
          disable: isLoading,
        },
      ];

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={
          paymentId ? Strings.REVIEW_PAYMENT : Strings.COLLECT_PAYMENT
        }
        onCrossPress={onBackPress}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />

      <View style={[globalStyles.flex1, globalStyles.m16]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[globalStyles.pB80]}
        >
          {!paymentId && (
            <PaymentDocumentView
              uploadedFiles={uploadedFiles}
              onRemoveFile={() => {
                setUploadedFiles(null);
                collectPaymentModalRef.current?.present();
              }}
            />
          )}

          <ParsedDataView
            parsedData={parsedData}
            docActions={documentActions}
            loading={isLoading}
            parsedSuccess={parsedSuccess}
            needTopSpace={!paymentId}
          />
        </ScrollView>
      </View>
      {parsedSuccess && (
        <View
          style={[
            globalStyles.pH16,
            globalStyles.posBottom0,
            !paymentId && globalStyles.posAbsolute,
            !paymentId && globalStyles.posLeft16,
            !paymentId && globalStyles.posRight16,
          ]}
        >
          {paymentId ? (
            <DualButtonRow
              leftButtonText={Strings.REJECT}
              leftOnPress={onRejectPress}
              leftButtonLoader={rejectLoader}
              rightButtonText={Strings.ACCEPT_}
              rightOnPress={onAcceptPress}
              rightButtonLoader={acceptLoader}
            />
          ) : (
            <GradientButton
              onPress={onSendConfirmation}
              text={Strings.SEND_FOR_CONFIRM}
              gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
              disabled={isLoading || isNull(uploadedFiles)}
              isLoading={createPaymentTransactionLoading}
            />
          )}
        </View>
      )}

      <CollectPaymentModal
        ref={collectPaymentModalRef}
        onClose={() => {
          if (isNull(uploadedFiles)) {
            navigation.goBack();
          }
          collectPaymentModalRef.current?.close();
        }}
        onUploadPic={handleUploadPic}
      />
      <EditPaymentDataModal
        ref={editPaymentDataModalRef}
        onLeftTextPress={backdropPress}
        onBackdropPress={backdropPress}
        paymentEditableData={parsedData}
        paymentModeList={paymentModeList}
        onSave={handleSave}
        selectedPaymentMode={selectedPaymentMode}
        //@ts-ignore
        onSelectedPaymentMode={onSelectedPaymentMode}
      />
    </ScreenWrapper>
  );
};
