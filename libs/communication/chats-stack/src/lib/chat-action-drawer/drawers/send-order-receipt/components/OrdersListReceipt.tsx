import React from 'react';
import { ColumnConfig, ColumnKey, OrderData } from '@zonofi/seller-rtk-store';
import { Dispatch, SetStateAction } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { AllInclusiveTable, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { TouchableOpacity } from 'react-native-gesture-handler';
import moment from 'moment';
import { isEmpty } from 'lodash';

import { getFormattedAmount } from '@zonofi/common';
import { useReactTableCell } from '@zonofi/seller-utilities';

export interface OrdersListProps {
  data: OrderData[];
  setSortBy: (value: string) => void;
  sortDirection?: string;
  setSortDirection?: (value: string) => void;
  selectedIds?: { id: any; refOrderNumber: any }[];
  fetchOrderRes?: any;
  setSelectedIds?: Dispatch<SetStateAction<{}[]>>;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (
    id: number,
    customerId?: string,
    importSource?: string,
    poFileId?: string
  ) => void;
}

export const OrderListReceipt: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedIds = [],
  setSelectedIds,
  columnConfig,
  handleNavigate,
  fetchOrderRes,
}) => {
  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedIds?.length === data?.length) {
        setSelectedIds?.([]);
      } else {
        setSelectedIds?.(
          data?.map((orderdata) => {
            return {
              id: orderdata.id,
              refOrderNumber: orderdata?.orderMetaData?.refOrderNumber,
            };
          })
        );
      }
    },
  };
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    checkboxData
  );
  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status;
    }
  };
  const checkbox = true;

  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<N/A>',
          image: checkbox ? (
            <TouchableOpacity
              onPress={() => {
                selectedIds?.some((obj) => obj.id === item?.id)
                  ? setSelectedIds?.(
                      selectedIds.filter((x) => x.id !== item?.id)
                    )
                  : setSelectedIds?.([
                      ...selectedIds,
                      {
                        id: item?.id,
                        docNumber: item?.orderMetaData?.refOrderNumber,
                      },
                    ]);
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <CustomSvg
                svg={
                  selectedIds && selectedIds.some((obj) => obj.id === item.id)
                    ? SVGS.CheckedComponent
                    : SVGS.DefaultCheckComponent
                }
                colors={{}}
                height={15}
                width={15}
              />
              {/* <Image
                source={{
                  uri: selectedIds.some((obj) => obj.id === item.id)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              ></Image> */}
            </TouchableOpacity>
          ) : item.isSpecial ? (
            <img alt="special" src={SVGS.Special} />
          ) : null,
        },
        poNo: !isEmpty(item?.poFile) ? item?.poFile.poNumber : '-',
        orderDate: moment(item.documentDate).format('DD/MM/YYYY HH:mm:ss'),
        // status: (
        //   <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
        // ),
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
        customerName: {
          companyName: item?.customerFirmName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 100,
        },
        customerId: item?.customerId,
      };
    });
  };
  return (
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
