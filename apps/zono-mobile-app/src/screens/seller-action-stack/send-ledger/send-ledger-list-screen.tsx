import { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
  Divider,
  SVGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  LedgerView,
  GradientButton,
  ZONOAPPROUTES,
  DatePickerModal,
  ScreenWrapper,
} from '@zonofi/zono-app';
import moment from 'moment';
import {
  ErrorVariants,
  PartyAccountBook,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { usePublishMessage } from '@zonofi/chats-common';
import uuid from 'react-native-uuid';
import { isIos } from '@zonofi/common';

export const SendLedgerScreen: React.FC<
  SellerActionStackNavProps<'SendLedgerScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { publishBotMessage } = usePublishMessage();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();

  const [openDateRange, setOpenDateRange] = useState(false);
  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').startOf('day').toDate().toString(),
    endDate: moment().endOf('day').toDate().toString(),
  });
  const [loader, setLoader] = useState(false);
  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  const onLedgerListUpdate = (list: PartyAccountBook[]) => {
    setLedgerList(list);
  };

  const onDismiss = useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = useCallback(
    //@ts-ignore
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  useEffect(() => {
    const summaryPayload = {
      sellerWorkspaceId: workspaceId,
      inviteId: channel?.customerId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      filter: JSON.stringify({ transactionType: ['INV', 'CN', 'DN'] }),
    };
    fetchSummary(summaryPayload);
  }, []);

  const onSendLedgerList = () => {
    if (!channel?.isLockedCustomer) {
      setLoader(true);
      const summaryData = summaryResponse?.data?.customers[0];
      const sendLedgerRequestPayload = {
        startDate: moment(dateRange.startDate).format('DD-MM-YYYY'),
        endDate: moment(dateRange.endDate).format('DD-MM-YYYY'),
        totalCredit: summaryData?.totalCredit,
        totalDebit: summaryData?.totalDebit,
        outStandingBalance: summaryData?.outStandingBalance,
        inviteId: channel?.customerId,
      };
      const body = {
        type: 'send',
        intent: 'ledger',
        conversation: { id: uuid.v4() },
        channelId: channel?.id,
        inviteId: channel?.customerId,
        workspaceId: workspaceId,
        text: 'Ledger Request',
        sendLedgerRequest: sendLedgerRequestPayload,
      };

      publishBotMessage(
        //@ts-ignore
        workspaceId || channel?.sellerWorkspaceId,
        body,
        onSuccess,
        onError
      );
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${channel?.channelName ?? 'customer'} is Locked`,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  const onSuccess = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const onError = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: 'Something went wrong',
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
    setLoader(false);
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_LEDGER}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channel?.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV12,
          globalStyles.pH12,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <SVGS.CalendarIcon />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {`  ${Strings.X.replace(
              'X',
              `${moment(dateRange.startDate).format('MMMM DD YYYY')} - ${moment(
                dateRange.endDate
              ).format('MMMM DD YYYY')}`
            )}`}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => {
            setOpenDateRange(true);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.CHANGE}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[globalStyles.pH12, globalStyles.mB12, globalStyles.mT14]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {Strings.TRANSACTIONS}
        </Text>
      </View>

      <LedgerView
        dateRange={dateRange}
        containerStyle={{
          ...globalStyles.pH18,
          ...globalStyles.pB100,
        }}
        shimmerWidth={ACTUAL_WIDTH * 0.9}
        screen="thread"
        onLedgerListUpdate={onLedgerListUpdate}
      />

      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSendLedgerList}
          text={Strings.SEND_LEDGER}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={ledgerList.length === 0}
          isLoading={loader}
        />
      </View>

      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="apply"
      />
    </ScreenWrapper>
  );
};
