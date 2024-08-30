import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import _, { isArray, isNaN, isString } from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  AllInclusiveTable,
  colors,
  TableSkeleton,
  ALL_ROUTES,
} from '@zonofi/shared';
import {
  useAppSelector,
  getWorkspaceId,
  useLazyGetNotificationsQuery,
  getConfigByTableKey,
  getWorkspace,
  getPaginationKey,
  updatePaginationKey,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useJsonToCsv } from 'react-json-csv';
import { BulkUploadHeader } from '@zonofi/commerce-bulk-upload-stack';
import { SVGS } from '@zonofi/commerce-design-system';
import { useNavigate, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { InvoiceStatusTags } from '@zonofi/commerce-common';

export const UploadedBulkFileView: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const pagination = useAppSelector(getPaginationKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const entity = searchParams.get('entity');
  const fileName = searchParams.get('fileName');

  const [formattedData, setFormattedData] = useState([]);

  const [fetchRecords, recordsResponse] = useLazyGetBulkImportDataQuery();

  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

  const [selectedTab, setSelectedTab] = useState(0);
  const { saveAsCsv } = useJsonToCsv();

  const headers: any = {};

  const [editableData, setEditableData] = useState<any>([]);

  const screenColumnConfig = useMemo(() => {
    switch (entity) {
      case 'CFA_MASTER':
        return 'bulkCfaUpload';
      case 'DIVISION_MASTER':
        return 'bulkDivisionUpload';
      case 'HEADER_DIVISION_MASTER':
        return 'bulkHeadDivisionUpload';
      case 'PRODUCT_MASTER':
        return 'bulkProductUpload';
      case 'CUSTOMER_MASTER':
        return 'bulkCustomerUpload';
      case 'LEDGER_DETAILS':
        return 'bulkLedgerUpload';
      case 'INVOICE_INBOUND':
        return 'bulkInvoiceUpload';
      default:
        return 'bulkCfaUpload';
    }
  }, [entity]);

  const getData = (entity, data) => {
    switch (entity) {
      case 'CFA_MASTER':
        return data?.map((i) => {
          return {
            cfaName: i?.supplierName ?? '',
            cfaCode: i?.fulfillmentLocationCode ?? '',
            mobileNumber: i?.phone ?? '',
            email: i?.email ?? '',
            pinCode: i?.postalCode ?? '',
            state: i?.stateCode ?? '',
            city: i?.cityName ?? '',
          };
        });
      case 'DIVISION_MASTER':
        return data?.map((i) => {
          return {
            divisionName: i?.name ?? '',
            divisionCode: i?.code ?? '',
            headDivisionName: i?.headDivisionCode ?? '',
          };
        });
      case 'HEADER_DIVISION_MASTER':
        return data?.map((i) => {
          return {
            headDivisionName: i?.name ?? '',
            headDivisionCode: i?.code ?? '',
          };
        });
      case 'LEDGER_DETAILS':
        return data?.map((item) => {
          return {
            docNumber: item?.docNumber ? item?.docNumber : '',
            customerCode: item?.customerCode ? item?.customerCode : '',
            customerFirmName: item?.customerFirmName
              ? item?.customerFirmName
              : '',
            transactionType: item?.transactionType ? item?.transactionType : '',
            transactionAmount: item?.transactionAmount
              ? item?.transactionAmount
              : '',
            transactionDate: item?.transactionDate
              ? moment(item?.transactionDate).format('YYYY-MM-DD')
              : '',
            docReferenceNumber: item?.docNumberAmountClearedList?.[0]?.docNumber
              ? item?.docNumberAmountClearedList?.[0]?.docNumber
              : '',
            narration: item?.narration ? item?.narration : '',
            transactionReferenceCode: item?.transactionReferenceCode
              ? item?.transactionReferenceCode
              : '',
            invoiceReferenceNumber: item?.invoiceReferenceNumber
              ? item?.invoiceReferenceNumber
              : '',
            clearingDocNumber: item?.clearingDocNumber
              ? item?.clearingDocNumber
              : '',
            clearingDate: item?.clearingDate
              ? moment(item?.clearingDate).format('YYYY-MM-DD')
              : '',
            chequeReferenceNumber: item?.chequeReferenceNumber
              ? item?.chequeReferenceNumber
              : '',
            amountCleared: item?.docNumberAmountClearedList?.[0]?.amountCleared
              ? item?.docNumberAmountClearedList?.[0]?.amountCleared
              : '',
            dueDate: item?.dueDate
              ? moment(item?.dueDate).format('YYYY-MM-DD')
              : '',
            rpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',
          };
        });
      case 'PRODUCT_MASTER':
        return data?.map((i) => {
          return {
            productName: i?.name ?? '',
            description: i?.shortDescription ?? '',
            skuCode: i?.sku ?? '',
            upcCode: i?.upcCode ?? '',
            hsnCode: i?.hsnCode ?? '',
            headDivisionCode: '',
            divisionCode:
              `"${i?.divisionCFACodes
                ?.map((i) => i?.divisionCode)
                ?.join(',')}"` ?? '',
            manufacturingDate: i?.manufacturingDate
              ? moment(i?.manufacturingDate).format('DD-MM-YYYY')
              : '',
            expiryDate: i?.expiryDate
              ? moment(i?.expiryDate).format('DD-MM-YYYY')
              : '',
            expiryBeforeAfter: i?.bestBeforeOrAfter ?? '',
            expiryPeriod: i?.bestAfter ?? '',
            buyerPrice: i?.listPrice / 100 ?? '',
            sellerPrice: i?.PTR / 100 ?? '',
            mrp: i?.MRP / 100 ?? '',
            taxCategory: i?.taxCategoryCode ?? '',
            minOrderQuantity: i?.minOrderQty ?? '',
            maxOrderQuantity: i?.maxOrderQty ?? '',
            baseUnitOfMeasurement: i?.baseUom ?? '',
            quantity: i?.quantity ?? '',
            packSize: i?.packSize ?? '',
            quantityMultiplier: i?.qtyMultiplier ?? '',
            currentStock: i?.stock ?? '',
            cfaInventory: '',
            sales: i?.sales ?? '',
            inventoryDays: '',
            sortOrder: i?.sortOrder ?? '',
            shelfLife: i?.minRemShelfLife ?? '',
            conditions: i?.condition ?? '',
            warrantyInformation: i?.warrentyInformation ?? '',
            grossWeight: i?.grossWeight ?? '',
            netWeight: i?.grossWeight ?? '',
            volume: i?.volume ?? '',
            cfa:
              `"${i?.divisionCFACodes?.map((i) => i?.cfaCode)?.join(',')}"` ??
              '',
          };
        });
      case 'CUSTOMER_MASTER':
        return data?.map((i) => {
          return {
            firmName: i?.companyName ?? '',
            customerName: i?.name ?? '',
            customerCode: i?.distributorCode ?? '',
            mobileNumber: i?.phone ? i?.phone.slice(3) : '',
            email: i?.email ?? '',
            gstNumber: i?.gstin ?? '',
            cstNumber: i?.CSTNumber ?? '',
            licenseNumber: i?.dlNumber ?? '',
            licenseExpiryDate: i?.dlExpiry ?? '',
            grossCreditLimit: i?.grossCreditLimit ?? '',
            creditLimitPeriod: i?.creditLimitPeriod ?? '',
            cfa: `"${i?.cfa?.map((i) => i?.cfaCode)?.join(',')}"` ?? '',
            division:
              `"${i?.cfa[0]?.divisionCodes?.map((i) => i?.code).join(',')}"` ??
              '',
            addressLine1: i?.address1 ?? '',
            addressLine2: i?.address2 ?? '',
            pinCode: i?.postalCode ?? '',
            state: i?.stateCode ?? '',
            city: i?.cityName ?? '',
            shippingAddressIsSameAsPhysicalAddress: '',
            shippingAddressLine1: i?.shippingAddress1 ?? '',
            shippingAddressLine2: i?.shippingAddress2 ?? '',
            shippingPinCode: i?.pincode ?? '',
            shippingCity: i?.city ?? '',
            shippingState: i?.state ?? '',
          };
        });
      default:
        return {};
    }
  };

  const columnConfig = useAppSelector(getConfigByTableKey(screenColumnConfig));
  const filteredColumns = { ...columnConfig };
  delete filteredColumns.actions;
  const selectedConfig: any = {
    rowNo: { name: 'Row No' },
    ...filteredColumns,
    reason: { name: 'Reason', field: 'component' },
    taskStatus: { name: 'Task Status' },
  };

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const navigate = useNavigate();

  const workspaceDetails = useAppSelector(getWorkspace);

  const companyCode = workspaceDetails?.code;

  const handleNavigate = () => {
    // navigate(-1);
  };

  const Processing = 0;

  const Failed = formattedData?.filter((i) => i?.status === 'FAILED')?.length;

  const tabs = [
    `All (${formattedData?.length})`,
    `Processing (${Processing})`,
    `Failed (${Failed})`,
  ];

  const columns = useReactTableCell(
    selectedConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  useEffect(() => {
    if (fileDataResponse?.isSuccess) {
      if (fileDataResponse?.data?.signedURL) {
        window.open(fileDataResponse?.data?.signedURL);
      } else {
        let data = fileDataResponse?.data?.records?.[0]?.ledgerDetails
          ? fileDataResponse?.data?.records?.[0]?.ledgerDetails
          : fileDataResponse?.data?.records
          ? fileDataResponse?.data?.records
          : [];
        if (fileDataResponse?.data?.records[0]?.customerDetails) {
          data = fileDataResponse?.data?.records?.map((i) => {
            const newObj = {
              ...i,
              ...i?.customerDetails,
              ...i?.customerDetails?.physicalAddress,
              ...i?.customerDetails?.shippingAddress,
              cfa: i?.cfa,
            };

            delete newObj.creditLimitDetails;
            delete newObj.customerDetails;
            delete newObj.phone2;
            delete newObj.physicalAddress;
            delete newObj.shippingAddress;
            return newObj;
          });
        }

        if (fileDataResponse?.data?.records[0]?.productVariants) {
          data = fileDataResponse?.data?.records?.map((i) => {
            const newObj = {
              ...i,
              ...i?.productAttributes[0],
              ...i?.productVariants[0],
            };

            delete newObj.customFields;
            delete newObj.productAttributes;
            delete newObj.facets;
            delete newObj.productVariants;
            return newObj;
          });
        }

        const newArr = getData(fileDataResponse?.data?.entity, data) ?? [];

        const csvArray = newArr?.map(function (el) {
          const val = Object.assign({}, el);

          Object.keys(val).map(function (key) {
            if (key?.toLowerCase() !== 'workspaceid') {
              // eslint-disable-next-line no-self-assign
              val[key] = val[key];
              headers[key] = _.startCase(key);
            }
          });

          return val;
        });

        const csvReport = {
          data: csvArray ?? [],
          fields: headers,
          filename: fileDataResponse?.data?.fileName?.replace(/\.csv$/, ''),
        };

        saveAsCsv({ ...csvReport });
      }
    }
  }, [fileDataResponse]);

  useEffect(() => {
    const filteredData =
      selectedTab === 0
        ? formattedData
        : selectedTab === 1
        ? []
        : formattedData?.filter((i) => i?.status === 'FAILED');
    setEditableData(filteredData);
  }, [selectedTab, formattedData]);

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerSearchList('keyEnter');
  };

  useEffect(() => {
    fetchRecords({
      uploadBatchId: id,
      params: {
        entity: entity,
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [id, pageNo, pageSize]);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getTaskTag = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#CBC3E3',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#5100C6', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'uploading':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#d6d4fa',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#3356E8', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'failed':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#FFD6D2',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#C93631', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'success':
      case 'successful':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#E0FFD2',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#4F9E52', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'skipped':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#FFF3DC',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#B27800', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      default:
        return <View style={{}}>-</View>;
    }
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item: any, index: any) => {
      let divisionCode = '-';
      let cfaCodes;
      if (item?.divisionCFACodes?.length) {
        divisionCode = item?.divisionCFACodes?.[0]?.divisionCode;
      }
      if (item?.divisionCFACodes?.length) {
        cfaCodes = item?.divisionCFACodes?.map((i) => i?.cfaCode);
      } else {
        cfaCodes = '-';
      }
      return {
        rowNo: recordsResponse?.data?.startRecord + index,
        cfaName: {
          companyName: item?.supplierName,
          profilePic: item?.profilePic,
          status: '',
          textOverflowLimit: 40,
          isHyperLink: false,
          swapIcon: true,
        },
        cfaCode: item?.fulfillmentLocationCode
          ? item?.fulfillmentLocationCode
          : '',
        mobileNumber: item?.mobileNumber
          ? item?.mobileNumber
          : item?.phone
          ? '+91 ' + item?.phone?.substring(3)
          : '',
        email: item?.email ? item?.email : item?.customerDetails_email ?? '',
        pinCode: item?.postalCode
          ? item?.postalCode
          : item?.pinCode
          ? item?.pinCode
          : '',
        state: item?.stateCode ? item?.stateCode : '',
        country: item?.country ? item?.country : '',
        city: item?.cityName ? item?.cityName : item?.city ? item?.city : '',
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
        code: item?.code,
        divisionName: item?.divisionName,

        headerDivision: item?.headDivisionCode,
        headerDivisionName: item?.name,

        productName: item?.name,

        description: item?.description
          ? item?.description
          : item?.productVariants_shortDescription
          ? item?.productVariants_shortDescription
          : '',
        skuCode:
          item?.productVariants?.[0]?.sku ?? item?.productVariants_sku ?? '-',
        upcCode: item?.productVariants?.[0]?.upcCode ?? '-',
        hsnCode:
          item?.productVariants?.[0]?.hsnCode ??
          item?.productVariants_hsnCode ??
          '-',
        manufacturingDate: item?.productVariants?.[0]?.manufacturingDate
          ? moment(item?.productVariants?.[0]?.manufacturingDate).format(
              'DD-MM-YYYY'
            )
          : '',
        expiryDate: item?.productVariants?.[0]?.expiryDate
          ? moment(item?.productVariants?.[0]?.expiryDate).format('DD-MM-YYYY')
          : '',
        expiryBeforeAfter: item?.productVariants?.[0]?.bestBeforeOrAfter,
        expiryPeriod: item?.productVariants?.[0]?.bestAfter,
        buyerPrice: !isNaN(item?.productVariants?.[0]?.price / 100)
          ? item?.productVariants?.[0]?.price / 100
          : 0,
        sellerPrice: !isNaN(item?.productVariants?.[0]?.PTR / 100)
          ? getFormattedAmount(item?.productVariants?.[0]?.PTR / 100)
          : !isNaN(item?.productVariants_listPrice / 100)
          ? getFormattedAmount(item?.productVariants_listPrice / 100)
          : 0,
        mrp: !isNaN(item?.productVariants?.[0]?.MRP / 100)
          ? item?.productVariants?.[0]?.MRP / 100
          : 0,
        taxCategory: item?.productVariants?.[0]?.taxCategoryCode,
        minOrderQuantity: item?.productVariants?.[0]?.minOrderQty,
        maxOrderQuantity: item?.productVariants?.[0]?.maxOrderQty,
        baseUnitOfMeasurement: item?.productVariants?.[0]?.baseUom,
        quantity: item?.productVariants?.[0]?.quantity,
        packSize: item?.productVariants?.[0]?.packSize,
        quantityMultiplier: item?.productVariants?.[0]?.qtyMultiplier,
        currentStock: item?.productVariants?.[0]?.stock,
        cfaInventory: item?.productVariants?.[0]?.cfaInventory ?? '-',
        sales: item?.productVariants?.[0]?.sales,
        inventoryDays: item?.productVariants?.[0]?.inventoryDays ?? '-',
        sortOrder: item?.productVariants?.[0]?.sortOrder,
        shelfLife: item?.productVariants?.[0]?.minRemShelfLife,
        conditions: item?.productVariants?.[0]?.condition,
        warrantyInformation: item?.productVariants?.[0]?.warrentyInformation,
        grossWeight: item?.productVariants?.[0]?.grossWeight,
        netWeight: item?.productVariants?.[0]?.netWeight,
        volume: item?.productVariants?.[0]?.volume ?? '-',
        headDivisionCode: '-',
        divisionCode: item?.code || divisionCode,
        headDivisionName: item?.headDivisionCode
          ? item?.headDivisionCode
          : item?.name
          ? item?.name
          : '',
        headDivisioncode: item?.code,
        firmName: item?.companyName ?? item?.customerDetails_companyName ?? '-',
        customerName: item?.name ?? item?.customerDetails_name ?? '-',
        customerCode: item?.distributorCode || item?.customerCode,
        gstNumber: item?.gstin ?? item?.customerDetails_gstin ?? '-',
        cstNumber: item?.CSTNumber,
        licenseNumber: item?.dlNumber,
        licenseExpiryDate: item?.dlExpiry,
        division: item?.cfa?.[0]?.divisionCodes?.map((i) => i?.code)?.join(','),
        grossCreditLimit: item?.grossCreditLimit,
        creditLimitPeriod: item?.creditLimitPeriod,
        cfa: isArray(cfaCodes)
          ? cfaCodes?.join(',')
          : item?.cfa?.map((i) => i?.cfaCode)?.join(','),
        addressLine1: item?.physicalAddress?.address1,
        addressLine2: item?.physicalAddress?.address2,
        shippingAddressIsSameAsPhysicalAddress:
          item?.shippingAddressIsSameAsPhysicalAddress ?? '-',
        shippingAddressLine1: item?.shippingAddress?.shippingAddress1,
        shippingAddressLine2: item?.shippingAddress?.shippingAddress2,
        shippingPinCode: item?.shippingAddress?.pincode,
        shippingCity: item?.shippingAddress?.city,
        shippingState: item?.shippingAddress?.state,
        cfaCodes: cfaCodes,
        customerFirmName: item?.customerFirmName ? item?.customerFirmName : '',
        transactionType: item?.transactionType ? item?.transactionType : '',
        transactionDate: item?.transactionDate ? item?.transactionDate : '',
        docNumber: item?.docNumber ? item?.docNumber : '',
        docReferenceNumber: item?.docNumberAmountClearedList?.[0]?.docNumber
          ? item?.docNumberAmountClearedList?.[0]?.docNumber
          : '',
        transactionAmount: item?.transactionAmount
          ? item?.transactionAmount
          : '',
        narration: item?.narration ? item?.narration : '',
        transactionReferenceCode: item?.transactionReferenceCode
          ? item?.transactionReferenceCode
          : item?.transactionRefCode
          ? item?.transactionRefCode
          : '',
        invoiceReferenceNumber: item?.invoiceReferenceNumber
          ? item?.invoiceReferenceNumber
          : item?.invoiceRefNum
          ? item?.invoiceRefNum
          : '',
        clearingDocNumber: item?.clearingDocNumber
          ? item?.clearingDocNumber
          : item?.clearingDocNum
          ? item?.clearingDocNum
          : '',
        clearingDate: item?.clearingDate
          ? moment(item?.clearingDate).format('YYYY-MM-DD')
          : '',
        chequeReferenceNumber: item?.chequeRefNum ? item?.chequeRefNum : '',
        amountCleared: item?.docNumberAmountClearedList?.[0]?.amountCleared
          ? item?.docNumberAmountClearedList?.[0]?.amountCleared
          : '',
        dueDate: item?.dueDate
          ? moment(item?.dueDate).format('YYYY-MM-DD')
          : '',
        rpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',

        invoiceCustomerName: item?.customerName || '-',
        invoiceNumber: item?.docNumber || '-',
        invoiceDate: item?.invoiceDate || '-',
        invoiceAmt: getFormattedAmount(item?.invoiceAmount),
        invoiceStatus: (
          <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />
        ),
        reason: item?.mdmerror?.message ? (
          <View style={{ minWidth: 230 }}>
            <Text>{item?.mdmerror?.message}</Text>
          </View>
        ) : (
          '-'
        ),
      };
    });
  };

  useEffect(() => {
    if (recordsResponse?.isSuccess) {
      const newParsedArray = recordsResponse?.data?.records?.map((i) => {
        let newObj = {
          ...i,
          mdmerror: { ...i?.mdmerror },
          entityObj: JSON.parse(i?.entityObj),
          status: i?.isMsgConsumed ? 'SUCCESS' : 'FAILED',
        };
        if (entity === 'CUSTOMER_MASTER') {
          newObj = {
            ...newObj,
            ...newObj.entityObj?.data,
            ...newObj.entityObj?.data?.customerDetails,
          };
          delete newObj.entityObj?.data.customerDetails;
          return newObj;
        }
        if (entity === 'LEDGER_DETAILS') {
          newObj = {
            ...newObj,
            ...newObj.entityObj?.data?.ledgerDetails?.[0],
            docNumberAmountClearedList: isString(
              newObj.entityObj?.data?.ledgerDetails?.[0]
                ?.docNumberAmountClearedList
            )
              ? JSON.parse(
                  newObj.entityObj?.data?.ledgerDetails?.[0]
                    ?.docNumberAmountClearedList
                )
              : newObj.entityObj?.data?.ledgerDetails?.[0]
                  ?.docNumberAmountClearedList,
          };
          return newObj;
        }
        return {
          ...newObj,
          ...newObj.entityObj?.data,
          status: newObj?.status,
          mdmerror: { ...newObj?.mdmerror },
        };
      });
      setFormattedData(newParsedArray);
      setEditableData(newParsedArray);
    }
  }, [recordsResponse]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <BulkUploadHeader
        goBack={() => navigate(ALL_ROUTES.BULK_IMPORTS.path)}
        goBackText={`${fileName}`}
        redirectToMapping={false}
        showDownload={true}
        handleDownload={() =>
          getUploadedFileData({
            uploadBatchId: id,
            companyCode: companyCode,
          })
        }
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
          borderRadius: 6,
          margin: 10,
          marginTop: 0,
          flex: 1,
          overflow: 'hidden',
        }}
      >
        <div style={{ paddingLeft: 20 }}>
          <CustomHeader
            left={['tabs']}
            right={['search', 'filter', 'pagination']}
            headingStyle={{
              fontSize: 16,
              fontFamily: theme.fontConfig.bold.fontFamily,
            }}
            pagination={{
              startRecord: recordsResponse?.data?.startRecord,
              endRecord: recordsResponse?.data?.endRecord,
              totalRecords: recordsResponse?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                recordsResponse?.data?.totalRecords / pageSize
              ),
              setPageSize: onSelectPage,
              pageSize: pageSize,
            }}
            filter={{
              listInputItemOptions: [],
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              searchData: searchData ?? [],
            }}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
            }}
          />
          <AppliedSmartFilterView />
        </div>
        {recordsResponse?.isFetching || recordsResponse?.isLoading ? (
          <div style={{ display: 'flex', flex: 1 }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? []) ?? []}
            wrapperClassName="fixActionColumn"
          />
        )}
      </div>
    </div>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    // @ts-ignore
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  text2: {
    fontSize: 14,
    color: '#808285',
    marginBottom: 20,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderRadius: 5,
    marginTop: 20,
    width: '85.5%',
    marginBottom: '2%',
  },

  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  notificationsContainer: {
    // height: 364,
    width: '98%',
    display: 'flex',
    borderRadius: 4,
    borderColor: '#DFE0E0',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
    marginBottom: 20,
  },
  paddingRow: {
    paddingLeft: 8,
    paddingVertical: 6,
    paddingRight: 12,
  },
  popupContainer: {
    shadowColor: colors.black.color,
    shadowOpacity: 0.29,
    shadowRadius: 12,
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: colors.white.color,
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
    paddingVertical: 6,
    minWidth: 100,
  },
});
