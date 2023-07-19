/* eslint-disable-next-line */
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  ReturnDrafts,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import DownloadButton from '../download-button/download-button';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { Text, TouchableOpacity, View } from 'react-native';
import ReturnTypeTag from '../return-type-tag/return-type-tag';
import ReturnTooltipTag from '../return-tooltip-tag/return-tooltip-tag';
import OrderTypeTag from '../order-type-tag/order-type-tag';

export interface ReturnsDraftsListProps {
  data: ReturnDrafts[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const ReturnsDraftsList: React.FC<ReturnsDraftsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const DownloadView = ({
    orderId,
    invoiceIds,
  }: {
    orderId: string;
    invoiceIds?: string[];
  }) => (
    <TouchableOpacity>
      <DownloadButton
        // invoices={invoiceIds.map((x) => ({ id: x, invoiceNumber: '' }))}
        fromTable={true}
        onSubmit={() => { }}
        id={0}
      />
    </TouchableOpacity>
  );

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  const getRowCellDataMap = (returns: ReturnDrafts[]) => {
    return returns.map((item) => {
      return {
        id: item?.id,
        date: moment(item?.documentDate).format('DD/MM/YYYY'),
        status: (
          <OrderStatusTags
            orderStatus={getStatus(item?.status)}
            inList={true}
          />
        ),
        returnOrderNo: (
          <TouchableOpacity>
            <Text
              style={{
                fontSize: 16,
                color: theme.table.underline,
                ...theme.fontConfig.regular,
                padding: 0,
                margin: 0,
                marginBottom: 3,
                textDecorationLine: 'underline',
              }}
              onPress={() => { }}
            >
              {item?.returnOrderNo}
            </Text>
            {!_.isEmpty(item?.importSource) ? (
              <OrderTypeTag type={item?.importSource} category="Return" />
            ) : null}
            {item?.templateNotFound && <ReturnTooltipTag tagType={'TEMPLATE NOT FOUND'} />}
            {item?.ticketCreated && <ReturnTooltipTag tagType={'TICKET CREATED'} />}
          </TouchableOpacity>
        ),
        erpOrderNumber: item?.erpOrderNumber,
        batchCount: item?.batchCount,
        importSource: item?.importSource,
        returnAmt: getFormattedAmount(Number(item?.returnAmt)),
        customerName: {
          companyName: item?.customerName,
          profilePic: '',
          status: '',
          onClick: () => { },
        },
        download: (
          <DownloadView orderId={item?.id?.toString()} invoiceIds={[]} />
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
    />
  );
};

export default ReturnsDraftsList;
