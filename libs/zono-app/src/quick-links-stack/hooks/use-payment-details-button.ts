import { RefObject, useEffect, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/chats-common';
import {
  ChannelDetails,
  ErrorVariants,
  dispatch,
  showToast,
  useConfirmPaymentTransactionMutation,
} from '@zonofi/seller-rtk-store';
import {
  getCurrentChannel,
  getSelectedMessage,
  getWorkspaceId,
  getUserData,
  store,
} from '@zonofi/seller-rtk-store';
import { PaymentActionMessage } from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import {
  CollectPaymentModalRef,
  PaymentFieldState,
  PaymentModeType,
} from '../../types';
import { convertToISTDateTime, sanitizeValue } from '../../helpers';
import { ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';

interface usePaymentDetailsButtonProps {
  paymentDetails: PaymentFieldState[];
  paymentType: string;
  paymentId: string;
  collectPaymentModalRef: RefObject<CollectPaymentModalRef>;
  customer_Id?: string;
  type?: 'daybook' | 'thread';
}

export const usePaymentDetailsButton = ({
  paymentDetails,
  paymentType,
  paymentId,
  collectPaymentModalRef,
  customer_Id = '',
  type = 'thread',
}: usePaymentDetailsButtonProps) => {
  const pubnub = usePubNub();
  const { publishBotMessage } = usePublishMessage();
  const [confirmPaymentTransactionAPI, confirmPaymentTransactionAPIResponse] =
    useConfirmPaymentTransactionMutation();

  const navigation = useNavigation();
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const {
    id: channelId,
    customerId = '',
    sellerWorkspaceId = '',
    customerInfo,
  } = channel || {};
  const userData = getUserData(store.getState());
  const { id: userId } = userData || {};
  const workspaceId = getWorkspaceId(store.getState());
  const { envelope } = getSelectedMessage(store.getState()) || {};
  const { timetoken, message } = envelope || {};
  const { _id: messageId } = message || {};
  const [rejectLoader, setRejectLoader] = useState(false);

  useEffect(() => {
    if (confirmPaymentTransactionAPIResponse.isSuccess) {
      collectPaymentModalRef?.current?.viewSuccessModal(type);
    } else if (confirmPaymentTransactionAPIResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        }),
      );
    }
  }, [confirmPaymentTransactionAPIResponse]);

  const createPaymentPayload = (paymentDetails: Record<string, string>) => {
    const amountPaid = Number(
      String(paymentDetails?.amountPaid).replace(/[^0-9.]/g, ''),
    );

    const getPaymentModeKey = (value: string) => {
      const entry = Object.entries(PaymentModeType).find(
        ([key, val]) => val === value,
      );
      return entry ? entry[0] : value;
    };
    const paymentModeKey = getPaymentModeKey(
      String(paymentDetails?.paymentMode),
    );
    const paymentDate = convertToISTDateTime(
      String(paymentDetails?.paymentDate),
      String(paymentDetails?.paymentTime),
    );

    return {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId || '',
      inviteId: customerId ? String(customerId) : customer_Id,
      createdBy: userId,
      paymentDate: paymentDate,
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
  };

  const onAcceptPress = () => {
    const paymentDetailsObject = paymentDetails.reduce(
      (acc, current) => {
        acc[current.key] = current.value ?? '';
        return acc;
      },
      {} as Record<string, string>,
    );

    const payload = createPaymentPayload(paymentDetailsObject);
    confirmPaymentTransactionAPI(payload);
  };

  const onRejectPress = async () => {
    setRejectLoader(true);
    const botMsgData: PaymentActionMessage = {
      type: 'reject',
      intent: 'payment',
      conversation: { id: customerId },
      channelId: channelId || '',
      inviteId: customerId,
      workspaceId,
      text: Strings.REJECT_PAYMENT,
      paymentId: String(paymentId),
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
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        }),
      );
    };

    await publishBotMessage(
      sellerWorkspaceId || workspaceId,
      botMsgData,
      onSuccess,
      onError,
    );
  };

  return {
    onAcceptPress,
    onRejectPress,
    rejectLoader,
    acceptLoader: confirmPaymentTransactionAPIResponse.isLoading,
  };
};
