import { useCallback, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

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
  useLedgerScreen,
} from '@zonofi/zono-app';

import {
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { usePublishMessage } from '@zonofi/chats-common';
import { isIos } from '@zonofi/common';

export const SendLedgerScreen: React.FC<
  SellerActionStackNavProps<'SendLedgerScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { publishBotMessage } = usePublishMessage();

  /* ───────────── Date range ───────────── */
  const [openDateRange, setOpenDateRange] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: moment().subtract(30, 'days').startOf('day').toISOString(),
    endDate: moment().endOf('day').toISOString(),
  });

  /* ───────────── Ledger hook (thread mode) ───────────── */
  const { ledgerList, summaryVM, config, nextPage, refreshing, onRefresh } =
    useLedgerScreen({
      screen: 'thread',
      externalDateRange: dateRange,
      inviteIdOverride: channel?.customerId,
    });

  /* ───────────── Date picker handlers ───────────── */
  const onDismiss = useCallback(() => setOpenDateRange(false), []);
  const onConfirm = useCallback(({ startDate, endDate }) => {
    setOpenDateRange(false);
    setDateRange({
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    });
  }, []);

  /* ───────────── Send ledger ───────────── */
  const [loader, setLoader] = useState(false);

  const onSendLedgerList = () => {
    if (channel?.isLockedCustomer) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${channel?.channelName ?? 'Customer'} is Locked`,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      return;
    }

    if (!summaryVM) return;

    setLoader(true);

    const body = {
      type: 'send',
      intent: 'ledger',
      conversation: { id: uuidv4() },
      channelId: channel?.id,
      inviteId: channel?.customerId,
      workspaceId,
      text: 'Ledger Request',
      sendLedgerRequest: {
        startDate: moment(dateRange.startDate).format('DD-MM-YYYY'),
        endDate: moment(dateRange.endDate).format('DD-MM-YYYY'),
        openingBalance: summaryVM.openingBalance,
        closingBalance: summaryVM.closingBalance,
        creditLimit: summaryVM.creditLimit,
        inviteId: channel?.customerId,
      },
    };

    publishBotMessage(
      workspaceId,
      body,
      () => navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN),
      () => {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Something went wrong',
            responseStatus: 'Warning',
            type: ErrorVariants.WARNING,
          })
        );
        setLoader(false);
      }
    );
  };

  /* ───────────── UI ───────────── */
  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors.lightTheme.cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_LEDGER}
        onGoBack={() => navigation.canGoBack() && navigation.goBack()}
        subHeaderText={`${Strings.THREADS} / ${channel?.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />

      <Divider style={globalStyles.divider} />

      {/* Date range */}
      <View
        style={[
          globalStyles.pV12,
          globalStyles.pH12,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          { backgroundColor: colors.lightTheme.white },
        ]}
      >
        <View style={globalStyles.flexRowAlCenter}>
          <SVGS.CalendarIcon />
          <Text style={globalStyles.ttHovesMedium14}>
            {`  ${moment(dateRange.startDate).format(
              'MMMM DD YYYY'
            )} - ${moment(dateRange.endDate).format('MMMM DD YYYY')}`}
          </Text>
        </View>

        <TouchableOpacity onPress={() => setOpenDateRange(true)}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors.lightTheme.brandiesBlue },
            ]}
          >
            {Strings.CHANGE}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transactions */}
      <View style={[globalStyles.pH12, globalStyles.mB12, globalStyles.mT14]}>
        <Text style={globalStyles.ttHovesDemiBold10}>
          {Strings.TRANSACTIONS}
        </Text>
      </View>

      <LedgerView
        data={ledgerList}
        loadingConfig={config}
        onEndReached={nextPage}
        refreshing={refreshing}
        onRefresh={onRefresh}
        containerStyle={{
          ...globalStyles.pH18,
          ...globalStyles.pB100,
        }}
      />

      {/* Send button */}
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
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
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
      />
    </ScreenWrapper>
  );
};
