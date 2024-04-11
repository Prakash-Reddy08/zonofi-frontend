import React, { useContext, useEffect } from 'react';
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
  const status = useAppSelector(getZoeyOrderStatus);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetch, response] = useListOrdersMutation();
  const columnConfig = useAppSelector(getConfigByTableKey('zoeyOrderList'));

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
          pageNo: 1,
          pageSize: 20,
          startDate: moment().subtract(7, 'days').format().toString(),
          endDate: moment().format().toString(),
          searchKeyword: '',
        },
      });
  }, [status]);

  const { invoiceNo, invoiceValue, ...rest } = columnConfig || {};

  const columns = useReactTableCell(
    status !== OrderStatusEnum.BILLED ? rest : columnConfig
  );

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
        {response?.isLoading ? (
          <TableSkeleton
            columnCount={status !== OrderStatusEnum.BILLED ? 6 : 8}
          />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(response?.data?.order || [])}
          />
        )}
      </div>
    </ZoeyPageContainer>
  );
};
