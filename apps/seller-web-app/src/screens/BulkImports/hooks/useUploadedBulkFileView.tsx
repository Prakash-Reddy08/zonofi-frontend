import React, { useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { isArray, isNaN, isNull, isString, startCase } from 'lodash';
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
  ListInputItemOptions,
  getAppliedFilters,
  getSearchKey,
  clearAppliedFilter,
  BulkImportDataMdmerror,
  MasterEnum,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { SVGS } from '@zonofi/commerce-design-system';
import { useNavigate, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { InvoiceStatusTags } from '@zonofi/commerce-common';
import { HeaderFeatures } from '@zonofi/seller-design-system';
import { ALL_ROUTES } from '@zonofi/shared';

export const useUploadedBulkFileView = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const defaultInitialDates = {
    startDate: null,
    endDate: null,
  };
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();

  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const entity = searchParams.get('entity');
  const fileName = searchParams.get('fileName');

  const [formattedData, setFormattedData] = useState([]);

  const [fetchRecordsAPI, fetchRecordsAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();

  const [selectedTab, setSelectedTab] = useState(0);
  // CSV export using export-to-csv

  const headers: any = {};

  const [editableData, setEditableData] = useState<any[]>([]);

  // const [screenFilters, setScreenFilters] = useState([]);

  const onBack = () => {
    navigate(ALL_ROUTES.BULK_IMPORTS.path);
    dispatch(clearAppliedFilter());
  };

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
      case 'PRICE_LIST':
        return 'bulkPriceListUpload';
      case 'CART_INBOUND':
        return 'bulkOrderUpload';
      default:
        return 'bulkCfaUpload';
    }
  }, [entity]);

  const listInputItemOptionsFilters = useMemo(() => {
    switch (entity) {
      case 'PRODUCT_MASTER':
        return [ListInputItemOptions.erpMappingStatus];
      case 'CUSTOMER_MASTER':
        return [ListInputItemOptions.erpMappingStatus];
      case 'LEDGER_DETAILS':
        return [
          ListInputItemOptions.erpCustomerName,
          ListInputItemOptions.erpMappingStatus,
          ListInputItemOptions.erpTransactionType,
        ];
      case 'INVOICE_INBOUND':
        return [
          ListInputItemOptions.erpCustomerName,
          ListInputItemOptions.erpMappingStatus,
        ];
      default:
        return [];
    }
  }, [entity]);

  const customHeaderRightOptions: HeaderFeatures[] = useMemo(() => {
    // if (entity === 'LEDGER_DETAILS' || entity === 'INVOICE_INBOUND') {
    //   return ['search', 'calendar', 'filter', 'break', 'pagination'];
    // }
    return ['search', 'filter', 'break', 'pagination'];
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
          let cfas = '';
          if (Array.isArray(JSON.parse(i?.divisionCFACodes))) {
            cfas = `"${JSON.parse(i?.divisionCFACodes)
              ?.map((i) => i?.cfaCode)
              ?.join(',')}"`;
          }
          return {
            productName: i?.name ?? '',
            description: i?.shortDescription ?? '',
            skuCode: i?.sku ?? '',
            upcCode: i?.upcCode ?? '',
            hsnCode: i?.hsnCode ?? '',
            headDivisionCode: '',
            divisionCode: `"${i?.divisionCFACodes
              ?.map((i) => i?.divisionCode)
              ?.join(',')}"`,
            manufacturingDate: i?.manufacturingDate
              ? moment(i?.manufacturingDate).format('DD-MM-YYYY')
              : '',
            expiryDate: i?.expiryDate
              ? moment(i?.expiryDate).format('DD-MM-YYYY')
              : '',
            expiryBeforeAfter: i?.bestBeforeOrAfter ?? '',
            expiryPeriod: i?.bestAfter ?? '',
            buyerPrice: i?.listPrice ?? '',
            sellerPrice: i?.PTR ?? '',
            mrp: i?.MRP ?? '',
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
            cfa: cfas ?? '',
          };
        });
      case 'CUSTOMER_MASTER':
        return data?.map((i) => {
          return {
            firmName: i?.companyName ?? '',
            customerName: i?.name ?? '',
            customerCode: i?.distributorCode ?? '',
            mobileNumber: i?.phone ? i?.phone : '',
            email: i?.email ?? '',
            gstNumber: i?.gstin ?? '',
            cstNumber: i?.CSTNumber ?? '',
            licenseNumber: i?.dlNumber ?? '',
            licenseExpiryDate: i?.dlExpiry ?? '',
            grossCreditLimit: i?.grossCreditLimit ?? '',
            creditLimitPeriod: i?.creditLimitPeriod ?? '',
            cfa: `"${i?.cfa?.map((i) => i?.cfaCode)?.join(',')}"`,
            division: `"${i?.cfa[0]?.divisionCodes
              ?.map((i) => i?.code)
              .join(',')}"`,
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
  const selectedConfig: any =
    entity === MasterEnum.CART_INBOUND
      ? filteredColumns
      : {
          rowNo: { name: 'Row No' },
          ...filteredColumns,
          reason: { name: 'Reason', field: 'component' },
          taskStatus: { name: 'Task Status' },
        };

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [customersListDrawer, setCustomersListDrawer] = useState<{
    open: boolean;
    customerList: {
      customerId: string;
      customerName: string;
    }[];
  }>({
    open: false,
    customerList: [],
  });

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
              headers[key] = startCase(key);
            }
          });

          return val;
        });

        const csvConfig = mkConfig({
          fieldSeparator: ',',
          filename: fileDataResponse?.data?.fileName?.replace(/\.csv$/, ''),
          decimalSeparator: '.',
          useKeysAsHeaders: false,
          columnHeaders: Object.keys(headers).map((key) => ({
            key: key,
            displayLabel: headers[key],
          })),
        });

        const csv = generateCsv(csvConfig)(csvArray ?? []);
        download(csvConfig)(csv);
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

  useEffect(() => {
    const customerFirmName = appliedFilters?.listInputItem?.[
      'Customer Firm Name'
    ]
      ?.filter((item) => {
        return item?.selected;
      })
      ?.map((item) => item?.id?.toString());
    const mapping_status = appliedFilters?.listInputItem?.['Sync Status']
      ?.filter((item) => {
        return item?.selected;
      })
      ?.map((item) => item?.id?.toString());
    const transactionType = appliedFilters?.listInputItem?.['Transaction Type']
      ?.filter((item) => {
        return item?.selected;
      })
      ?.map((item) => item?.id?.toString());

    let date = {};

    if (
      !isNull(dateSelectionRange?.startDate) &&
      fetchRecordsAPIResponse?.data?.dateFilter &&
      fetchRecordsAPIResponse?.data?.dateFilter?.[0]
    ) {
      date = {
        [fetchRecordsAPIResponse?.data?.dateFilter?.[0]]: {
          startDate: moment(dateSelectionRange?.startDate)
            .format('YYYY-MM-DD')
            .toString(),
          endDate: moment(dateSelectionRange?.endDate)
            .format('YYYY-MM-DD')
            .toString(),
        },
      };
    }

    fetchRecordsAPI({
      uploadBatchId: id,
      params: {
        entity: entity,
        pageNo: pageNo,
        pageSize: pageSize,
        searchKey: searchKey,
      },
      body: {
        in: {
          ...(Array.isArray(customerFirmName) &&
            customerFirmName.length > 0 && { customerFirmName }),
          ...(Array.isArray(mapping_status) &&
            mapping_status.length > 0 && { mapping_status }),
          ...(Array.isArray(transactionType) &&
            transactionType.length > 0 && { transactionType }),
        },
        date: date,
      },
    });
  }, [
    id,
    pageNo,
    pageSize,
    appliedFilters,
    appliedFilters?.listInputItem,
    searchKey,
    dateSelectionRange,
  ]);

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
        if (Array.isArray(JSON.parse(item?.divisionCFACodes))) {
          divisionCode = item?.divisionCFACodes?.[0]?.divisionCode;
        }
      }
      if (item?.divisionCFACodes?.length) {
        if (Array.isArray(JSON.parse(item?.divisionCFACodes))) {
          cfaCodes = JSON.parse(item?.divisionCFACodes)?.map((i) => i?.cfaCode);
        }
      } else {
        cfaCodes = '-';
      }
      console.log('cfaCodes: ', cfaCodes);
      console.log('divisionCode: ', divisionCode);
      console.log('item?.divisionCFACodes: ', item?.divisionCFACodes);
      console.log('item?.cfa: ', item?.cfa);
      return {
        rowNo: fetchRecordsAPIResponse?.data?.startRecord + index,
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
            ? '+' + item?.phone
            : '',
        email: item?.email ? item?.email : (item?.customerDetails_email ?? ''),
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
        buyerPrice: !isNaN(item?.productVariants?.[0]?.price)
          ? item?.productVariants?.[0]?.price
          : 0,
        sellerPrice: !isNaN(item?.productVariants?.[0]?.PTR)
          ? getFormattedAmount(item?.productVariants?.[0]?.PTR)
          : !isNaN(item?.productVariants_listPrice)
            ? getFormattedAmount(item?.productVariants_listPrice)
            : 0,
        mrp: !isNaN(item?.productVariants?.[0]?.MRP)
          ? item?.productVariants?.[0]?.MRP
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
        division: item?.cfa
          ? isString(item?.cfa)
            ? JSON.parse(item?.cfa)?.[0]
                ?.divisionCodes?.map((i) => i?.code)
                ?.join(',')
            : item?.cfa?.[0]?.divisionCodes?.map((i) => i?.code)?.join(',')
          : '',
        grossCreditLimit: item?.grossCreditLimit,
        creditLimitPeriod: item?.creditLimitPeriod,
        cfa: isArray(cfaCodes)
          ? cfaCodes?.join(',')
          : item?.cfa
            ? isString(item?.cfa)
              ? JSON.parse(item?.cfa)
                  ?.map((i) => i?.cfaCode)
                  ?.join(',')
              : item?.cfa?.map((i) => i?.cfaCode)?.join(',')
            : '',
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
        invoiceAmt: getFormattedAmount(item?.invoiceAmount, true),
        invoiceStatus: (
          <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />
        ),
        priceListCode: item?.priceListCode,
        reason: item?.mdmerror?.message ? (
          <View style={{ minWidth: 230 }}>
            <Text>{item?.mdmerror?.message}</Text>
          </View>
        ) : (
          '-'
        ),
        categoryCode: item?.categoryCode,
      };
    });
  };

  const getPriceListData = () => {
    interface priceListTableListType {
      rowNo?: number;
      id?: string;
      rowType?: string;
      code: string;
      name: string;
      productSku: string;
      productPts: string;
      priceListItems: string;
      productPtr: string;
      productName: string;
      customers?: {
        customerId: string;
        customerName: string;
      }[];
      mdmerror?: BulkImportDataMdmerror;
      upload_status?: string;
    }

    let priceListTableList: priceListTableListType[] = [];

    fetchRecordsAPIResponse?.data?.records?.forEach((item, index) => {
      priceListTableList?.push({
        rowNo: index + 1,
        rowType: 'parent',
        code: item?.code,
        name: item?.name,
        productSku: '-',
        productName: '-',
        productPts: '-',
        productPtr: '-',
        priceListItems: item?.priceListItems,
        customers: item?.customers,
        mdmerror: item?.mdmerror,
        upload_status: item?.upload_status,
      });

      item?.priceListItems &&
        JSON.parse(item?.priceListItems)?.forEach((product) => {
          priceListTableList?.push({
            code: '',
            name: '',
            productSku: product?.skuCode || '-',
            productPts: getFormattedAmount(Number(product?.pts) || 0) || '-',
            priceListItems: '',
            productPtr: getFormattedAmount(Number(product?.ptr) || 0) || '-',
            productName: product?.productName || '-',
            customers: item?.customers,
          });
        });
    });

    return priceListTableList?.map((item, index) => {
      return {
        rowNo: item?.rowNo,
        priceListName: item?.name,
        code: item?.code,
        sku: item?.productSku,
        price: item?.productPts,
        priceWithMargin: item?.productPtr,
        productName: item?.productName,
        customers:
          item?.rowType === 'parent' ? (
            <span
              className="erp-sync-pricelist-link"
              onClick={() =>
                setCustomersListDrawer({
                  open: true,
                  customerList: item?.customers,
                })
              }
            >
              View Customers
            </span>
          ) : (
            <></>
          ),
        reason:
          item?.rowType === 'parent' ? (
            item?.mdmerror?.message ? (
              <View style={{ minWidth: 230 }}>
                <Text>{item?.mdmerror?.message}</Text>
              </View>
            ) : (
              '-'
            )
          ) : (
            ''
          ),
        taskStatus:
          item?.rowType === 'parent'
            ? item?.upload_status
              ? getTaskTag(item?.upload_status)
              : ''
            : '',
      };
    });
  };
  const getOrderListData = () => {
    return fetchRecordsAPIResponse?.data?.records?.map((item, index) => {
      const sNo = fetchRecordsAPIResponse?.data?.startRecord + index;
      let skuCount = 0;
      try {
        skuCount = JSON.parse(item?.itemList)?.length;
      } catch (error) {
        console.log(error);
      }
      return {
        sNo: sNo,
        orderedDate: item?.order_date
          ? moment(item?.order_date).format('DD-MM-YYYY')
          : '-',
        orderNo: {
          title: item?.refOrderNumber || '<Not Available>',
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: {
          companyName: item?.CompanyName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        skuCount: skuCount,
        netOrderValue: item?.totalOrderValue
          ? getFormattedAmount(item?.totalOrderValue)
          : '-',
        tags: item?.tag
          ? item?.tag === 'AM' || item?.tag?.toLocaleLowerCase() === 'morning'
            ? 'Morning'
            : item?.tag === 'PM' || item?.tag?.toLocaleLowerCase() === 'evening'
              ? 'Evening'
              : item?.tag
          : '-',
      };
    });
  };
  useEffect(() => {
    if (fetchRecordsAPIResponse?.isSuccess) {
      const newParsedArray = fetchRecordsAPIResponse?.data?.records?.map(
        (i) => {
          let newObj = {
            ...i,
            mdmerror: { ...i?.mdmerror },
            // entityObj: JSON.parse(i?.entityObj),
            status: i?.isMsgConsumed ? 'SUCCESS' : 'FAILED',
          };
          // if (entity === 'CUSTOMER_MASTER') {
          //   newObj = {
          //     ...newObj,
          //     ...newObj.entityObj?.data,
          //     ...newObj.entityObj?.data?.customerDetails,
          //   };
          //   delete newObj.entityObj?.data.customerDetails;
          //   return newObj;
          // }
          // if (entity === 'LEDGER_DETAILS') {
          //   newObj = {
          //     ...newObj,
          //     ...newObj.entityObj?.data?.ledgerDetails?.[0],
          //     docNumberAmountClearedList: isString(
          //       newObj.entityObj?.data?.ledgerDetails?.[0]
          //         ?.docNumberAmountClearedList
          //     )
          //       ? JSON.parse(
          //           newObj.entityObj?.data?.ledgerDetails?.[0]
          //             ?.docNumberAmountClearedList
          //         )
          //       : newObj.entityObj?.data?.ledgerDetails?.[0]
          //           ?.docNumberAmountClearedList,
          //   };
          //   return newObj;
          // }
          return {
            ...newObj,
            // ...newObj.entityObj?.data,
            status: newObj?.status,
            mdmerror: { ...newObj?.mdmerror },
          };
        }
      );
      setFormattedData(newParsedArray);
      setEditableData(newParsedArray);
    }
  }, [fetchRecordsAPIResponse]);

  return {
    fileName,
    getUploadedFileData,
    id,
    companyCode,
    fetchRecordsAPIResponse,
    pageNo,
    setPageNo,
    pageSize,
    listInputItemOptionsFilters,
    customHeaderRightOptions,
    onSelectPage,
    tabs,
    selectedTab,
    setSelectedTab,
    columns,
    getRowCellDataMap,
    editableData,
    onBack,
    openCalender,
    setOpenCalender,
    dateSelectionRange,
    setDateSelectionRange,
    getPriceListData,
    customersListDrawer,
    setCustomersListDrawer,
    getOrderListData,
  };
};
