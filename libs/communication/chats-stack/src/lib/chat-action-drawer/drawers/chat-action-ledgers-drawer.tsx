import React, { useEffect, useState } from 'react';
import {
  AllInclusiveTable,
  ChatActionType,
  MessageType,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import {
  useAppSelector,
  dispatch,
  updateChatActionDrawer,
  getChatActionDrawer,
  useGetCustomerLedgerMutation,
  getWorkspaceId,
  getCurrentChannel,
  PartyAccountBook,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { Drawer } from '@mui/material';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { CalendarComponent } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';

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
  const [selectedOptions, setSelectedOptions] = useState<PartyAccountBook[]>(
    []
  );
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
        <div
          className="ledger-drawer-calendar"
          onClick={() => setOpenCalender(!openCalender)}
        >
          <span style={{ ...theme.fontConfig.regular }}>
            {moment(dateSelectionRange.startDate).format('Do MMM YYYY')} -{' '}
            {moment(dateSelectionRange.endDate).format('Do MMM YYYY')}
          </span>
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
        {suggestions.length > 0 && (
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
        )}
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
            onClick={() => {
              // publishMessage(MessageType.SCHEME_LIST, messageData, note);
              onCloseLedgerDrawer();
            }}
          >
            Send Ledger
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
        inviteId: currentChannel?.customerId,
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

  const onCloseLedgerDrawer = () => {
    setSelectedOptions([]);
    setNote('');
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        entityId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseLedgerDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 4200 },
      }}
      id="chat-drawer-root"
    >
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
        <div className="contents">
          {renderTopSection()}
          <div className="list-container">{renderTable()}</div>
          {listOptions.length > 0 && renderFooter()}
        </div>
      </div>
    </Drawer>
  );
};
