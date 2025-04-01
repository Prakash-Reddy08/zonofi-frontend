import {
  OrderData,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
  useGetLoggedInUserType,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { OrderDownloadButton } from './order-download-button';
import { OrderTag } from '../order-tag/order-tag';
import { AllInclusiveTable, SHARED_SVGS, CustomSvg } from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useState } from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import _ from 'lodash';
import { TouchableOpacity, View } from 'react-native';
import { downloadOrder } from './download-order';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import './order-list.scss';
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
  handleCheckBox?: boolean;
  // showCheckboxes: boolean;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedIds = [],
  setSelectedIds,
  columnConfig,
  handleNavigate,
  fetchOrderRes,
  handleCheckBox,
  // showCheckboxes,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [activeOrder, setActiveorder] = useState(null);
  const loggedInUserType = useGetLoggedInUserType();
  const checkbox = loggedInUserType === 'principal';
 
  // const checkbox = loggedInUserType === 'principal' && showCheckboxes;

  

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

  const DownloadView = ({
    orderId,
    refOrderNumber,
    invoices,
    customerId,
    poFileId,
  }: {
    orderId: string;
    customerId: string;
    poFileId: string;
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
            poFileId: poFileId,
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

    const getOrderStatusBackgroundColor = (orderStatus: OrderStatusEnum) => {
      switch (orderStatus) {
        case OrderStatusEnum.DRAFT:
          return '#F0F0F0';
        case OrderStatusEnum.SUBMITTED:
          return '#CCEFE0';
        case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
          return '#CCEFE0';
        case OrderStatusEnum.SUBMITTED_BY_SALES:
          return '#CCEFE0';
        case OrderStatusEnum.SUBMITTED_BY_CFA:
          return '#CCEFE0';
        case OrderStatusEnum.APPROVED:
          return '#EBF6FD';
        case OrderStatusEnum.APPROVED_BY_CFA:
          return '#EBF6FD';
        case OrderStatusEnum.CONFIRMED:
          return '#FFEFD5';
        case OrderStatusEnum.REJECTED_BY_CFA:
          return '#FFE6E6';
        case OrderStatusEnum.BILLED:
          return '#DFF0D8';
        case OrderStatusEnum.DISPATCHED:
          return '#FFF3CD';
        case OrderStatusEnum.PARSING_FAILED:
          return '#FCEBE7';
        case OrderStatusEnum.REJECTED_BY_CFA:
          return '#FCEBE7';
        case OrderStatusEnum.PRODUCT_NOT_FOUND:
          return '#FCEBE7';
        case OrderStatusEnum.CANCELLED:
          return '#FCEBE7';
        default:
          return '#E0E0E0'; // Default Grey
      }
    };

    const getOrderStatusTextColor = (orderStatus: OrderStatusEnum) => {
      switch (orderStatus) {
        case OrderStatusEnum.DRAFT:
          return '#1F1F1F';
        case OrderStatusEnum.ADDING_ITEMS:
          return '#1F1F1F';
        case OrderStatusEnum.SUBMITTED:
          return '#135439';
        case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
          return '#135439';
        case OrderStatusEnum.SUBMITTED_BY_SALES:
          return '#135439';
        case OrderStatusEnum.SUBMITTED_BY_CFA:
          return '#135439';
        case OrderStatusEnum.APPROVED:
          return '#32A7E8';
        case OrderStatusEnum.APPROVED_BY_CFA:
          return '#32A7E8';
        case OrderStatusEnum.CONFIRMED:
          return '#D2691E';
        case OrderStatusEnum.REJECTED_BY_CFA:
          return '#D32F2F';
        case OrderStatusEnum.BILLED:
          return '#3C763D';
        case OrderStatusEnum.DISPATCHED:
          return '#856404';
        case OrderStatusEnum.PARSING_FAILED:
          return '#631805';
        case OrderStatusEnum.REJECTED_BY_CFA:
          return '#631805';
        case OrderStatusEnum.PRODUCT_NOT_FOUND:
          return '#631805';
        case OrderStatusEnum.CANCELLED:
          return '#631805';
        default:
          return '#333333'; // Default Dark Grey
      }
    };

    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<N/A>',
          image: handleCheckBox &&  checkbox ? (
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
          // <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
          <OrderStatusTags
            orderStatus={getStatus(item.status)}
            inList={true}
            fontSize={12}
            // isBold
            outerStyle={{
              backgroundColor: getOrderStatusBackgroundColor(item.status as OrderStatusEnum),
              paddingHorizontal: 0,
              paddingVertical: 4,
              borderRadius: 4,
            }}
            textColor={getOrderStatusTextColor(item.status as OrderStatusEnum)}
          />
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
            poFileId={item?.poFile.id ?? ''}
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
        customerName:
        {
          companyName: item?.customerFirmName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => { },
          textOverflowLimit: 100,
          className: 'customer_Name',
          textStyle: { color: 'black', textDecoration: 'none', cursor:'inherit' },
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
      wrapperClassName="fixActionColumn order-data-table"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
