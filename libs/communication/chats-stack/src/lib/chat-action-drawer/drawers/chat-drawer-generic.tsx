import React, { useState } from 'react';
import { Drawer } from '@mui/material';
import {
  AllInclusiveTable,
  ChatActionNoteOption,
  LoadingSpinner,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import { Avatar } from '../../avatar';
import {
  PartyAccountBook,
  getConfigByTableKey,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import './chat-drawer-generic.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import moment from 'moment';
import { CalendarComponent, CustomHeader } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';

export type ViewVariant = 'search' | 'review' | 'ledger';

interface ChatDrawerProps<T> {
  isOpen: boolean;
  onCloseDrawer: () => void;
  search: {
    searchKey: string;
    onSearch: (val: string) => void;
    placeholder: string;
    suggestions: string[];
  };
  isLoading: boolean;
  emptyStateMessage: string;
  list: PartyAccountBook[];
  selectedOptions: T[];
  renderItem: (item: T, isSelected: boolean, isReview: boolean) => JSX.Element;
  headingText: string;
  noteOptions?: ChatActionNoteOption[];
  actionNote?: string;
  setActionNote?: (val: string) => void;
  publishMessage: () => void;
  customBtnText?: {
    customSearchViewBtnText: string;
    customReviewViewBtnText: string;
  };
  onClickPublish?: () => any;
  isLedgerDrawer?: boolean;
  calendar: { dateSelectionRange: any; setDateSelectionRange: (val) => void };
}

export const GenericChatDrawer = <T,>({
  isOpen,
  onCloseDrawer,
  search,
  headingText,
  isLoading,
  emptyStateMessage,
  list,
  selectedOptions,
  renderItem,
  noteOptions,
  actionNote,
  setActionNote,
  publishMessage,
  customBtnText,
  onClickPublish,
  isLedgerDrawer,
  calendar,
}: ChatDrawerProps<T>) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const { dateSelectionRange, setDateSelectionRange } = calendar;

  const [openCalender, setOpenCalender] = useState(false);
  const { searchKey, onSearch, placeholder, suggestions } = search;

  const renderTopSection = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
        }}
        className="search_generic"
      >
        <div
          className="search_bar_generic"
          style={{
            ...theme.fontConfig.regular,
            fontSize: 14,
            color: '#1D1D22',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            cursor: 'pointer',
            width: 250,
          }}
        >
          <div>
            {moment(dateSelectionRange.startDate).format('Do MMM YYYY')} -{' '}
            {moment(dateSelectionRange.endDate).format('Do MMM YYYY')}
          </div>
          <CalendarComponent
            iconViewColor={'#808285'}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            iconSize={22}
          />{' '}
        </div>
        <div
          className="search_bar_generic"
          style={{
            ...theme.fontConfig.regular,
            fontSize: 14,
            color: '#1D1D22',
            cursor: 'pointer',
            marginLeft: 8,
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
        >
          <COMMS_SVGS.Search className="icon" />
        </div>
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
                onClick={() => onSearch(val)}
              >
                {val}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  // const renderList = () => {
  //   return isLoading ? (
  //     <LoadingSpinner customStyle={{ flex: 1 }} size="large" />
  //   ) : list.length > 0 ? (
  //     list.map((item, index) => {
  //       const isSelected = selectedOptions?.some(
  //         (i) => i?.['id'] === item?.['id']
  //       );
  //       return <div key={index}>{renderItem(item, isSelected, false)}</div>;
  //     })
  //   ) : (
  //     <span
  //       style={{
  //         flex: 1,
  //         ...theme.fontConfig.regular,
  //       }}
  //     >
  //       {emptyStateMessage}
  //     </span>
  //   );
  // };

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
            onClick={
              onClickPublish
                ? () => onClickPublish()
                : () => {
                    publishMessage();
                    onCloseActionDrawer();
                  }
            }
          >
            Send Ledger
          </button>
        </div>
      </div>
    );
  };

  const onCloseActionDrawer = () => {
    onCloseDrawer();
  };

  const columnConfigSearch = useAppSelector(
    getConfigByTableKey('chatActionSendLedger')
  );

  const columnConfig = columnConfigSearch;

  const columns = useReactTableCell(columnConfig);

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
            {' '}
            {getFormattedAmount(ledger?.creditAmount)}{' '}
          </span>
        ),
        debit: (
          <span style={{ color: '#6BBE4E' }}>
            {' '}
            {getFormattedAmount(ledger?.debitAmount)}{' '}
          </span>
        ),
        balance: getFormattedAmount(ledger?.balance),
        referenceNo: ledger?.paymentId ?? '-',
      };
    });
  };

  const renderTable = () => {
    return isLoading ? (
      <TableSkeleton columnCount={5} />
    ) : (
      <AllInclusiveTable columns={columns} data={getRowCellDataMap(list)} />
    );
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 4200 },
      }}
      id="chat-drawer-generic-root"
    >
      <div className="header">
        <div className="title">
          <span className="heading" style={theme.fontConfig.regular}>
            {headingText + ` to`}
          </span>
          <span className="sub-heading" style={theme.fontConfig.semiBold}>
            <Avatar size="x_mini" title={channelName} id={id} emoji={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <img
          src={SHARED_SVGS.HoverActive}
          onClick={() => onCloseActionDrawer()}
          style={{ cursor: 'pointer' }}
          alt=""
        />
      </div>
      <div className="divider" />
      <div className="contents">
        {renderTopSection()}
        <div
          className="list"
          style={{
            paddingLeft: 0,
            paddingRight: 0,
            paddingTop: 14,
            paddingBottom: 14,
          }}
        >
          {renderTable()}
        </div>
        {(selectedOptions.length > 0 || isLedgerDrawer) && renderFooter()}
      </div>
    </Drawer>
  );
};;;;;;;;;
