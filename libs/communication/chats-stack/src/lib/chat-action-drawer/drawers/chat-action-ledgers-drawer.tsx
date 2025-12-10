import React, { forwardRef, useEffect, useState } from 'react';
import {
  AllInclusiveTable,
  TableSkeleton,
  ThemeContext,
  colors,
  TostMsg,
  ToastType,
  SHARED_SVGS,
  SHARED_PNGS,
  LoadingSpinner,
} from '@zonofi/shared';
import { Toast } from '@zonofi/seller-design-system';
import {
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
  getCurrentChannelId,
  store,
  ChannelTypeEnum,
  getChannelById,
  useLazyDownloadLedgerQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { CalendarComponent } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { DrawerWrapper } from '../drawer-wrapper';
import { getFormattedAmount, MessageType } from '@zonofi/common';
import { View, TouchableOpacity } from 'react-native';
import { LedgerSummaryCard } from './ledger-summary-card';
import { DrawerHeader } from './drawer-header';
import { ZoButton } from '@zonofi/zo-components';
import DatePicker from 'react-datepicker';
import './chat-action-ledgers-drawer.scss';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';

interface ChatActionSchemesDrawerProps {
  publishMessage: (type: MessageType, data: any[], text?: string) => void;
}

const CustomTrigger = forwardRef<HTMLInputElement, any>(
  ({ value, onClick }, ref) => {
    return (
      <button
        ref={ref as unknown as React.RefObject<HTMLButtonElement>}
        onClick={onClick}
        className="ledger-calendar-custom-trigger"
        type="button"
      >
        <img src={SHARED_SVGS.Calender} />
        <span
          style={{ flex: 1 }}
          className="primary-font-regular seller-font-size-regular"
        >
          {value || 'Select'}
        </span>
        <img src={SHARED_SVGS.DropdownOpen} />
      </button>
    );
  }
);
export const ChatActionsLedgersDrawer: React.FC<
  ChatActionSchemesDrawerProps
> = ({ publishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channelId = useAppSelector(getCurrentChannelId);
  const currentChannelRes = getChannelById(channelId)(store.getState());
  const { type } = currentChannelRes || {};
  const isIssue = type === ChannelTypeEnum.ISSUETHREAD;

  const [openCalender, setOpenCalender] = useState(false);
  const [listOptions, setListOptions] = useState<PartyAccountBook[]>([]);
  const [dateSelectionValue, setDateSelectionValue] = useState<number>(3);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [trialBalanceSummaryAPI, trialBalanceSummaryAPIResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();
  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();

  const [fetchCustomerLedgers, fetchCustomerLedgersResponse] =
    useGetCustomerLedgerMutation();
  const [downloadLedgerAPI, downloadLedgerAPIResponse] =
    useLazyDownloadLedgerQuery();
  const [pdfUrl, setPdfUrl] = useState('');
  /// CALENDAR VARIABLES
  const currentDate = new Date(moment().format());
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };
  const defaultInitialDates = {
    startDate: moment().subtract(30, 'days').startOf('day').toDate(), // 30 days ago, 00:00:00
    endDate: moment().endOf('day').toDate(), // today, 23:59:59
  };
  const [fromDate, setFromDate] = useState<Date | null>(
    defaultInitialDates.startDate
  );
  const [toDate, setToDate] = useState<Date | null>(
    defaultInitialDates.endDate
  );
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionSendLedger')
  );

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
  const generateLedgerPdf = () => {
    downloadLedgerAPI({
      startDate: moment(fromDate).format('YYYY-MM-DD'),
      endDate: moment(toDate).format('YYYY-MM-DD'),
      inviteId: actionDrawer?.customerId || currentChannel?.customerId || '',
      sellerWorkspaceId: workspaceId,
      downloadContentType: 'pdf',
      filter: '',
      searchKey: '',
      pageNo: 1,
      pageSize: 20,
    });
  };
  useEffect(() => {
    if (downloadLedgerAPIResponse.isSuccess) {
      const blob = new Blob([downloadLedgerAPIResponse.data], {
        type: 'application/pdf',
      });
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    }
  }, [downloadLedgerAPIResponse]);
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
            {getFormattedAmount(ledger?.creditAmount, true)}
          </span>
        ),
        debit: (
          <span style={{ color: '#6BBE4E' }}>
            {getFormattedAmount(ledger?.debitAmount, true)}
          </span>
        ),
        balance: getFormattedAmount(ledger?.balance, true),
        referenceNo: ledger?.paymentId ?? '-',
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  React.useEffect(() => {
    const summaryPayload = {
      sellerWorkspaceId: workspaceId,
      inviteId: actionDrawer?.customerId || currentChannel?.customerId || '',
      startDate: moment(fromDate).format('YYYY-MM-DD'),
      endDate: moment(toDate).format('YYYY-MM-DD'),

      filter: JSON.stringify({ transactionType: ['INV', 'CN', 'DN'] }),
    };
    fetchSummary(summaryPayload);

    trialBalanceSummaryAPI({
      sellerWorkspaceId: workspaceId,
      inviteId: actionDrawer?.customerId || currentChannel?.customerId || '',
      startDate: moment(fromDate).format('YYYY-MM-DD'),
      endDate: moment(toDate).format('YYYY-MM-DD'),
    });
  }, [fromDate, toDate]);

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
                    startDate: currentDate,
                    endDate: currentDate,
                  });
                  return;
                case 2:
                  setDateSelectionRange({
                    startDate: moment().subtract(7, 'days').toDate(),
                    endDate: currentDate,
                  });
                  return;
                case 3:
                  setDateSelectionRange({
                    startDate: moment().subtract(1, 'months').toDate(),
                    endDate: currentDate,
                  });
                  return;
                case 4:
                  setDateSelectionRange({
                    startDate: moment().subtract(6, 'months').toDate(),
                    endDate: currentDate,
                  });
                  return;
                case 5:
                  setDateSelectionRange({
                    startDate: moment().subtract(1, 'years').toDate(),
                    endDate: currentDate,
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
        </div>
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
      <div className="send-ledger-action-footer">
        <ZoButton
          disabled={postBotMessageAPIResponse?.isLoading || !pdfUrl}
          onClick={() => {
            if (!currentChannel?.isLockedCustomer) {
              const formData = new FormData();
              formData.append(
                'activity',
                JSON.stringify({
                  type: 'send',
                  intent: 'ledger',
                  ...(isIssue && { channelType: 'issue' }),
                  conversation: { id: uuidv4() },
                  channelId: currentChannel?.id,
                  inviteId: currentChannel?.customerId,
                  workspaceId: workspaceId,
                  text: 'Ledger Request',
                  sendLedgerRequest: {
                    startDate: moment(fromDate).format('DD-MM-YYYY'),
                    endDate: moment(toDate).format('DD-MM-YYYY'),
                    totalCredit: summaryData?.creditAmount,
                    totalDebit: summaryData?.debitAmount,
                    outStandingBalance: summaryData?.outStandingBalance,
                    inviteId: currentChannel?.customerId,
                  },
                })
              );
              !postBotMessageAPIResponse?.isLoading &&
                postBotMessage({
                  body: {
                    formData,
                    sellerWorkspaceId: workspaceId,
                  },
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
          label={
            postBotMessageAPIResponse?.isLoading ? 'Sending...' : 'Send Ledger'
          }
          isLoading={postBotMessageAPIResponse?.isLoading}
        />
      </div>
    );
  };

  // Get LIST DATA

  // useEffect(() => {
  //   if (actionDrawer?.open) {
  //     fetchCustomerLedgers({
  //       sellerWorkspaceId: workspaceId,
  //       inviteId: actionDrawer?.customerId || currentChannel?.customerId || '',
  //       startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
  //       endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
  //       pageNo: 1,
  //       pageSize: 20,
  //       sortDirection: 'DESC',
  //     });
  //   }
  // }, [actionDrawer?.open, dateSelectionRange]);

  // useEffect(() => {
  //   if (
  //     fetchCustomerLedgersResponse?.isSuccess &&
  //     fetchCustomerLedgersResponse?.data
  //   ) {
  //     setListOptions(fetchCustomerLedgersResponse?.data?.partyAccountBook);
  //   }
  // }, [fetchCustomerLedgersResponse]);

  const loggedInUser = useGetLoggedInUserType();

  const onCloseLedgerDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = summaryResponse?.data?.customers[0];
      setSummaryData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
        creditLimit: customer?.creditLimit,
      });
    }
    if (
      trialBalanceSummaryAPIResponse?.isSuccess &&
      trialBalanceSummaryAPIResponse?.data
    ) {
      setSummaryData((prev) => ({
        ...prev,
        outStandingBalance:
          trialBalanceSummaryAPIResponse?.data?.closingBalance,
      }));
    }
  }, [summaryResponse, trialBalanceSummaryAPIResponse]);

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

  const cards = [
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
        <DrawerHeader
          onCloseActionDrawer={onCloseLedgerDrawer}
          action={actionDrawer?.type || ''}
        />
        <div className="divider" />
        {/* <div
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
        </div> */}
        <div className="send-ledger-body">
          <div className="send-ledger-body-actions">
            <div className="send-ledger-body-actions-left">
              <div className="send-ledger-body-actions-left-from primary-font-semibold seller-font-size-regular">
                From
                <DatePicker
                  selected={fromDate}
                  onChange={(value: Date | null) => {
                    if (value) {
                      setFromDate(value);
                    }
                  }}
                  customInput={<CustomTrigger />}
                  dateFormat={'dd/MM/yyyy'}
                />
              </div>
              <div className="send-ledger-body-actions-left-to primary-font-semibold seller-font-size-regular">
                To
                <DatePicker
                  selected={toDate}
                  onChange={(value: Date | null) => {
                    if (value) {
                      setToDate(value);
                    }
                  }}
                  customInput={<CustomTrigger />}
                  dateFormat={'dd/MM/yyyy'}
                />
              </div>
            </div>
            <div className="send-ledger-body-actions-right">
              <ZoButton
                label={'Generate'}
                size="small"
                onClick={() => {
                  generateLedgerPdf();
                }}
              />
            </div>
          </div>
          <div className="send-ledger-body-content">
            {downloadLedgerAPIResponse.isUninitialized &&
            !downloadLedgerAPIResponse.isFetching ? (
              <div className="send-ledger-initial-state primary-font-regular">
                <img src={SHARED_PNGS.CalendarNew} alt="" />
                Select From & To date to generate the Ledger
              </div>
            ) : downloadLedgerAPIResponse.isFetching &&
              !downloadLedgerAPIResponse.isSuccess ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: '1',
                }}
              >
                <LoadingSpinner size={'large'} />
              </div>
            ) : downloadLedgerAPIResponse.isSuccess && pdfUrl ? (
              <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                <Viewer
                  fileUrl={pdfUrl}
                  renderLoader={() => <div>Loading...</div>}
                  defaultScale={SpecialZoomLevel.PageWidth}
                />
              </Worker>
            ) : null}
          </div>
        </div>
        {renderFooter()}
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
