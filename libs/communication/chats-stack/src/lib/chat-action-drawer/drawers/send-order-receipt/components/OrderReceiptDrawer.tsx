// eslint-disable-next-line @nx/enforce-module-boundaries
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import { useOrderReceiptDrawerHook } from './useOrderReceiptDrawerHook';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { OrderListReceipt } from './OrdersListReceipt';
import { isEmpty } from 'lodash';
import { TableSkeleton, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../../assets';
import { MessageType } from '@zonofi/common';
interface ChatDrawerForOrderReceiptProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}


export const OrderReceiptDrawer: React.FC<ChatDrawerForOrderReceiptProps> = ({ publishMessage }) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    getOrders,
    response,
    openCalender,
    setOpenCalender,
    dateSelectionRange,
    setDateSelectionRange,
    showSearchCard,
    ordersList,
    setSortBy,
    sortDirection,
    setSortDirection,
    chatActionOrderConfig,
    sendOrderRecipt,
    selectedOrderIds,
    setSelectedOrderIds,
  } = useOrderReceiptDrawerHook({ publishMessage });
  const { theme } = React.useContext(ThemeContext);
  const renderOrderReceiptFooter = () => {
    return (
      <div className="action-footer">
        <div className="action-bar">
          <span className="selected-text" style={theme.fontConfig.semiBold}>
            {' '}
            {`${selectedOrderIds.length} orders Selected`}
          </span>
          <button
            style={theme.fontConfig.semiBold}
            onClick={() => sendOrderRecipt()}
          >
            Send order reciept
            <COMMS_SVGS.RightArrow />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      className="contents"
      style={{
        padding: '16px 24px 0px 24px',
        margin: '0px',
        background: 'white',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '0px 16px' }}>
          <CustomHeader
            left={['heading']}
            right={['filter', 'columns', 'calendar', 'other', 'pagination']}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.cfa,
                ListInputItemOptions.headDivision,
                ListInputItemOptions.orderStatus,
                ListInputItemOptions.importSource,
              ],
              stringInputItemOptions: [],
            }}
            heading={{ text: 'Order Receipt' }}
            pagination={{
              pageNo: pageNo,
              setPageNo: setPageNo,
              startRecord: response.data?.startRecord ?? 0,
              endRecord: response.data?.endRecord ?? 0,
              totalRecords: response.data?.totalRecords ?? 0,
              lastPage: Math.ceil(
                (response?.data?.totalRecords || 0) / pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            //   tabs={{
            //     setSelectedTab: setSelectedTab,
            //     selectedTab: selectedTab,
            //     tabContent: tabs,
            //   }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            //   columnsFilter={{
            //     columns: additionalColumns,
            //     setColumns: (val) => {
            //       dispatch(
            //         updateColumnToggleState({
            //           key:
            //             selectedTab === 0
            //               ? `${loginType}Orders`
            //               : 'customerTrackPO',
            //           toggleColumn: val.key,
            //         })
            //       );
            //     },
            //   }}
            //   search={{
            //     renderSearchCard:
            //       selectedTab === 0 ? renderSearchCard : renderPoSearchCard,
            //     searchData: filteredData,
            //     handleKeyEnter: () =>
            //       selectedTab === 0 ? getOrders('enter') : fetchPoList('enter'),
            //     showSearchCard: showSearchCard,
            //     onCancelSearch: () => {
            //       dispatch(updateSearchKey(''));
            //       setIsSearchShow(false);
            //       selectedTab === 0 ? getOrders() : fetchPoList();
            //     },
            //     isLoading:
            //       orderSearchResponse?.isLoading ||
            //       poOrderSearchResponse?.isLoading,
            //     placeholderText:
            //       selectedTab === 0
            //         ? 'Search by Order Number, PO Number and Company Order Number'
            //         : 'Search by PO Number',
            //   }}
          />
          <AppliedSmartFilterView />
          <div>
            {response?.isLoading ? (
              <div
                // @ts-ignore
                style={{ height: '72vh' }}
              >
                <TableSkeleton
                  // columnCount={Object?.keys(columnConfig)?.length}
                  columnCount={5}
                />
              </div>
            ) : !isEmpty(ordersList) ? (
              <OrderListReceipt
                //@ts-ignore
                data={ordersList}
                setSortBy={setSortBy}
                setSelectedIds={setSelectedOrderIds}
                selectedIds={selectedOrderIds}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={chatActionOrderConfig}
              />
            ) : (
              <div style={{ fontFamily: 'Segoe-UI', textAlign: 'center' }}>
                No Data Found{' '}
              </div>
            )}
          </div>
        </div>
      </div>
      {selectedOrderIds.length > 0 && renderOrderReceiptFooter()}
    </div>
  );
};
