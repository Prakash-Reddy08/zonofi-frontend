import React, { useContext, useEffect, useRef, useState } from 'react';
import './pending-submitted-orders.scss';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import {
  dispatch,
  getWorkspaceId,
  getZoeyOrderStatus,
  updateZoeyOrderStatus,
  updateZoeyScreen,
  useAppSelector,
  useListOrdersMutation,
  getConfigByTableKey,
  OrderData,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  AllInclusiveTable,
  LoadingSpinner,
  OrderStatusEnum,
  TableSkeleton,
  ThemeContext,
  getFormattedAmount,
  getOrderStatusText,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';

export const PendingSubmittedOrders: React.FC = () => {
  const theme = useContext(ThemeContext).theme;

  const listRef = useRef<any>(null);
  const status = useAppSelector(getZoeyOrderStatus);
  const workspaceId = useAppSelector(getWorkspaceId);
  const columnConfig = useAppSelector(getConfigByTableKey('zoeyOrderList'));

  const [pageNo, setPageNo] = useState(1);
  const [orderList, setOrderList] = useState<OrderData[]>([]);

  const [fetch, response] = useListOrdersMutation();

  const { invoiceNo, invoiceValue, ...rest } = columnConfig || {};

  const columns = useReactTableCell(
    status !== OrderStatusEnum.BILLED ? rest : columnConfig
  );

  const onScroll = () => {
    console.log('scrolling');
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight;

      if (
        isNearBottom &&
        response?.data?.totalRecords &&
        orderList?.length < response?.data?.totalRecords
      ) {
        console.log('Reached bottom');
        setPageNo((prevState) => prevState + 1);
      }
    }
  };

  const getRowCellDataMap = (data: OrderData[]) => {
    return data?.map((order) => {
      return {
        orderNo: order?.orderMetaData?.refOrderNumber || '-',
        poNumber: order?.poFile?.poNumber || '-',
        orderDate: moment(order.documentDate).format('DD/MM/YYYY HH:mm:ss'),
        skuCount: order?.skucount,
        customerName: {
          companyName: order?.customerName,
          profilePic: '',
          status: '',
          onClick: () => {},
          textOverflowLimit: 100,
        },
        netOrderValue: getFormattedAmount(Number(order?.totalWithTax)),
        invoiceNo: order?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-',
        invoiceValue: getFormattedAmount(Number(order?.invoice?.totalAmount)),
      };
    });
  };

  useEffect(() => {
    if (status)
      fetch({
        params: { workspaceId },
        body: {
          workspaceId,
          customerId: '',
          sortBy: 'orderDate',
          sortDirection: 'DESC',
          filterModel: {
            status: [status],
          },
          includeCFA: true,
          includeCustomer: true,
          includeDivision: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeStatus: true,
          includeSummary: true,
          skip: 1,
          pageNo: pageNo,
          pageSize: 20,
          startDate: moment().subtract(7, 'days').format().toString(),
          endDate: moment().format().toString(),
          searchKeyword: '',
        },
      });
  }, [status, pageNo]);

  useEffect(() => {
    const listRefElement = listRef.current;

    if (listRefElement) {
      listRefElement.addEventListener('scroll', onScroll);

      // Clean-up
      return () => {
        listRefElement.removeEventListener('scroll', onScroll);
      };
    }
    return;
  }, [listRef?.current]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setOrderList((prevState) => {
        return [...prevState, ...response?.data?.order];
      });
    }
  }, [response]);

  console.log('listRef.current: ', listRef.current);

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-submitted-order">
        <div className="zoey-pending-submitted-order-header">
          <div
            className="zoey-pending-submitted-order-header-action"
            onClick={() => {
              dispatch(updateZoeyScreen('chat'));
              dispatch(updateZoeyOrderStatus(undefined));
            }}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              Back
            </span>
          </div>
        </div>
        <ZoeyPageCustomHeader
          heading={`${_.startCase(
            _.camelCase(
              getOrderStatusText(
                status || OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                theme
              )
            )
          )} Orders`}
          subheading=""
        />
        {response?.isLoading && pageNo === 1 ? (
          <TableSkeleton
            columnCount={status !== OrderStatusEnum.BILLED ? 6 : 8}
          />
        ) : orderList?.length === 0 ? (
          <div className="zoey-empty-page">
            <span style={theme.fontConfig.regular}>No Orders Found</span>
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(orderList || [])}
            containerRef={listRef}
          />
        )}
        {response?.isLoading && pageNo !== 1 ? (
          <LoadingSpinner size={'small'} />
        ) : null}
      </div>
    </ZoeyPageContainer>
  );
};
