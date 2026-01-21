import React, { useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  Strings,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _, { capitalize, isArray } from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getSelectedFilterIds,
  BulkImport,
  BulkImportEntityType,
  BulkImportStatus,
  addListInputItems,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetBulkImportsListQuery,
  useLazyGetuploadedFileDataQuery,
  useGetLoggedInUserType,
  getPaginationKey,
  updatePaginationKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { ZoButton } from '@zonofi/zo-components';

export const BulkImports: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const headers: any = {};

  const [getBulkImports, importsResponse] = useLazyGetBulkImportsListQuery();
  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  // CSV export using export-to-csv

  const [editableData, setEditableData] = useState<BulkImport[]>([]);

  const pagination = useAppSelector(getPaginationKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const workspaceDetails = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();

  const companyCode = workspaceDetails?.code;

  const ReloadBtn = () => {
    return (
      <div className="erp-refresh-btn">
        <span
          style={theme.fontConfig.semiBold}
          className="erp-refresh-text"
          onClick={onRefreshList}
        >
          Refresh
        </span>
      </div>
    );
  };

  const onRefreshList = () => {
    getBulkImports({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
    });
  };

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
            erpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',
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
            cfa: `"${i?.divisionCFACodes?.map((i) => i?.cfaCode)?.join(',')}"`,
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
            division: `"${i?.cfa?.[0]?.divisionCodes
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
        return [];
    }
  };

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkUploadImportsConfig')
  );

  const selectedConfig = columnConfig;

  const defaultInitialDates = {
    startDate:
      loggedInUserType?.toLowerCase() === 'distributor'
        ? new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
        : new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const [openCalender, setOpenCalender] = useState(false);

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const navigate = useNavigate();

  const handleNavigate = () => {
    // navigate(-1);
  };

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const columns = useReactTableCell(
    selectedConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  useEffect(() => {
    getBulkImports({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
    });
  }, [pageNo]);

  useEffect(() => {
    if (importsResponse?.isSuccess) {
      setEditableData(importsResponse?.data?.records);
    }
  }, [importsResponse]);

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
        if (fileDataResponse?.data?.records?.[0]?.customerDetails) {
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

        if (fileDataResponse?.data?.records?.[0]?.productVariants) {
          data = fileDataResponse?.data?.records?.map((i) => {
            const newObj = {
              ...i,
              ...i?.productAttributes?.[0],
              ...i?.productVariants?.[0],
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

  React.useEffect(() => {
    const entityItem = getSelectedIds(
      ListInputItemOptions.bulkImportEntityType
    )[0] as BulkImportEntityType;

    const taskStatus = getSelectedIds(
      ListInputItemOptions.bulkImportTaskStatus
    )[0] as BulkImportStatus;

    // date range format e.g. [14 February 2024, 21 February 2024]
    const selectedDateRange = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem)
          ?.flat(1)?.[0]
          ?.split('-')
      : [];

    let filteredData = [...(importsResponse?.data?.records ?? [])];

    if (selectedDateRange?.length === 2) {
      filteredData = filteredData.filter((data) =>
        moment(data.createdAt).isBetween(
          selectedDateRange?.[0],
          selectedDateRange?.[1],
          undefined,
          '[]'
        )
      );
    }

    if (entityItem) {
      filteredData = filteredData.filter(
        (data) => data?.entity?.toLowerCase() === entityItem?.toLowerCase()
      );
    }

    if (taskStatus) {
      filteredData = filteredData.filter(
        (data) => data?.status?.toLowerCase() === taskStatus?.toLowerCase()
      );
    }
    filteredData = filteredData.filter(
      (data) =>
        data?.entity
          ?.replace('_', ' ')
          ?.toLowerCase()
          ?.includes(searchKey.toLowerCase()) ||
        data?.fileName?.toLowerCase().includes(searchKey.toLowerCase()) ||
        data?.status?.toLowerCase()?.includes(searchKey.toLowerCase())
    );

    setEditableData(filteredData);
  }, [searchKey, appliedFilters]);

  const CreateProductDropdown = ({ isHeader }) => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            icon={
              isHeader ? (
                <View
                  style={{
                    backgroundColor: '#E8F4FA',
                    borderWidth: 2,
                    borderColor: '#2C9AD9',
                    borderRadius: 4,
                    borderStyle: 'solid',
                    padding: 8,
                  }}
                >
                  <Text
                    style={{
                      color: '#2C9AD9',
                      fontSize: 15,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                      fontWeight: theme.fontConfig.semiBold.fontWeight,
                    }}
                  >
                    + Import File&nbsp;
                    <CustomSvg
                      svg={SVGS.SmallDropdown}
                      colors={{
                        fill: '#2C9AD9',
                      }}
                    />
                  </Text>
                </View>
              ) : (
                <ZoButton
                  onClick={() => {}}
                  label={'Import File'}
                  startIcon={
                    <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                  }
                  endIcon={
                    <img
                      src={SHARED_SVGS.ArrowDownWhite}
                      width={20}
                      height={20}
                    />
                  }
                  style={{
                    width: '156px',
                    color: '#ffffff',
                    fontSize: '14px',
                  }}
                />
              )
            }
            iconStyles={{
              padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: hovered ? '#4481B41F' : 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                }}
              >
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Product Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMER_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Customer Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => navigate(ALL_ROUTES.CFA_BULK_FILE_UPLOAD.path)}
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Cfa Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(ALL_ROUTES.DIVISIONS_BULK_FILE_UPLOAD.path)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Division Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(
                      CFA_COMMERCE_APP_ROUTES.HEAD_DIVISIONS_BULK_FILE_UPLOAD
                    )
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Head Division Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.LEDGER_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Ledger Masters
                    </Text>
                  </View>
                </Pressable>
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  const getTaskTag = (status: BulkImportStatus) => {
    switch (status) {
      case BulkImportStatus.ANALYSED:
      case BulkImportStatus.CONFIRMED:
      case BulkImportStatus.PROCESSING:
      case BulkImportStatus.SENT_TO_QUEUE:
      case BulkImportStatus.EXTRACTED:
      case BulkImportStatus.TRANSFORMED:
        return (
          <View
            style={{
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#5100C6', fontSize: 10, fontWeight: 'bold' }}
            >
              PROCESSING
            </Text>
          </View>
        );
      case BulkImportStatus.FAILED:
        return (
          <View
            style={{
              backgroundColor: '#C936311A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#C93631', fontSize: 10, fontWeight: 'bold' }}
            >
              FAILED
            </Text>
          </View>
        );
      case BulkImportStatus.SUCCESSFUL:
        return (
          <View
            style={{
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#4F9E52', fontSize: 10, fontWeight: 'bold' }}
            >
              SUCCESSFUL
            </Text>
          </View>
        );
      case BulkImportStatus.SKIPPED:
        return (
          <View
            style={{
              backgroundColor: '#FFF3DC',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#B27800', fontSize: 10, fontWeight: 'bold' }}
            >
              SKIPPED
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

  const getRowCellDataMap = (data: BulkImport[]) => {
    return (
      isArray(data) &&
      data?.map((item: BulkImport, index: number) => {
        return {
          sNO: importsResponse?.data?.startRecord + index,
          fileName: {
            title: item?.fileName ?? '',
            image: null,
            isHyperLink: true,
            // (() => {
            //   return (
            //     item?.status === BulkImportStatus.FAILED ||
            //     item?.status === BulkImportStatus.SKIPPED ||
            //     item?.status === BulkImportStatus.SUCCESSFUL
            //   );
            // })(),
            navigate: () =>
              // (() => {
              //   return (
              //     item?.status === BulkImportStatus.FAILED ||
              //     item?.status === BulkImportStatus.SKIPPED ||
              //     item?.status === BulkImportStatus.SUCCESSFUL
              //   );
              // })()
              //   ?
              navigate(
                ALL_ROUTES_VARIABLES.BULK_IMPORT_DETAILS({
                  id: item?.id,
                  entity: item?.entity,
                  fileName: item?.fileName,
                  status: item?.status,
                })
              ),
            // : null,
          },
          timeOfUpload: item?.createdAt
            ? moment(item?.createdAt)
                .tz('Asia/Kolkata')
                .format('DD/MM/YYYY hh:mm a')
            : '',
          taskType: item?.entity
            ? item?.entity
                ?.split('_')
                ?.map((item) => capitalize(item))
                .join(' ')
            : '',
          noOfRecords: item?.totalRecords?.toString() ? item?.totalRecords : '',
          processed: item?.processedRecords?.toString()
            ? item?.processedRecords
            : '',
          notProcessedRecords: item?.notProcessedRecords?.toString()
            ? item?.notProcessedRecords
            : '',
          uploaded: item?.successfulRecords?.toString()
            ? item?.successfulRecords
            : '',
          failed: item?.failedRecords?.toString() ? item?.failedRecords : '',
          taskStatus: (
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                minWidth: 180,
              }}
            >
              <View>{item?.status ? getTaskTag(item?.status) : '-'}</View>
              <View
                style={{ flexDirection: 'row', justifyContent: 'flex-end' }}
              >
                <Popup
                  trigger={
                    <span
                      style={{
                        color: '#9295a5',
                        fontSize: 24,
                        cursor: 'pointer',
                      }}
                    >
                      &#8942;
                    </span>
                  }
                  position={['bottom right']}
                  on={['click']}
                  closeOnDocumentClick
                  nested
                >
                  <View style={styles.popupContainer}>
                    <Hoverable>
                      {({ hovered }) => (
                        <TouchableOpacity
                          style={[
                            {
                              backgroundColor: hovered ? '#4481B41F' : 'white',
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-around',
                            },
                            styles.paddingRow,
                          ]}
                          onPress={() => {
                            getUploadedFileData({
                              uploadBatchId: item?.id,
                              companyCode: companyCode,
                            });
                          }}
                        >
                          <Icon
                            type={'antdesign'}
                            name={'download'}
                            size={18}
                            style={{
                              marginTop: 2,
                              marginLeft: 3,
                              fontWeight: 'bold',
                            }}
                          />
                          <Text
                            style={[
                              {
                                fontSize: 16,
                                marginLeft: 4,
                                color: theme.text.primary,
                                ...theme.fontConfig.regular,
                              },
                            ]}
                          >
                            Download
                          </Text>
                        </TouchableOpacity>
                      )}
                    </Hoverable>
                  </View>
                </Popup>
              </View>
            </View>
          ),
        };
      })
    );
  };

  React.useEffect(() => {
    // filter handling
    const entityItem = Object.values(BulkImportEntityType).map((entity) => ({
      id: entity,
      value: entity
        .split('_')
        .map((item) => capitalize(item))
        .join(' '),
      selected: false,
      eitherOr: true,
    }));

    const statusItem = Object.values(BulkImportStatus).map((status) => ({
      id: status,
      value: capitalize(status),
      selected: false,
      eitherOr: true,
    }));

    dispatch(
      addListInputItems({
        inputItems: entityItem,
        key: ListInputItemOptions.bulkImportEntityType,
      })
    );
    dispatch(
      addListInputItems({
        inputItems: statusItem,
        key: ListInputItemOptions.bulkImportTaskStatus,
      })
    );
  }, []);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  return (
    <LinearGradientCard cardStyle={[styles.modalContent]}>
      <>
        <View
          style={{
            paddingVertical: 5,
            paddingHorizontal: 12,
            backgroundColor: '#FFFFFF',
          }}
        >
          <CustomHeader
            left={['heading', 'customComponent']}
            right={[
              'search',
              'filter',
              'calendar',
              'other',
              'break',
              'pagination',
            ]}
            heading={{
              text: `Import Source`,
            }}
            headingStyle={{
              fontSize: 16,
              fontFamily: theme.fontConfig.bold.fontFamily,
            }}
            pagination={{
              startRecord: importsResponse?.data?.startRecord ?? 0,
              endRecord: importsResponse?.data?.endRecord ?? 0,
              totalRecords: importsResponse?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                importsResponse?.data?.totalRecords / pageSize
              ),
              setPageSize: onSelectPage,
              pageSize: pageSize,
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.bulkImportEntityType,
                ListInputItemOptions.bulkImportTaskStatus,
              ],
            }}
            search={{
              handleKeyEnter: () => {},
              searchData: editableData,
              showSearchCard: false,
              placeholderText: Strings.IMPORTS_SEARCH,
            }}
            customComponents={[
              <View style={[styles.flexRowCenter, { marginTop: 3 }]}>
                <View style={[styles.flexRowCenter]}>
                  <Text
                    style={{
                      color: '#5100C6',
                      fontSize: 12,
                      marginLeft: 3,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {`${
                      importsResponse?.data?.records?.filter((item) => {
                        return (
                          item?.status === BulkImportStatus.ANALYSED ||
                          item?.status === BulkImportStatus.CONFIRMED ||
                          item?.status === BulkImportStatus.PROCESSING ||
                          item?.status === BulkImportStatus.SENT_TO_QUEUE ||
                          item?.status === BulkImportStatus.EXTRACTED ||
                          item?.status === BulkImportStatus.TRANSFORMED
                        );
                      })?.length ?? 0
                    } Processing`}
                  </Text>
                </View>
                <View style={[styles.flexRowCenter, { marginLeft: 5 }]}>
                  <Text
                    style={{
                      color: '#C93631',
                      fontSize: 12,
                      marginLeft: 3,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {`${
                      importsResponse?.data?.records?.filter(
                        (i) => i?.status === 'FAILED'
                      )?.length ?? 0
                    } Failed`}
                  </Text>
                </View>
                <View style={[styles.flexRowCenter, { marginLeft: 5 }]}>
                  <Text
                    style={{
                      color: '#B27800',
                      fontSize: 12,
                      marginLeft: 3,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {`${
                      importsResponse?.data?.records?.filter(
                        (i) => i?.status === BulkImportStatus.SKIPPED
                      )?.length ?? 0
                    } Skipped`}
                  </Text>
                </View>
              </View>,
            ]}
            extraJSXElements={[
              <ReloadBtn />,
              <CreateProductDropdown isHeader={true} />,
            ]}
          />
          <AppliedSmartFilterView />
        </View>
        {importsResponse?.isUninitialized || importsResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : editableData?.length === 0 ? (
          searchKey ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any customers matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoImportsImage}
              heading="No Imports Available"
              text={
                'No imports found. Upload bulk files like customer, product, or price data to begin populating the system'
              }
              textContainerStyles={{
                width: '570px',
              }}
              button={<CreateProductDropdown isHeader={false} />}
            />
          )
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? []) ?? []}
            wrapperClassName="fixActionColumn"
          />
        )}
      </>
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    borderRadius: 4,
    flex: 1,
    zIndex: 0,
  },
  flexRowCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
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
