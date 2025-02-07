import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  ListInputItemOptions,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { DrawerHeader } from '../drawer-header';
import { DrawerWrapper } from '../../drawer-wrapper';

// eslint-disable-next-line @nx/enforce-module-boundaries
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { usePaymentReceiptDrawer } from './components/usePaymentReceiptDrawer';
import { PaymentActionList } from './components/PaymentActionList';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import { MessageType } from '@zonofi/common';

interface ChatDrawerForPaymentReceiptProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}

export const ChatActionSendPaymentReceipt: React.FC<
  ChatDrawerForPaymentReceiptProps
> = ({ publishMessage }) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  //   const { theme } = React.useContext(ThemeContext);
  const { open } = actionDrawer;
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const {
    pageNo,
    sortBy,
    searchText,
    startRecord,
    endRecord,
    dateSelectionRange,
    sortDirection,
    selectedDateFilters,
    openCalender,
    totalCount,
    workspaceId,
    pageSize,
    showSearchCard,
    isSearchShow,
    setPageNo,
    setSortBy,
    setStartRecord,
    setEndRecord,
    setTotalCount,
    setIsSearchShow,
    setOpenCalender,
    setPageSize,
    setShowSearchCard,
    setDateSelectionRange,
    setSortDirection,
    paymentsResponse,
    selectedOptions,
    getRowCellDataMap,
    sendPaymentReceipt,
    getPaymentsData,
  } = usePaymentReceiptDrawer({ publishMessage });
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const { theme } = React.useContext(ThemeContext);
  const renderPaymentReceiptFooter = () => {
    return (
      <div className="action-footer">
        <div className="action-bar">
          <span className="selected-text" style={theme.fontConfig.semiBold}>
            {`${selectedOptions.length} Payment Receipt Selected`}
          </span>
          <button
            style={theme.fontConfig.semiBold}
            onClick={() => sendPaymentReceipt()}
          >
            Send Payment Receipt
            <COMMS_SVGS.RightArrow />
          </button>
        </div>
      </div>
    );
  };
  const handleKeyEnter = () => {
    getPaymentsData('keyEnter');
  };
  // const { sendOrderRecipt } = useOrderReceiptDrawerHook();

  // isSearchShow && enterPaymentsResponse?.isSuccess
  //   ? enterPaymentsResponse?.data?.payments
  //   : paymentsResponse?.data?.payments;

  const columnConfig = UseTableConfigSelector('SellerPayments');
  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
        />
        <div
          className="contents"
          style={{
            padding: '16px 24px 0px 24px',
            margin: '0px',
            background: 'white',
          }}
        >
          <div style={{ padding: '0px 16px' }}>
            <CustomHeader
              left={['heading']}
              right={[
                'search',
                'filter',
                'columns',
                'calendar',
                'other',
                'pagination',
              ]}
              filter={{
                listInputItemOptions: [ListInputItemOptions.paymentStatus],
                stringInputItemOptions: [],
              }}
              calendar={{
                dateSelectionRange: dateSelectionRange,
                setDateSelectionRange: setDateSelectionRange,
                open: openCalender,
                setOpen: setOpenCalender,
              }}
              pagination={{
                startRecord: startRecord,
                endRecord: endRecord,
                totalRecords: totalCount,
                setPageNo: setPageNo,
                pageNo: pageNo,
                lastPage: Math.ceil(totalCount / pageSize),
                pageSize: pageSize,
                setPageSize: onSelectPage,
              }}
              search={{
                handleKeyEnter: handleKeyEnter,
                showSearchCard: showSearchCard,
                searchData: paymentsResponse?.data?.payments ?? [],
                isLoading: paymentsResponse?.isLoading,
                onCancelSearch: () => dispatch(updateSearchKey('')),
                placeholderText: 'Search by customer name, Invoice Number',
              }}
            />
            <AppliedSmartFilterView />
          </div>
          <PaymentActionList
            columnConfig={columnConfig}
            setSortBy={setSortBy}
            getRow={getRowCellDataMap}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
          />
        </div>
        {selectedOptions.length > 0 && renderPaymentReceiptFooter()}
      </div>
    </DrawerWrapper>
  );
};
