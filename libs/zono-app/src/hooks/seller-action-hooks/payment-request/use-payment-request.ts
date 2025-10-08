import { useCallback, useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  PaymentMethodType,
  useGetAccountsMutation,
  Invoice,
  getCurrentChannel,
  dispatch,
  showToast,
  ErrorVariants,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { usePublishMessage } from '@zonofi/chats-common';
import { ZONOAPPROUTES } from '../../../constants';
import { Strings } from '../../../locales';
import { i18nService } from '@zonofi/i18n';

export const usePaymentRequest = (invoiceData: Invoice[] = []) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const { publishBotMessage } = usePublishMessage();
  const navigation = useNavigation();

  const [state, setState] = useState({
    amount: '',
    notes: '',
  });
  const [paymentMethodData, setPaymentMethodData] = useState<
    PaymentMethodType[]
  >([]);
  const [selectedMethods, setSelectedMethods] = useState<
    Record<string, string | null>
  >({});
  const [publishMessageLoading, setPublishMessageLoading] =
    useState<boolean>(false);

  useEffect(() => {
    if (!isEmpty(invoiceData)) {
      const totalInvoiceAmount = invoiceData?.reduce((total, item) => {
        return total + (item?.invoiceAmount - item?.paidAmount);
      }, 0);
      setState((prev) => ({ ...prev, amount: String(totalInvoiceAmount) }));
    }
  }, [invoiceData]);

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
  }, [getAccountsRes.data, getAccountsRes.isSuccess]);

  const onChangeText = (key: keyof typeof state, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const onPaymentMethodPress = (item: PaymentMethodType) => {
    setSelectedMethods((prev) => ({
      ...prev,
      [item.type]: prev[item.type] === item.id ? null : item.id,
    }));
  };

  const onSuccess = () => {
    setPublishMessageLoading(false);
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN as never);
    dispatch(updateAllSelectedItem({}));
    setTimeout(() => {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.PAYMENT_SENT_SUCCESSFULLY,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    }, 100);
  };

  const onError = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
    setPublishMessageLoading(false);
  };

  const getUpiDetails = (id: string) => {
    const item = getAccountsRes?.data?.upiAccounts?.find((x) => x?.id === id);
    return {
      upiId: item?.upiId,
      upiName: item?.upiAccountHolderName,
      qrCodeUrl: item?.qrCodeUrl ?? '',
    };
  };

  const getBankDetails = (id: string) => {
    const item = getAccountsRes?.data?.bankAccounts?.find((x) => x?.id === id);
    return {
      accountNumber: item?.accountNumber,
      accountHolderName: item?.accountHolderName,
      ifscCode: item?.ifscCode,
      bankName: item?.bankName,
    };
  };

  const preparePaymentRequestData = () => {
    const sentPaymentRequestPayload =
      invoiceData?.map((item) => ({
        amount: item?.invoiceAmount - item?.paidAmount,
        inviteId: item?.inviteId,
        invoiceId: item?.id,
        docNumber: item?.docNumber,
        invoiceDate: item?.invoiceDate,
      })) ?? [];

    const sortedPaymentRequestPayload = sentPaymentRequestPayload
      .sort((a, b) => {
        const dateA = moment(a?.invoiceDate);
        const dateB = moment(b?.invoiceDate);
        return dateB.diff(dateA);
      })
      .map((item) => ({
        ...item,
        invoiceDate: moment(item?.invoiceDate).format('Do MMM YYYY'),
      }));

    return {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: {
        id: currentChannel?.customerId || uuidv4(),
      },
      ...(currentChannel?.id ? { channelId: currentChannel?.id } : {}),
      ...(currentChannel?.customerId
        ? { inviteId: currentChannel?.customerId }
        : {}),
      workspaceId: workspaceId,
      text: 'Payment Request',
      sendPaymentRequest: {
        invoiceList: sortedPaymentRequestPayload,
        ...(!isEmpty(selectedMethods?.upi)
          ? { upiAccount: getUpiDetails(String(selectedMethods?.upi)) }
          : {}),
        ...(!isEmpty(selectedMethods?.bank)
          ? { bankAccount: getBankDetails(String(selectedMethods?.bank)) }
          : {}),
        amount: i18nService.convertToMinorCurrency(Number(state.amount)),
        note: state.notes,
      },
    };
  };

  const onSendPaymentRequest = () => {
    if (!currentChannel?.isLockedCustomer) {
      setPublishMessageLoading(true);
      const data = preparePaymentRequestData();
      publishBotMessage(workspaceId, data, onSuccess, onError);
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.X_LOCKED.replace(
            'X',
            currentChannel?.channelName ?? Strings.CUSTOMER
          ),
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  return {
    state,
    paymentMethodData,
    selectedMethods,
    publishMessageLoading,
    paymentMethodLoading: getAccountsRes?.isLoading,
    onChangeText,
    onPaymentMethodPress,
    onSendPaymentRequest,
    isDisabled:
      state.amount.trim() === '' ||
      Object.keys(selectedMethods).length === 0 ||
      Object.values(selectedMethods).every((val) => val === null),
  };
};
