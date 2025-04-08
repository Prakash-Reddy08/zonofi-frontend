import {
  OrderData,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
  useGetLoggedInUserType,
  ListErpUploadsResponseRecord,
  ListErpUploadsResponse,
  ListErpUploadsStatus,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { OrderDownloadButton } from './order-download-button';
import { OrderTag } from '../order-tag/order-tag';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  CustomSvg,
  ThemeContext,
  ALL_ROUTES,
} from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useContext, useState } from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import _, { isNull } from 'lodash';
import { TouchableOpacity } from 'react-native';
import { downloadOrder } from './download-order';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import { importedOrderConfig } from './importedTabColumnConfig';
import { useNavigate } from 'react-router-dom';
import './order-list.scss';
import { Avatar } from 'react-native-paper';
import { ZoAvatar, ZoCustomerDetails } from '@zonofi/zo-components';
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
  selectedTab?: number;
  listErpOrdersData?: ListErpUploadsResponse;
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
  selectedTab,
  listErpOrdersData,
  handleCheckBox,
  // showCheckboxes,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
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
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<N/A>',
          image:
            handleCheckBox && checkbox ? (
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
                fontFamily: 'Segoe-UI',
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
        // {
        //   companyName: item?.customerFirmName || item?.customerName || '-',
        //   profilePic: '',
        //   name: item?.customerName || '-',
        //   status: '',
        //   onClick: () => { },
        //   textOverflowLimit: 100,
        //   className: 'customer_Name',
        //   textStyle: { color: 'black', textDecoration: 'none', cursor: 'inherit' },
        // },
        customerId: item?.customerId,
      };
    });
  };

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            FAILED
          </span>
        );
      default:
        return <>-</>;
    }
  };
  const getImportedOrderCellDataMap = (
    data: ListErpUploadsResponseRecord[]
  ) => {
    return data.map((item, index) => {
      let isActive = true;
      if (
        (!isNull(item?.status) &&
          item?.status === ListErpUploadsStatus.PREPARING) ||
        item?.status === ListErpUploadsStatus.COLUMN_MAPPING_FOUND ||
        item?.status === ListErpUploadsStatus.EMPTY
      ) {
        isActive = false;
      }
      const columnMappingFailed =
        item?.status === ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND &&
        !isNull(item?.status);
      return {
        sNo: (listErpOrdersData?.startRecord || 0) + index,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: isActive || columnMappingFailed ? true : false,
          navigate: () => {
            navigate(
              `${ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}&fileName=${item?.fileName}&status=${item?.status}`
            );
          },
        },
        uploadedDate: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
        // noOfCustomers: item?.customerCount,
        noOfRecords: item?.totalRecords ?? '-',
        processed: item?.processedRecords ?? '-',
        notProcessed: item?.notProcessedRecords ?? '-',
        failed: item?.failedRecords ?? '-',
        status: item?.status ? getStatusTag(item?.status) : '-',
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
    selectedTab === 3 ? importedOrderConfig : columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );

  const columnDistributor = useReactTableCell(
    selectedTab === 3 ? importedOrderConfig : columnConfig,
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
      data={
        selectedTab === 3
          ? getImportedOrderCellDataMap(listErpOrdersData?.records ?? [])
          : getRowCellDataMap(data ?? [])
      }
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
