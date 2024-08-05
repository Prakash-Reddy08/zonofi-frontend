import React, { useEffect, useState } from 'react';
import {
  AllInclusiveTable,
  TableSkeleton,
  ThemeContext,
  colors,
  TostMsg,
  ToastType,
} from '@zonofi/shared';
import { Toast } from '@zonofi/seller-design-system';
import {
  MessageType,
  useAppSelector,
  dispatch,
  getChatActionDrawer,
  useGetCustomerLedgerMutation,
  getWorkspaceId,
  getCurrentChannel,
  PartyAccountBook,
  getConfigByTableKey,
  closeChatActionDrawer,
  useGetLoggedInUserType,
  useGetCustomerInvoicesMutation,
  PrincipalLedgerResponse,
  usePublishToBotMutation,
  actionToastContent,
  updateActionToastData,
  MultiToastType,
  getSelectedThreadCustomer
} from '@zonofi/seller-rtk-store';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { CalendarComponent } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { DrawerWrapper } from '../drawer-wrapper';
import { getFormattedAmount } from '@zonofi/common';
import { View, Text, TouchableOpacity } from 'react-native';
import { LedgerSummaryCard } from './ledger-summary-card';

interface ChatActionSchemesDrawerProps {
  publishMessage: (type: MessageType, data: any[], text?: string) => void;
}

export const ChatActionsLedgersDrawer: React.FC<
  ChatActionSchemesDrawerProps
> = ({ publishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { id, channelName, emojiId } = currentChannel || {};

  const [openCalender, setOpenCalender] = useState(false);
  const [listOptions, setListOptions] = useState<PartyAccountBook[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [dateSelectionValue, setDateSelectionValue] = useState<number>(3);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [selectedOptions, setSelectedOptions] = useState<PartyAccountBook[]>(
    []
  );
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();

  const [note, setNote] = useState('');
  const suggestions = [];
  const [fetchCustomerLedgers, fetchCustomerLedgersResponse] =
    useGetCustomerLedgerMutation();

  /// CALENDAR VARIABLES
  const currentDate = new Date(moment().format());
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionSendLedger')
  );

  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const isActive = selectedCustomer?.data
    ? selectedCustomer?.data?.isActive === 1
      ? true
      : false
    : true;

  React.useEffect(() => {
    if (postBotMessageAPIResponse.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'sent',
        entity: 'ledger',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onCloseLedgerDrawer();
    }
  }, [postBotMessageAPIResponse]);

  const getRowCellDataMap = (data: PartyAccountBook[]) => {
    return data.map((ledger, index) => {
      return {
        documentNo: ledger?.docNumber ?? '-',

        division: ledger?.divisionName ?? '-',
        documentType:
          ledger.transactionType === 'INV'
            ? 'Purchase Invoice'
            : 'Payment Transaction',
        credited: (
          <span style={{ color: '#EA0500' }}>
            {getFormattedAmount(ledger?.creditAmount)}
          </span>
        ),
        debit: (
          <span style={{ color: '#6BBE4E' }}>
            {getFormattedAmount(ledger?.debitAmount)}
          </span>
        ),
        balance: getFormattedAmount(ledger?.balance),
        referenceNo: ledger?.paymentId ?? '-',
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  React.useEffect(() => {
    const summaryPayload = {
      sellerWorkspaceId: workspaceId,
      inviteId: currentChannel?.customerId,
      startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),

      filter: JSON.stringify({ transactionType: ['INV', 'CN', 'DN'] }),
    };
    fetchSummary(summaryPayload);
  }, []);

  const listItemProps = {
    className: 'comms-font-size-regular',
    style: theme.fontConfig.regular,
  };

  const renderTopSection = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
        }}
        className="ledger-drawer-top"
      >
        <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
          <InputLabel
            id="demo-simple-select-filled-label"
            className="comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            Date Range
          </InputLabel>
          <Select
            labelId="demo-simple-select-filled-label"
            id="demo-simple-select-filled"
            value={dateSelectionValue}
            {...listItemProps}
            sx={{ backgroundColor: 'white' }}
            onChange={(e) => {
              setDateSelectionValue(Number(e.target.value));
              const value = e.target.value;
              switch (value) {
                case 1:
                  console.log('curret date is being changed');
                  setDateSelectionRange({
                    startDate: new Date(addDays(currentDate)),
                    endDate: new Date(addDays(currentDate)),
                  });
                  return;
                case 2:
                  setDateSelectionRange({
                    startDate: new Date(moment().subtract(7, 'days').format()),
                    endDate: new Date(addDays(currentDate)),
                  });
                  return;

                case 3:
                  setDateSelectionRange({
                    startDate: new Date(
                      moment().subtract(1, 'months').format()
                    ),
                    endDate: new Date(addDays(currentDate)),
                  });
                  return;

                case 4:
                  setDateSelectionRange({
                    startDate: new Date(
                      moment().subtract(6, 'months').format()
                    ),
                    endDate: new Date(addDays(currentDate)),
                  });
                  return;
                case 5:
                  setDateSelectionRange({
                    startDate: new Date(moment().subtract(1, 'years').format()),
                    endDate: new Date(addDays(currentDate)),
                  });
                  return;
                case 6:
                  setOpenCalender(true);
                  return;
                default:
                  return;
              }
            }}
          >
            <MenuItem {...listItemProps} value={1}>
              Today
            </MenuItem>
            <MenuItem {...listItemProps} value={2}>
              This week
            </MenuItem>
            <MenuItem {...listItemProps} value={3}>
              This Month
            </MenuItem>
            <MenuItem {...listItemProps} value={4}>
              Last 6 Months
            </MenuItem>
            <MenuItem {...listItemProps} value={5}>
              Last 1 Year
            </MenuItem>
            <MenuItem {...listItemProps} value={6}>
              Customise
            </MenuItem>
          </Select>
        </FormControl>
        <div
          className="ledger-drawer-calendar"
          onClick={() => setOpenCalender(!openCalender)}
        >
          <span style={{ ...theme.fontConfig.regular }}>
            {moment(dateSelectionRange.startDate).format('Do MMM YYYY')} -{' '}
            {moment(dateSelectionRange.endDate).format('Do MMM YYYY')}
          </span>
          {/* {dateSelectionValue === 6 && ( */}
          <CalendarComponent
            iconViewColor={'#808285'}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            iconSize={25}
          />
          {/* )} */}
        </div>
        {/* <div
          className="ledger-drawer-search-bar"
        >
          <COMMS_SVGS.Search className="icon" />
        </div> */}
        {/* <CalendarComponent
            iconViewColor={'#808285'}
          calendar={{
                dateSelectionRange: dateSelectionRange,
                setDateSelectionRange: setDateSelectionRange,
                open: openCalender,
                setOpen: setOpenCalender,
              }}
            iconSize={14}
          /> */}
        {/* {suggestions.length > 0 && (
          <div className="suggestions">
            <span className="title" style={theme.fontConfig.regular}>
              Suggestions:
            </span>
            {suggestions.map((val) => (
              <span
                className="chip"
                style={theme.fontConfig.semiBold}
                onClick={() => setSearchKey(val)}
              >
                {val}
              </span>
            ))}
          </div>
        )} */}
      </div>
    );
  };

  const renderTable = () => {
    return fetchCustomerLedgersResponse?.isLoading ? (
      <TableSkeleton columnCount={5} />
    ) : fetchCustomerLedgersResponse?.data?.partyAccountBook?.length === 0 ? (
      <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
        No Ledger Found
      </span>
    ) : (
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(listOptions)}
      />
    );
  };

  const renderFooter = () => {
    return (
      <div className="action-footer">
        <div className="action-bar">
          <span className="selected-text" style={theme.fontConfig.semiBold}>
            {moment(dateSelectionRange.startDate).format('MMM Do')} -{' '}
            {moment(dateSelectionRange.endDate).format('Do MMM YYYY')}
          </span>
          <button
            style={theme.fontConfig.semiBold}
            disabled={postBotMessageAPIResponse?.isLoading}
            onClick={() => {
              if (isActive) {
                const formData = new FormData();
                formData.append(
                  'activity',
                  JSON.stringify({
                    type: 'send',
                    intent: 'ledger',
                    conversation: { id: uuid.v4() },
                    channelId: currentChannel?.id,
                    inviteId: currentChannel?.customerId,
                    workspaceId: workspaceId,
                    text: 'Ledger Request',
                    sendLedgerRequest: {
                      startDate: moment(dateSelectionRange.startDate).format(
                        'DD-MM-YYYY'
                      ),
                      endDate: moment(dateSelectionRange.endDate).format(
                        'DD-MM-YYYY'
                      ),
                      inviteId: currentChannel?.customerId,
                    },
                  })
                );
                !postBotMessageAPIResponse?.isLoading &&
                  postBotMessage({
                    body: { formData, sellerWorkspaceId: workspaceId },
                  });
              } else {
                setToastMsg({
                  toast: true,
                  toastType: ToastType.ERROR,
                  msg: `${currentChannel?.channelName ?? 'customer'} is Locked`,
                  title: `Error`,
                });
              }
            }}
          >
            {postBotMessageAPIResponse?.isLoading
              ? 'Sending...'
              : 'Send Ledger'}
          </button>
        </div>
      </div>
    );
  };

  // Get LIST DATA

  useEffect(() => {
    if (actionDrawer?.open) {
      fetchCustomerLedgers({
        sellerWorkspaceId: workspaceId,
        inviteId: currentChannel?.customerId || '',
        startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
        pageNo: 1,
        pageSize: 20,
        sortDirection: 'DESC',
      });
    }
  }, [actionDrawer?.open, searchKey, dateSelectionRange]);

  useEffect(() => {
    if (
      fetchCustomerLedgersResponse?.isSuccess &&
      fetchCustomerLedgersResponse?.data
    ) {
      setListOptions(fetchCustomerLedgersResponse?.data?.partyAccountBook);
    }
  }, [fetchCustomerLedgersResponse]);

  const loggedInUser = useGetLoggedInUserType();

  const onCloseLedgerDrawer = () => {
    setSelectedOptions([]);
    setNote('');
    dispatch(closeChatActionDrawer());
  };
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = summaryResponse?.data?.customers[0];
      setSummaryData({
        //@ts-ignore
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
        creditLimit: customer?.creditLimit,
        outStandingBalance: customer?.outStandingBalance,
      });
    }
  }, [summaryResponse]);

  const firstCardConfig = React.useMemo(() => {
    let heading =
      summaryData?.outStandingBalance && summaryData?.outStandingBalance > 0
        ? 'To Receive'
        : 'To Pay';
    if (loggedInUser === 'distributor') {
      heading =
        summaryData?.outStandingBalance && summaryData?.outStandingBalance > 0
          ? 'To Receive'
          : 'To Pay';
    }
    let color =
      heading === 'To Receive'
        ? colors.middleGreen.color
        : theme.orderStatusTags.cancelled.text;
    if (loggedInUser === 'distributor') {
      color =
        heading !== 'To Receive'
          ? colors.middleGreen.color
          : theme.orderStatusTags.cancelled.text;
    }
    return {
      heading,
      value: Math.abs(summaryData?.outStandingBalance ?? 0),
      color,
      isButton: true,
      buttonAction: () => {},
    };
  }, [summaryData]);

  let cards = [
    {
      heading: 'Opening Balance',
      value: summaryData?.openingBalance ?? 0,
      color: theme.text.primary,
      isButton: false,
    },
    {
      heading: 'Credited',
      value: summaryData?.creditAmount ?? 0,
      color: colors.mariGold.color,
      isButton: true,
      buttonAction: () => {},
    },
    {
      heading: 'Debited',
      value: summaryData?.debitAmount ?? 0,
      color: colors.middleGreen.color,
      isButton: true,
      buttonAction: () => {},
    },
    firstCardConfig,
  ];

  return (
    <DrawerWrapper open={actionDrawer?.open} onClose={onCloseLedgerDrawer}>
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar
                size="x_mini"
                title={channelName}
                id={id}
                emoji={emojiId}
              />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseLedgerDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div
          style={{
            marginTop: 10,
            marginLeft: 24,
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            gap: '12px',
          }}
        >
          {cards.map((x, index) =>
            x?.isButton ? (
              <TouchableOpacity style={[{ marginLeft: 10 }]} key={index}>
                <LedgerSummaryCard
                  heading={x?.heading}
                  value={x?.value?.toString()}
                  color={x?.color ?? theme.text.primary}
                />
              </TouchableOpacity>
            ) : (
              <View style={{ marginLeft: 10 }} key={index}>
                <LedgerSummaryCard
                  heading={x?.heading}
                  value={x?.value?.toString()}
                  color={x?.color ?? theme.text.primary}
                />
              </View>
            )
          )}
        </div>
        <div className="contents">
          {renderTopSection()}
          <div className="list-container">{renderTable()}</div>
          {listOptions.length > 0 && renderFooter()}
        </div>
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
