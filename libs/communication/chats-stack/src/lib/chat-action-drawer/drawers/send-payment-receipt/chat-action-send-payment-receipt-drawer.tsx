import {
  clearAppliedFilter,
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
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import { MessageType } from '@zonofi/common';
import Popup from 'reactjs-popup';
import { GetString } from '@zonofi/zo-components';
import './chat-action-send-payment-receipt-drawer.scss';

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
    handlePaymentreceipt,
    sellerPaymentActionConfig,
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
          <span
            className="chat-payment-clear-selection"
            onClick={() => {
              dispatch(clearAppliedFilter);
            }}
          >
            Clear Selection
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

  const renderUploadPayment = () => {
    return (
      <div>
        <Popup
          trigger={
            <div className="chat-payment-bulk-action">
              <span className="chat-payment-bulk-action-text primary-font-regular">
                Bulk Action
              </span>
              <img
                src={SHARED_SVGS.ArrowDownBlue}
                className="chat-payment-bulk-action-img"
              />
            </div>
          }
        >
          <div
            style={{
              backgroundColor: theme.dropDown.background,
              borderWidth: 1,
              borderColor: '#DFE0E0',
              borderRadius: 6,
              borderStyle: 'solid',
              paddingTop: 8,
              paddingBottom: 8,
            }}
          >
            {/* <div
                  onClick={() => {
                   
                    getPaymentsData('download');
                  }}
                  style={{
                    padding: '10px 16px',
                    alignItems: 'center',
                    flexDirection: 'row',
                    display: 'flex',
                    gap: 8,
                  }}
                  className="extra-jsx-download-text"
                >
                  <img src={SHARED_SVGS.Download} alt="" width={20} />
                  <span
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      cursor: 'pointer',
                    }}
                  >
                    Download Payments
                  </span>
                </div> */}
            <div
              onClick={() => {
                handlePaymentreceipt();
              }}
              style={{
                padding: '10px 16px',
                alignItems: 'center',
                flexDirection: 'row',
                display: 'flex',
                gap: 8,
              }}
              className="extra-jsx-download-text"
            >
              <img src={SHARED_SVGS.SendArrowBlack} alt="" width={20} />
              <span
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  cursor: 'pointer',
                }}
                className="extra-jsx-download-text"
              >
                Send Payment Receipt
              </span>
            </div>
          </div>
        </Popup>
      </div>
    );
  };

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
            padding: '0px',
            margin: '20px 24px',
            background: 'white',
            borderRadius: '12px',
            border: '1px solid #d9d9d9',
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
                'break',
                'action',
                'break',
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
              actionJsxElement={renderUploadPayment()}

              // search={{
              //   renderSearchCard: renderSearchCard,
              //   handleKeyEnter: handleKeyEnter,
              //   showSearchCard: showSearchCard,
              //   searchData: searchPaymentsResponse?.data?.payments ?? [],
              //   isLoading: searchPaymentsResponse?.isLoading,
              //   onCancelSearch: () => dispatch(updateSearchKey('')),
              //   placeholderText: 'Search by customer name, Invoice Number',
              // }}
            />
            <AppliedSmartFilterView />
          </div>
          <PaymentActionList
            columnConfig={sellerPaymentActionConfig}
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
