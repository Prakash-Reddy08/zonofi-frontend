import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  CollectMediaItem,
  ParsedPaymentDetails,
  PaymentFieldKeys,
  PaymentFieldState,
  PaymentMediaDetails,
  PaymentModeType,
  QuickLinksStackNavProps,
  ScreenWrapper,
  defaultPaymentDetails,
  formatToIndianCurrency,
  paymentTypeFields,
  colors,
  globalStyles,
  Strings,
  TopHeader,
  useGetPaymentDetails,
  CollectPaymentModalGroup,
  CollectPaymentModalRef,
  MoreOptionTootlip,
  SVGS,
  MoreOptionToolTipItem,
  PaymentFooterDualButton,
  sanitizeValue,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { camelCase, isEmpty, startCase } from 'lodash';
import {
  ChannelDetails,
  PaymentActionMessage,
  getCurrentChannel,
  getSelectedMessage,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
  useConfirmPaymentTransactionMutation,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/chats-common';

export const PaymentDetailsScreen: React.FC<
  QuickLinksStackNavProps<'PaymentDetailsScreen'>
> = ({ navigation, route }) => {
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);
  const { response: paymentDetailsResponse } = useGetPaymentDetails({
    paymentId: route.params?.id,
  });
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const {
    id: channelId,
    customerId,
    sellerWorkspaceId,
    customerInfo,
  } = channel;
  const { id: userId } = userData || {};
  const workspaceId = getWorkspaceId(store.getState());

  const [confirmPaymentTransactionAPI, confirmPaymentTransactionAPIResponse] =
    useConfirmPaymentTransactionMutation();
  const { publishBotMessage } = usePublishMessage();
  const { envelope } = useAppSelector(getSelectedMessage) || {};
  const { timetoken, message } = envelope || {};
  const { _id: messageId } = message || {};
  const pubnub = usePubNub();

  const [mappedPaymentDetails, setMappedPaymentDetails] = useState<
    PaymentFieldState[]
  >([]);
  const [paymentMediaFiles, setPaymentMediaFiles] = useState<
    CollectMediaItem[]
  >([]);
  const [selectedFile, setSelectedFile] = useState<CollectMediaItem>();
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [paymentType, setPaymentType] = useState<string>('');
  const [rejectLoader, setRejectLoader] = useState(false);

  useEffect(() => {
    if (confirmPaymentTransactionAPIResponse.isSuccess) {
      collectPaymentModalRef?.current?.viewSuccessModal();
    }
  }, [confirmPaymentTransactionAPIResponse]);

  const getPaymentDetailsData = () => {
    if (!paymentDetailsResponse.data) return [];
    if (paymentDetailsResponse.data?.files?.length) {
      setPaymentMediaFiles(
        paymentDetailsResponse.data.files.map((file) => ({
          id: Math.ceil(Math.random() * 1000),
          path: file.url,
          name: file.fileName,
          mime: 'image/jpeg',
        }))
      );
    }

    const modeKey = Object.keys(PaymentModeType).find(
      (key) => key === paymentDetailsResponse.data?.paymentMode.toUpperCase()
    ) as keyof typeof PaymentModeType;
    const mode = PaymentModeType[modeKey];

    const allFields = [
      ...defaultPaymentDetails,
      ...(paymentTypeFields[mode] || []),
    ];

    const mappedPaymentDetails = allFields.map((field) => {
      const responseKey = paymentDetailsResponse.data
        ? Object.keys(paymentDetailsResponse.data).find(
            (key) => key.toLowerCase() === field.key.toLowerCase()
          )
        : undefined;

      let value = responseKey
        ? paymentDetailsResponse.data?.[
            responseKey as keyof typeof paymentDetailsResponse.data
          ]
        : 'N/A';

      switch (field.key) {
        case PaymentFieldKeys.PAYMENT_MODE:
          value = String(mode);
          break;
        case PaymentFieldKeys.AMOUNT_PAID:
          value = `${Strings.RUPEE_SIGN} ${formatToIndianCurrency(
            String(value)
          )}`;
          break;
        case PaymentFieldKeys.PAYMENT_TYPE:
          setPaymentType(value);
          break;
      }

      return {
        ...field,
        value: value != null ? String(value) : 'N/A',
      };
    });

    setMappedPaymentDetails(mappedPaymentDetails);
  };

  useEffect(() => {
    if (paymentDetailsResponse.isSuccess && paymentDetailsResponse.data) {
      getPaymentDetailsData();
    }
  }, [paymentDetailsResponse]);

  const moreOptionActionItems: MoreOptionToolTipItem[] = useMemo(
    () => [
      {
        text: 'Edit',
        onPress: () => {},
        icon: <SVGS.EditBlack />,
      },
    ],
    []
  );

  const onViewImagePress = useCallback(() => {
    if (selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(selectedFile);
    }
  }, [selectedFile]);

  const createPaymentPayload = (paymentDetails: Record<string, string>) => {
    const amountPaid = Number(
      String(paymentDetails?.amountPaid).replace(/[^0-9.]/g, '')
    );

    const getPaymentModeKey = (value: string) => {
      const entry = Object.entries(PaymentModeType).find(
        ([key, val]) => val === value
      );
      return entry ? entry[0] : value;
    };

    const paymentModeKey = getPaymentModeKey(
      String(paymentDetails?.paymentMode)
    );

    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId || '',
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: paymentDetails?.paymentDate,
      amountPaid: amountPaid,
      allocatedAmount: amountPaid,
      currencyCode: 'INR',
      paymentMode: paymentModeKey,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentType,
      narration: sanitizeValue(paymentDetails?.narration),
      doctype: 'PYMNT',
      invoices: [],
    };

    return payload;
  };

  const onAcceptPress = () => {
    const paymentDetailsObject = mappedPaymentDetails.reduce((acc, current) => {
      acc[current.key] = current.value ?? '';
      return acc;
    }, {} as Record<string, string>);

    const payload = createPaymentPayload(paymentDetailsObject);
    confirmPaymentTransactionAPI(payload);
  };

  const onRejectPress = async () => {
    setRejectLoader(true);
    const botMsgData: PaymentActionMessage = {
      type: 'reject',
      intent: 'payment',
      conversation: { id: customerId || '' },
      channelId: channelId || '',
      inviteId: customerId || '',
      workspaceId,
      text: 'Reject Payment',
      paymentId: String(route.params?.id),
    };
    const onSuccess = () => {
      pubnub.addMessageAction({
        channel: channelId,
        messageTimetoken: timetoken as string,
        action: {
          type: 'rejectPayment',
          value: messageId || '',
        },
      });
      setRejectLoader(false);
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    };

    const onError = () => {
      setRejectLoader(false);
    };

    await publishBotMessage(
      sellerWorkspaceId || workspaceId,
      botMsgData,
      onSuccess,
      onError
    );
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.PAYMENT_DETAILS))}
        subHeaderText={
          selectedPrincipal?.spaceName || userData?.firstName || '-'
        }
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        onMenuOptionClick={() => setMoreOptionsOpen((prev) => !prev)}
      />

      <ScrollView
        contentContainerStyle={[globalStyles.pB50, globalStyles.flex1]}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.flex1]}
      >
        <View style={[globalStyles.p16]}>
          {/* PAYMENT MEDIA DETAILS */}
          {!isEmpty(paymentMediaFiles) && (
            <PaymentMediaDetails
              isLoading={
                paymentDetailsResponse.isFetching ||
                paymentDetailsResponse.isLoading
              }
              paymentMediaFiles={paymentMediaFiles}
              onMediaThreeDotPress={(item) => {
                setSelectedFile(item);
                collectPaymentModalRef.current?.filesThreeDotModal();
              }}
            />
          )}

          {/* PARSED PAYMENT DETAILS */}
          <ParsedPaymentDetails
            isLoading={
              paymentDetailsResponse.isFetching ||
              paymentDetailsResponse.isLoading
            }
            paymentDetails={mappedPaymentDetails}
          />
        </View>
        <PaymentFooterDualButton
          leftTitle={Strings.REJECT}
          rightTitle={Strings.ACCEPT_}
          onLeftPress={onRejectPress}
          onRightPress={onAcceptPress}
          rightLoader={confirmPaymentTransactionAPIResponse.isLoading}
          leftLoader={rejectLoader}
        />
      </ScrollView>
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
        top={50}
      />
      <CollectPaymentModalGroup
        ref={collectPaymentModalRef}
        onViewImagePress={onViewImagePress}
        showParseAction={false}
        showDeleteAction={false}
      />
    </ScreenWrapper>
  );
};
