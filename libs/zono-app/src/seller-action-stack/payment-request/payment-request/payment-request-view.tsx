import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Strings, ZONOAPPROUTES } from '../../../constants';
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
} from '@zonofi/seller-rtk-store';
import { SectionHeader } from './payment-section-header';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { AmountInputSection } from './amount-input-section';
import { PaymentMethodsList } from './payment-methods-list';
import { GradientButton } from '../../../common';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { usePublishMessage } from '@zonofi/chats-common';
import { cleanCurrencyString } from '../../../helpers';

interface PaymentRequestViewProps {
  invoiceData?: Invoice[];
}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  invoiceData = [],
}) => {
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
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!isEmpty(invoiceData)) {
      const totalInvoiceAmount = invoiceData?.reduce((total, item) => {
        return total + item?.invoiceAmount;
      }, 0);
      setState(() => ({
        ...state,
        amount: String(totalInvoiceAmount),
      }));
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
  }, [getAccountsRes]);

  const onChangeText = (key: keyof typeof state, value: string) => {
    setState((prevState) => ({
      ...prevState,
      [key]: value,
    }));
  };

  const onPaymentMethodPress = (item: PaymentMethodType) => {
    setSelectedMethods((prev) => {
      const type = item.type;
      const currentSelectedId = prev[type];

      return {
        ...prev,
        [type]: currentSelectedId === item.id ? null : item.id,
      };
    });
  };

  const onSuccess = () => {
    setIsLoading(false);
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const onError = () => {
    setIsLoading(false);
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

  const onSendPaymentRequest = () => {
    if (!currentChannel?.isLockedCustomer) {
      setIsLoading(true);
      const sentPaymentRequestPayload =
        invoiceData?.map((item) => ({
          amount: item.invoiceAmount - item.paidAmount,
          inviteId: item.inviteId,
          invoiceId: item.id,
          docNumber: item.docNumber,
          invoiceDate: item.invoiceDate,
        })) ?? [];

      const sortedPaymentRequestPayload = sentPaymentRequestPayload
        .sort((a, b) => {
          const dateA = moment(a.invoiceDate);
          const dateB = moment(b.invoiceDate);
          return dateB.diff(dateA);
        })
        .map((item) => ({
          ...item,
          invoiceDate: moment(item.invoiceDate).format('Do MMM YYYY'),
        }));

      const getUpiDetails = (id: string) => {
        const item = getAccountsRes?.data?.upiAccounts?.find(
          (x) => x?.id === id
        );
        const data = {
          upiId: item?.upiId,
          upiName: item?.upiAccountHolderName,
          qrCodeUrl: item?.qrCodeUrl ?? '',
        };
        return data;
      };

      const getBankDetails = (id: string) => {
        const item = getAccountsRes?.data?.bankAccounts?.find(
          (x) => x?.id === id
        );
        const data = {
          accountNumber: item?.accountNumber,
          accountHolderName: item?.accountHolderName,
          ifscCode: item?.ifscCode,
          bankName: item?.bankName,
        };

        return data;
      };

      const data = {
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
          amount: cleanCurrencyString(state.amount),
          note: state.notes,
        },
      };

      publishBotMessage(workspaceId, data, onSuccess, onError);
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${currentChannel?.channelName ?? 'customer'} is Locked`,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  return (
    <View style={[globalStyles.flex1, globalStyles.pV12, globalStyles.pH16]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pB80]}
        keyboardShouldPersistTaps="handled"
      >
        <SectionHeader
          title={Strings.AMOUNT_TO_BE_RECEIVED}
          subtitle={Strings.ENTER_AMOUNT_RECEIVED}
        />

        <AmountInputSection onChangeText={onChangeText} state={state} />

        <View style={[globalStyles.mV12]}>
          <SectionHeader
            title={Strings.RECEIVE_PAYMENT_TO}
            subtitle={Strings.RECEIVE_FUNDS}
          />
        </View>

        <PaymentMethodsList
          paymentMethods={paymentMethodData}
          onPaymentMethodPress={onPaymentMethodPress}
          selectedMethods={selectedMethods}
        />
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={
            state.amount.trim() === '' ||
            Object.keys(selectedMethods).length === 0 ||
            Object.values(selectedMethods).every((val) => val === null)
          }
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};
