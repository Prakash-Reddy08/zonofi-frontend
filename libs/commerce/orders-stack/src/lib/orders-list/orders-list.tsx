import {
  OrderData,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { OrderDownloadButton } from './order-download-button';
import { useRef, useState } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
// import { OrderTag } from '../order-tag/order-tag';
import OrderTag from '../order-tag/order-tag';

import { PopupActions } from 'reactjs-popup/dist/types';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  Button,
  CustomPopUp,
  CustomSvg,
} from '@zonofi/shared';
import React, { Dispatch, SetStateAction } from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import _ from 'lodash';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import { downloadOrder } from './download-order';
import { OrderStatusTags, DownloadButton } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import { setPointerCapture } from 'konva/lib/PointerEvents';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface OrdersListProps {
  data: OrderData[];
  setSortBy: (value: string) => void;
  sortDirection?: string;
  setSortDirection?: (value: string) => void;
  selectedIds?: { id: any; refOrderNumber: any }[];
  fetchOrderRes?: any;
  setSelectedIds?: Dispatch<SetStateAction<{}[]>>;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (
    id: number,
    customerId?: string,
    importSource?: string,
    poFileId?: string
  ) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedIds,
  setSelectedIds,
  columnConfig,
  handleNavigate,
  fetchOrderRes,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [activeOrder, setActiveorder] = useState(null);
  const [highlight, setHighlight] = useState(false);
  const popupRef = useRef<PopupActions>();
  const loggedInUserType = useGetLoggedInUserType();
  const checkbox = loggedInUserType === 'principal';
  console.log('OrderListDetails');
  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedIds?.length === data?.length) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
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

  const DownloadView = ({
    orderId,
    refOrderNumber,
    invoices,
    customerId,
  }: {
    orderId: string;
    customerId: string;
    refOrderNumber: string;
    invoices: {
      id: string;
      invoiceNumber: string;
    }[];
  }) => (
    <TouchableOpacity>
      <OrderDownloadButton
        invoices={invoices}
        fromTable={true}
        onSubmit={(type: string, downloadtype: string) => {
          downloadOrder({
            workspaceId: selectedPrincipal?.sellerId,
            orderId,
            fileName: refOrderNumber,
            customerId:
              customerId || selectedCustomer?.id || selectedPrincipal?.inviteId,
            type: type,
            downloadtype: downloadtype,
          });
        }}
        id={0}
      />
    </TouchableOpacity>
  );

  const handleActiveOrder = (orderId) => {
    setActiveorder(orderId);
  };

  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<N/A>',
          image: checkbox ? (
            <TouchableOpacity
              onPress={() => {
                selectedIds?.some((obj) => obj.id === item?.id)
                  ? setSelectedIds(selectedIds.filter((x) => x.id !== item?.id))
                  : setSelectedIds([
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

          isHyperLink: true,
          navigate: () =>
            handleNavigate(
              item.id,
              item?.customerId,
              item?.poFile?.importSource,
              item?.poFile?.id
            ),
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
        download: (
          <DownloadView
            orderId={item?.id?.toString()}
            customerId={item?.customerId ?? ''}
            refOrderNumber={
              item?.orderMetaData?.refOrderNumber || item?.id?.toString()
            }
            invoices={
              item?.invoiceSummary?.invoices?.map(
                ({ invoiceId, invoiceNumber }) => ({
                  id: invoiceId || '',
                  invoiceNumber,
                })
              ) ?? []
            }
          />
        ),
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
        Ztag: (
          <OrderTag
            orderRes={item?.tags}
            itemProp={item?.id}
            fetchOrderRes={fetchOrderRes}
            activateOrder={activeOrder}
            handleActiveorder={handleActiveOrder}
          />
        ),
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

  const columnsPrincipal = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );

  const columnDistributor = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  const columns =
    loggedInUserType !== 'principal' ? columnDistributor : columnsPrincipal;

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

export default OrdersList;

const styles = EStyleSheet.create({
  icon: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});
