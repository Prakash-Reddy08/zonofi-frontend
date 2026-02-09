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
  BulkImportListResponse,
  BulkImport,
  BulkImportStatus,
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
import React, {
  Dispatch,
  SetStateAction,
  useContext,
  useState,
  useEffect,
  useRef,
} from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import _, { isNull } from 'lodash';
import { TouchableOpacity, View } from 'react-native';
import { downloadOrder } from './download-order';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import { importedOrderConfig } from './importedTabColumnConfig';
import { useNavigate } from 'react-router-dom';
import './order-list.scss';
import { Avatar, Text } from 'react-native-paper';
import { ZoAvatar, ZoCustomerDetails } from '@zonofi/zo-components';
import { Tooltip } from '@mui/material';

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
  bulkImportsResponse?: BulkImportListResponse;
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
  bulkImportsResponse,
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
        // orderNo: {
        //   title: item?.orderMetaData?.refOrderNumber || '<N/A>',
        //   image:
        //     handleCheckBox && checkbox ? (
        //       <TouchableOpacity
        //         onPress={() => {
        //           selectedIds?.some((obj) => obj.id === item?.id)
        //             ? setSelectedIds?.(
        //                 selectedIds.filter((x) => x.id !== item?.id)
        //               )
        //             : setSelectedIds?.([
        //                 ...selectedIds,
        //                 {
        //                   id: item?.id,
        //                   docNumber: item?.orderMetaData?.refOrderNumber,
        //                 },
        //               ]);
        //         }}
        //         style={{
        //           paddingRight: 20,
        //           paddingLeft: 5,
        //         }}
        //       >
        //         <CustomSvg
        //           svg={
        //             selectedIds && selectedIds.some((obj) => obj.id === item.id)
        //               ? SVGS.CheckedComponent
        //               : SVGS.DefaultCheckComponent
        //           }
        //           colors={{}}
        //           height={15}
        //           width={15}
        //         />
        //         {/* <Image
        //         source={{
        //           uri: selectedIds.some((obj) => obj.id === item.id)
        //             ? SVGS.Checked
        //             : SVGS.DefaultCheck,
        //         }}
        //         style={{
        //           height: 15,
        //           width: 15,
        //         }}
        //       ></Image> */}
        //       </TouchableOpacity>
        //     ) : item.isSpecial ? (
        //       <img alt="special" src={SVGS.Special} />
        //     ) : null,
        //   textOverflowLimit: 50,
        //   isHyperLink: true,
        //   navigate: () =>
        //     handleNavigate(
        //       item.id,
        //       item?.customerId,
        //       item?.poFile?.importSource,
        //       item?.poFile?.id
        //     ),
        // },
        orderNo: (
          <div
            className="order-no-container primary-font-regular"
            onClick={() =>
              handleNavigate(
                item.id,
                item?.customerId,
                item?.poFile?.importSource,
                item?.poFile?.id
              )
            }
          >
            {/* Checkbox */}
            {handleCheckBox && checkbox ? (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  selectedIds?.some((obj) => obj.id === item?.id)
                    ? setSelectedIds?.(
                        selectedIds.filter((x) => x.id !== item?.id)
                      )
                    : setSelectedIds?.([
                        ...selectedIds,
                        {
                          id: item?.id,
                          refOrderNumber: item?.orderMetaData?.refOrderNumber,
                        },
                      ]);
                }}
                style={{
                  paddingRight: 8,
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <CustomSvg
                  svg={
                    selectedIds?.some((obj) => obj.id === item.id)
                      ? SVGS.CheckedComponent
                      : SVGS.DefaultCheckComponent
                  }
                  colors={{}}
                  height={15}
                  width={15}
                />
              </div>
            ) : item.isSpecial ? (
              <img alt="special" src={SVGS.Special} />
            ) : null}

            {/* Order Number */}
            <span
              className="order-no-text primary-font-regular"
              title={item?.orderMetaData?.refOrderNumber || 'N/A'}
            >
              {item?.orderMetaData?.refOrderNumber || 'N/A'}
            </span>
          </div>
        ),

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
        // customerName: (
        //   <div
        //     style={{
        //       display: 'flex',
        //       alignItems: 'center',
        //       gap: '8px',
        //       minWidth: '170px',
        //     }}
        //   >
        //     <ZoAvatar
        //       title={item?.customerFirmName || item?.customerName || '-'}
        //       shape="round"
        //     />
        //     <div
        //       style={{
        //         display: 'flex',
        //         flexDirection: 'column',
        //         gap: '0px',
        //         fontFamily: 'Segoe-UI-VF',
        //       }}
        //     >
        //       <div className="companyname" style={{ fontSize: '14px' }}>
        //         {item?.customerFirmName || item?.customerName || '-'}
        //       </div>
        //       <div
        //         className="customerName"
        //         style={{ fontSize: '12px', color: '#8c8c8c' }}
        //       >
        //         {item?.customerName || '-'}
        //       </div>
        //     </div>
        //   </div>
        // ),

        customerName: (() => {
          const firmNameRef = useRef<HTMLDivElement | null>(null);
          const customerNameRef = useRef<HTMLDivElement | null>(null);
          const [isFirmNameEllipsed, setIsFirmNameEllipsed] = useState(false);
          const [isCustomerNameEllipsed, setIsCustomerNameEllipsed] =
            useState(false);

          const companyName =
            item?.customerFirmName || item?.customerName || '-';
          const contactName = item?.customerName || '-';

          useEffect(() => {
            if (firmNameRef.current) {
              setIsFirmNameEllipsed(
                firmNameRef.current.scrollWidth >
                  firmNameRef.current.clientWidth
              );
            }
            if (customerNameRef.current) {
              setIsCustomerNameEllipsed(
                customerNameRef.current.scrollWidth >
                  customerNameRef.current.clientWidth
              );
            }
          }, [companyName, contactName]);

          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                minWidth: '180px',
              }}
            >
              <ZoAvatar title={companyName} shape="round" />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
              >
                {/* --- Company / Firm Name --- */}
                {isFirmNameEllipsed ? (
                  <Tooltip
                    title={companyName}
                    componentsProps={{
                      tooltip: {
                        sx: { fontSize: '12px', padding: '5px 10px' },
                      },
                    }}
                  >
                    <div
                      ref={firmNameRef}
                      style={{
                        fontSize: 14,
                        fontFamily: 'Segoe-UI-VF',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: 150,
                        cursor: 'pointer',
                      }}
                    >
                      {companyName}
                    </div>
                  </Tooltip>
                ) : (
                  <div
                    ref={firmNameRef}
                    style={{
                      fontSize: 14,
                      fontFamily: 'Segoe-UI-VF',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: 150,
                    }}
                  >
                    {companyName}
                  </div>
                )}

                {/* --- Customer / Contact Name --- */}
                {isCustomerNameEllipsed ? (
                  <Tooltip
                    title={contactName}
                    componentsProps={{
                      tooltip: {
                        sx: { fontSize: '12px', padding: '5px 10px' },
                      },
                    }}
                  >
                    <div
                      ref={customerNameRef}
                      style={{
                        fontSize: 12,
                        color: '#8C8C8C',
                        fontFamily: 'Segoe-UI-VF',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: 150,
                        cursor: 'pointer',
                      }}
                    >
                      {contactName}
                    </div>
                  </Tooltip>
                ) : (
                  <div
                    ref={customerNameRef}
                    style={{
                      fontSize: 12,
                      color: '#8C8C8C',
                      fontFamily: 'Segoe-UI-VF',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: 150,
                    }}
                  >
                    {contactName}
                  </div>
                )}
              </div>
            </div>
          );
        })(),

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

  const getTaskTag = (status: BulkImportStatus) => {
    switch (status) {
      case BulkImportStatus.ANALYSED:
      case BulkImportStatus.CONFIRMED:
      case BulkImportStatus.PROCESSING:
      case BulkImportStatus.SENT_TO_QUEUE:
      case BulkImportStatus.TRANSFORMED:
        return (
          <View
            style={{
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                color: '#5100C6',
                fontSize: 12,
                fontFamily: 'Segoe-UI-VF',
                fontWeight: 500,
              }}
            >
              {status}
            </Text>
          </View>
        );
      case BulkImportStatus.EXTRACTED:
        return (
          <View
            style={{
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                color: '#5100C6',
                fontSize: 12,
                fontFamily: 'Segoe-UI-VF',
                fontWeight: 500,
              }}
            >
              Extracted
            </Text>
          </View>
        );
      case BulkImportStatus.FAILED:
        return (
          <View
            style={{
              backgroundColor: '#C936311A',
              borderRadius: 4,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                color: '#C93631',
                fontSize: 12,
                fontFamily: 'Segoe-UI-VF',
                fontWeight: 500,
              }}
            >
              Failed
            </Text>
          </View>
        );
      case BulkImportStatus.SUCCESSFUL:
        return (
          <View
            style={{
              backgroundColor: 'rgb(204, 239, 224)',
              borderRadius: 4,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                color: 'rgb(19, 84, 57)',
                fontSize: 12,
                fontFamily: 'Segoe-UI-VF',
                fontWeight: 500,
              }}
            >
              Successful
            </Text>
          </View>
        );
      case BulkImportStatus.SKIPPED:
        return (
          <View
            style={{
              backgroundColor: '#FFF3DC',
              borderRadius: 4,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                color: '#B27800',
                fontSize: 12,
                fontFamily: 'Segoe-UI-VF',
                fontWeight: 500,
              }}
            >
              Skipped
            </Text>
          </View>
        );
      default:
        return (
          <View style={{}}>
            <span>{status}</span>
          </View>
        );
    }
  };
  const getImportedOrderCellDataMap = (data: BulkImport[]) => {
    return data.map((item, index) => {
      let isActive = true;
      if (
        (!isNull(item?.status) &&
          item?.status === BulkImportStatus.TRANSFORMED) ||
        item?.status === BulkImportStatus.EXTRACTED
      ) {
        isActive = false;
      }
      return {
        sNo: (bulkImportsResponse?.startRecord || 0) + index,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: isActive,
          navigate: () => {
            if (!isActive) return;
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
        status: item?.status ? getTaskTag(item?.status) : '-',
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
          ? getImportedOrderCellDataMap(bulkImportsResponse?.records ?? [])
          : getRowCellDataMap(data ?? [])
      }
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
