import React from 'react';
import { ListInputItemOptions, OrderData } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_PNGS, TableSkeleton } from '@zonofi/shared';
import { ZoAvatar } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import { OrderStatusTags } from '@zonofi/commerce-common';
import moment from 'moment';
import _ from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import './grow-customer-orders.scss';
import { useGrowCustomerOrders } from './use-grow-customer-orders';
import { GrowCustomerDetailsNoInfo } from '../../grow-customer-info-no-data';

export const GrowCustomerOrders: React.FC = () => {
  const {
    columns,
    getStatus,
    isLoading,
    ordersData,
    ordersList,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    setDateSelectionRange,
    dateSelectionRange,
    openCalender,
    setOpenCalender,
    fetchOrderList,
  } = useGrowCustomerOrders();

  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<N/A>',
        },
        poNo: !_.isEmpty(item?.poFile) ? item?.poFile.poNumber : '-',
        orderDate: moment(item.documentDate).format('DD/MM/YYYY HH:mm:ss'),
        status: (
          <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
        ),
        coNo: item?.erpOrderNumber ?? '-',
        skuCount: item.skucount,
        orderedValue: getFormattedAmount(Number(item.totalWithTax)),
        orderSaving: getFormattedAmount(Number(item.discount)),
        invoicedQty: item.invoice.totalQty,
        invoicedAmt: getFormattedAmount(Number(item.invoice.totalAmount)),
        subTotal: getFormattedAmount(Number(item.subTotal)),
        orderedBy: item.createdByName || '-',
        totalQty: Number(item?.totalQuantity ?? 0),
        totalOrderValue: getFormattedAmount(Number(item.totalWithTax)),
        cfa: item.orderMetaData?.cfa,
        invoicedItems: item?.invoice?.invoicedItem,
        invoicedValue: getFormattedAmount(Number(item.invoice?.totalAmount)),
        orderValue: getFormattedAmount(
          Number(item?.subTotal) + Number(item?.discount)
        ),
        divisions: item?.orderMetaData?.divisionName || '-',
        headerDivision: item?.orderMetaData?.headDivisionName || '-',
        bouncedQty: '-',
        bouncedAmt: '-',
        invoiceNo: item?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-',
        customerName: (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              minWidth: '170px',
            }}
          >
            <ZoAvatar
              title={item?.customerFirmName || item?.customerName || '-'}
              shape="round"
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0px',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              <div className="companyname" style={{ fontSize: '14px' }}>
                {item?.customerFirmName || item?.customerName || '-'}
              </div>
              <div
                className="customerName"
                style={{ fontSize: '12px', color: '#8c8c8c' }}
              >
                {item?.customerName || '-'}
              </div>
            </div>
          </div>
        ),
        customerId: item?.customerId,
      };
    });
  };

  return (
    <div className="grow-customer-orders">
      <div className="grow-customer-orders-header">
        <CustomHeader
          heading={{ text: 'Orders' }}
          left={['heading']}
          right={['search', 'filter', 'break', 'calendar', 'pagination']}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.headDivision,
              ListInputItemOptions.orderStatus,
              ListInputItemOptions.customers,
              ListInputItemOptions.importSource,
              ListInputItemOptions.Ztag,
              ListInputItemOptions.sourceFilter,
            ],
            stringInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: () => fetchOrderList(true),
            renderSearchCard: () => null,
            searchData: ordersData?.order ?? [],
            showSearchCard: false,
            isLoading: isLoading,
            onCancelSearch: () => fetchOrderList(false),
            showEnterIcon: true,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          pagination={{
            startRecord: ordersData?.startRecord ?? 0,
            endRecord: ordersData?.endRecord ?? 0,
            totalRecords: ordersData?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil((ordersData?.totalRecords ?? 0) / pageSize),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
        />
      </div>
      <AppliedSmartFilterView />
      {isLoading ? (
        <TableSkeleton columnCount={4} />
      ) : ordersList?.length === 0 ? (
        <GrowCustomerDetailsNoInfo
          title="No Orders Found"
          image={SHARED_PNGS.NoOrdersImage}
        />
      ) : (
        <AllInclusiveTable
          wrapperClassName="fixActionColumn order-data-table"
          columns={columns}
          data={getRowCellDataMap(ordersList ?? [])}
        />
      )}
    </div>
  );
};
