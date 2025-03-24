import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  CustomerFormDetails,
  dispatch,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getWorkspace,
  isOpenDrawerProps,
  showToast,
  addListInputItems,
  getAppliedFilters,
  ListInputItemOptions,
  StringInputItemOptions,
  getSelectedFilterIds,
  useAppSelector,
  useBulkUploadMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetAllStatesQuery,
  useLazyGetDivisionsQuery,
  ErrorVariants,
  CustomerSearchCFA,
  CustomerSearchDivision,
  getPaginationKey,
  mapDataToInputItems,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  Environment,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { CustomerAddDrawer } from '@zonofi/commerce-customers-stack';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { isArray, isUndefined } from 'lodash';
import { getConfigValue } from '@zonofi/common';
import moment from 'moment';
import _ from 'lodash';

interface BulkCustomerProps {
  fileData: customerUpload[];
  fileName: string;
  screen: string;
}

interface customerUpload {
  id: number;
  firmName: string;
  customerName: string;
  customerCode: string;
  mobileNumber: string;
  mobileNumber2?: string;
  email: string;
  cfa: string;
  division: string;
  gstNumber: string;
  cstNumber: string;
  licenseNumber: string;
  licenseExpiryDate: string;
  grossCreditLimit: string;
  creditLimitPeriod: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pinCode: string;
  state: string;
  shippingAddressIsSameAsPhysical: string | boolean;
  shippingAddressLine1: string;
  shippingAddressLine2: string;
  shippingPinCode: string;
  shippingCity: string;
  shippingState: string;
}

export const BulkUploadCustomer: React.FC<BulkCustomerProps> = ({
  fileData,
  fileName,
  screen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  const pagination = useAppSelector(getPaginationKey);
  const searchText = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceDetails = useAppSelector(getWorkspace);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const companyCode = workspaceDetails?.code;

  const [pageSize, setPageSize] = useState(pagination || 0);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(fileData?.length);
  const [convertedData, setConvertedData] = useState<customerUpload[]>([]);
  const [sortBy, setSortBy] = useState('');
  const [editableData, setEditableData] = useState<customerUpload[]>([]);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [currentEditId, setCurrentEditId] = useState<number>();
  const [editedRecords, setEditedRecords] = useState<customerUpload[]>([]);

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [postCustomerBulk, customersResponse] = useBulkUploadMutation();
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [shippingStateOptions, setShippingStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });

  const [divisionDropdownOptions, setDivisionDropdownOptions] = useState<
    { value: string; label: string; isActive: any }[]
  >([]);

  const [currentEdit, setCurrentEdit] = useState<CustomerFormDetails>({
    name: '',
    code: '',
    mobile: '',
    mobile2: '',
    email: '',
    pin: '',
    state: {
      value: '',
      label: '',
    },
    city: '',
    gst: '',
    cst: '',
    dlNumber: '',
    dlExpiry: '',
    upDownCountry: '',
    firmName: '',
    creditLimit: '',
    creditLimitPeriod: '',
    address1: '',
    address2: '',
    shippingAddress1: '',
    shippingAddress2: '',
    shippingPin: '',
    shippingCity: '',
    shippingState: {
      label: '',
      value: '',
    },
    shippingCountry: 'IN',
    country: 'IN',
    cfa: [],
    division: [],
    shippingSameAsPhysical: false,
  });

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkCustomerUpload')
  );

  const getSelectedIds = (key: any) =>
    getSelectedFilterIds(appliedFilters, key);

  const handleNavigate = () => {
    // navigate(-1);
  };

  useEffect(() => {
    setConvertedData(fileData);
    setTotalRecords(fileData?.length);
  }, [fileData]);

  useEffect(() => {
    setTotalRecords(convertedData?.length);
  }, [convertedData]);

  const parseData = async (
    data: customerUpload[],
    startRecord?: number,
    endRecord?: number
  ) => {
    if (startRecord && endRecord) {
      data = data?.slice(startRecord - 1, endRecord);
    }
    return data?.map((item: any) => {
      let reformedItem = item;
      if (
        item?.shippingAddressIsSameAsPhysicalAddress
          ?.toString()
          ?.toLowerCase() === 'true'
      ) {
        reformedItem = {
          ...item,
          shippingAddressIsSameAsPhysicalAddress: 'true',
          shippingAddressLine1: item?.addressLine1,
          shippingAddressLine2: item?.addressLine2,
          shippingCity: item?.city,
          shippingState: item?.state,
          shippingPinCode: item?.pinCode,
        };
      }
      const selectedState = reformedItem?.state?.value
        ? reformedItem?.state
        : stateOptions?.filter(
            (state) =>
              state?.label?.toLowerCase()?.trim() ===
              reformedItem?.state?.toString()?.toLowerCase()?.trim()
          )[0];
      const selectedShippingState = reformedItem?.shippingState?.value
        ? reformedItem?.shippingState
        : shippingStateOptions?.filter(
            (state) =>
              state?.label?.toLowerCase()?.trim() ===
              reformedItem?.shippingState?.toString()?.toLowerCase()?.trim()
          )[0];
      const cfas = isArray(reformedItem?.cfa)
        ? reformedItem?.cfa
        : cfaSearchAPIResponse?.data?.cfas
            ?.filter((cfa) => {
              return reformedItem?.cfa
                ?.toLowerCase()
                ?.trim()
                ?.split(',')
                ?.includes(cfa?.fulfillmentLocationCode?.trim()?.toLowerCase());
            })
            ?.map((i) => {
              return {
                id: i?.id ?? '',
                salesOrg: '',
                cfaCode: i?.fulfillmentLocationCode ?? '',
                name: i?.supplierName ?? '',
                divisions: reformedItem?.division
                  ? divisionsAPIResponse?.data?.divisions?.filter(
                      (divisionItem) =>
                        reformedItem?.division
                          ?.toLowerCase()
                          ?.trim()
                          ?.split(',')
                          ?.includes(divisionItem?.code?.toLowerCase())
                    )
                  : [],
              };
            });
      const dlExp = reformedItem?.licenseExpiryDate?.includes('-')
        ? dayjs(
            reformedItem?.licenseExpiryDate,
            reformedItem?.licenseExpiryDate?.length > 8
              ? 'DD-MM-YYYY'
              : 'DD-MM-YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.licenseExpiryDate?.includes('/')
        ? dayjs(
            reformedItem?.licenseExpiryDate,
            reformedItem?.licenseExpiryDate?.length > 8
              ? 'DD/MM/YYYY'
              : 'DD/MM/YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.licenseExpiryDate;
      if (selectedState || selectedShippingState || cfas) {
        return {
          ...reformedItem,
          state: selectedState,
          shippingState: selectedShippingState,
          division: [],
          dlExpiry: dlExp,
          cfa: cfas,
          country: 'IN',
        };
      }
      return {
        ...reformedItem,
        state: {},
        shippingState: {},
        division: [],
        cfa: [],
        dlExp: '',
        country: 'IN',
      };
    });
  };

  const handleEdit = (data: customerUpload) => {
    const ModifiedData = convertedData?.map((i: any) => {
      const obj = editedRecords?.find((obj) => obj.id === i.id);
      return obj ? obj : i;
    });

    const newData = ModifiedData?.map((item: any) => {
      if (item?.id === currentEditId) {
        return data;
      } else {
        return item;
      }
    });

    const index = editedRecords.findIndex((obj) => obj.id === data.id);
    const arr = [...editedRecords];
    if (index !== -1) {
      arr[index] = data;
    } else {
      arr.push(data);
    }
    setEditedRecords(arr);
    setConvertedData(newData);
  };

  const handleDelete = (ind: number) => {
    const newData = convertedData?.filter(
      (customer: customerUpload, index: number) => customer?.id !== ind
    );
    setConvertedData(newData);
  };

  useEffect(() => {
    getStatesAPI();
    divisionsAPI({
      workspaceId: selectedPrincipal?.sellerId,
    });
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: '',
    });
  }, []);

  useEffect(() => {
    if (customersResponse?.isSuccess) {
      dispatch(
        showToast({
          message: 'Bulk Customers Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
    }
  }, [customersResponse]);

  useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionList = divisionsAPIResponse?.data?.divisions?.map(
        (division) => {
          return {
            value: division?.code,
            label: division?.name,
            isActive: division?.isActive,
          };
        }
      );
      setDivisionDropdownOptions(divisionList);
    }
  }, [divisionsAPIResponse]);

  useEffect(() => {
    const divisionInputItems = mapDataToInputItems(
      divisionsAPIResponse?.data?.divisions,
      'id',
      'name'
    );
    dispatch(
      addListInputItems({
        inputItems: divisionInputItems,
        key: ListInputItemOptions.divisions,
      })
    );
  }, [divisionsAPIResponse?.data?.divisions]);

  useEffect(() => {
    let filteredData = [...convertedData];

    const mobileNumber = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem?.[StringInputItemOptions?.mobileNumber]
      : '';
    const customerCode = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem?.[StringInputItemOptions?.customerCode]
      : '';

    if (mobileNumber) {
      filteredData = filteredData?.filter((data) =>
        data?.mobileNumber?.toLowerCase()?.includes(mobileNumber?.toLowerCase())
      );
    }

    if (customerCode) {
      filteredData = filteredData?.filter((data) =>
        data?.customerCode?.toLowerCase()?.includes(customerCode?.toLowerCase())
      );
    }

    const divisionsFilter = getSelectedIds(ListInputItemOptions.divisions);

    if (divisionsFilter?.length > 0) {
      const filteredDivs = divisionsAPIResponse?.data?.divisions
        ?.filter((i) => {
          return divisionsFilter?.includes(i?.id);
        })
        ?.map((i) => {
          return i?.code?.toLowerCase();
        });

      if (filteredDivs) {
        filteredData = filteredData?.filter((i: any) => {
          if (i?.cfa?.[0]?.divisions?.length > 0) {
            return i?.cfa?.[0]?.divisions
              ?.map((i) => i?.code?.toLowerCase())
              ?.some((item: any) => filteredDivs?.includes(item));
          } else {
            return filteredDivs?.includes(
              i?.division?.toString()?.toLowerCase()
            );
          }
        });
      }
    }

    if (searchText?.length !== 0 && !isUndefined(searchText)) {
      onChangePageSize(20);
      filteredData = filteredData.filter(
        (data) =>
          data?.mobileNumber
            ?.toLowerCase()
            ?.includes(searchText?.toLowerCase()) ||
          data?.customerCode
            ?.toLowerCase()
            .includes(searchText?.toLowerCase()) ||
          data?.customerName?.toLowerCase()?.includes(searchText?.toLowerCase())
      );
    }

    parseData(filteredData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  }, [
    convertedData,
    pageNo,
    pageSize,
    searchText,
    Object.keys(appliedFilters)?.length && appliedFilters,
    appliedFilters?.listInputItem?.[ListInputItemOptions?.divisions],
    stateOptions?.length,
    shippingStateOptions?.length,
    divisionDropdownOptions?.length,
    cfaSearchAPIResponse?.data?.cfas?.length,
  ]);

  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.stateCode,
          });
        }
      });
      setStateOptions(list);
      setShippingStateOptions(list);
    }
  }, [getStatesAPIResponse]);

  const clearEmptyFields = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(clearEmptyFields).filter((item) => !_.isEmpty(item));
    } else if (typeof obj === 'object' && obj !== null) {
      return Object.entries(obj).reduce((acc, [key, value]) => {
        const cleanedValue = clearEmptyFields(value);
        return !_.isEmpty(cleanedValue) ? { ...acc, [key]: cleanedValue } : acc;
      }, {});
    } else {
      return obj || obj === false || obj === 0 ? obj : null;
    }
  };

  const postCustomers = () => {
    parseData(convertedData)?.then((res) => {
      const customers = res?.map((item: any) => {
        const newCfas = item?.cfa?.map((i: CustomerSearchCFA) => ({
          divisionCodes: i?.divisions?.map((x) => ({
            code: x?.code,
            isActive: x?.isActive,
          })),
          cfaCode: i?.cfaCode,
          salesOrg: i?.salesOrg,
        }));

        return {
          phone: item?.mobileNumber ? '091' + item?.mobileNumber : '',
          companyCode: companyCode,
          customerDetails: {
            name: item?.customerName,
            companyName: item?.firmName,
            telephone: '091' + item?.mobileNumber,
            email: item?.email,
            CSTNumber: item?.cstNumber,
            gstin: item?.gstNumber,
            dlNumber: item?.licenseNumber,
            dlExpiry: item?.licenseExpiryDate
              ? moment(
                  item?.licenseExpiryDate,
                  item?.licenseExpiryDate?.includes('-')
                    ? 'DD-MM-YYYY'
                    : 'DD/MM/YYYY'
                ).format('YYYY-MM-DD')
              : '',
            distributorCode: item?.customerCode,
            physicalAddress: {
              address1: item?.addressLine1,
              address2: item?.addressLine2,
            },
            shippingAddress: {
              shippingAddress1: item?.shippingAddressLine1,
              shippingAddress2: item?.shippingAddressLine2,
              city: item?.shippingCity,
              state: item?.shippingState?.label,
              countryCode: item?.shippingCountry,
              pincode: item?.shippingPinCode,
            },
            postalCode: item?.pinCode,
            stateCode: item?.state?.value,
            countryCode: 'IN',
            cityName: item?.city,
            grossCreditLimit: Number(item?.grossCreditLimit),
            creditLimitPeriod: Number(item?.creditLimitPeriod),
            priceList: {
              code: item?.priceListCode,
              name: item?.priceListCode,
            },
          },
          cfa: newCfas,
          creditLimitDetails: [],
        };
      });

      const payload = {
        entity: 'CUSTOMER_MASTER',
        records:
          customers?.length > 0
            ? clearEmptyFields(customers)?.map((x: any) => ({
                ...x,
                ...(x?.cfa && !_.isEmpty(x?.cfa)
                  ? {
                      cfa: x?.cfa?.map((y: any) => ({
                        ...y,
                        ...(y?.divisionCodes && !_.isEmpty(y?.divisionCodes)
                          ? {
                              divisionCodes: y?.divisionCodes?.map(
                                (z: any) => ({ ...z, isActive: true })
                              ),
                            }
                          : {}),
                      })),
                    }
                  : {}),
                isActive: true,
              }))
            : [],
        companyCode: companyCode,
        fileName: fileName ?? '',
        workspaceId: workspaceDetails?.id ?? '',
      };
      postCustomerBulk(payload);
    });
  };

  const getRowCellDataMap = (data: customerUpload[]) => {
    return data?.map((item: any, index: number) => {
      return {
        firmName: item?.firmName,
        customerName: item?.customerName,
        customerCode: item?.customerCode,
        mobileNumber: item?.mobileNumber,
        email: item?.email,
        priceListCode: item?.priceListCode,
        gstNumber: item?.gstNumber,
        cstNumber: Number(item?.cstNumber),
        licenseNumber: item?.licenseNumber,
        licenseExpiryDate: item?.licenseExpiryDate
          ? item?.licenseExpiryDate
          : '',
        division: Array.isArray(item?.cfa)
          ? item?.cfa
              ?.map((i: CustomerSearchCFA) =>
                i?.divisions
                  ?.map((item: CustomerSearchDivision) => item?.code)
                  ?.join(', ')
              )
              ?.join(' : ')
          : item?.division,
        grossCreditLimit: item?.grossCreditLimit,
        creditLimitPeriod: item?.creditLimitPeriod,
        cfa: Array.isArray(item?.cfa)
          ? item?.cfa
              ?.map((i: any) => i?.fulfillmentLocationCode || i?.cfaCode)
              ?.join(',')
          : item?.cfa,
        addressLine1: item?.addressLine1,
        addressLine2: item?.addressLine2,
        pinCode: item?.pinCode,
        state: item?.state?.label,
        city: item?.city,
        shippingAddressIsSameAsPhysicalAddress:
          item?.shippingAddressIsSameAsPhysicalAddress,
        shippingAddressLine1: item?.shippingAddressLine1,
        shippingAddressLine2: item?.shippingAddressLine2,
        shippingPinCode: item?.shippingPinCode,
        shippingCity: item?.shippingCity,
        shippingState: item?.shippingState?.label,
        actions: (
          <View style={{ display: 'flex', flexDirection: 'row' }}>
            <TouchableOpacity
              style={[
                {
                  display: 'flex',
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                  alignItems: 'center',
                  backgroundColor: 'inherit',
                },
              ]}
              onPress={() => {
                setIsOpenDrawer({ open: true, type: 'edit' });
                setCurrentEditId(item?.id);
                setCurrentEdit({
                  id: item?.id,
                  name: item?.customerName,
                  code: item?.customerCode,
                  mobile: item?.mobileNumber,
                  mobile2: item?.mobileNumber2,
                  email: item?.email,
                  pin: item?.pinCode,
                  state: item?.state,
                  city: item?.city,
                  gst: item?.gstNumber,
                  cst: item?.cstNumber,
                  dlNumber: item?.licenseNumber,
                  dlExpiry: item?.licenseExpiryDate,
                  upDownCountry: item?.upDownCountry,
                  firmName: item?.firmName,
                  creditLimit: item?.grossCreditLimit,
                  creditLimitPeriod: item?.creditLimitPeriod,
                  address1: item?.addressLine1,
                  address2: item?.addressLine2,
                  shippingAddress1: item?.shippingAddressLine1,
                  shippingAddress2: item?.shippingAddressLine2,
                  shippingPin: item?.shippingPinCode,
                  shippingCity: item?.shippingCity,
                  shippingState: item?.shippingState,
                  shippingCountry: 'IN',
                  country: 'IN',
                  cfa: item?.cfa || [],
                  division: item?.division,
                  shippingSameAsPhysical: ['true', 'false']?.includes(
                    item?.shippingAddressIsSameAsPhysicalAddress
                      ?.toString()
                      ?.toLowerCase()
                  )
                    ? Boolean(item?.shippingAddressIsSameAsPhysicalAddress)
                    : false,
                });
              }}
            >
              <CustomSvg
                svg={SVGS.CreateIcon}
                colors={{
                  fill: isPharmConnect
                    ? colors.steelBlue.color
                    : theme.secondary,
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: isPharmConnect
                      ? colors.steelBlue.color
                      : theme.secondary,
                    ...theme.fontConfig.regular,
                  },
                ]}
              >
                Edit
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                {
                  display: 'flex',
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                  alignItems: 'center',
                  backgroundColor: 'inherit',
                },
              ]}
              onPress={() => handleDelete(item?.id)}
            >
              <Icon
                type={'antdesign'}
                name={'delete'}
                size={18}
                style={{
                  color: '#C93532',
                  marginTop: 2,
                  marginLeft: 3,
                  fontWeight: 'bold',
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: '#C93532',
                    marginTop: 3,
                  },
                ]}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  const onChangePageNo = (newPageNo: number) => {
    if (newPageNo > pageNo) {
      setStartRecord(startRecord + pageSize);
      setEndRecord(endRecord + pageSize);
    } else {
      setStartRecord(startRecord - pageSize);
      setEndRecord(endRecord - pageSize);
    }
    setPageNo(newPageNo);
  };

  const onChangePageSize = (newPageSize: number) => {
    setPageNo(1);
    setStartRecord(1);
    setEndRecord(newPageSize);
    setPageSize(newPageSize);
  };

  return (
    <>
      <View
        style={{
          paddingVertical: 5,
          paddingHorizontal: 12,
          backgroundColor: '#FFFFFF',
        }}
      >
        <CustomHeader
          left={['heading', 'other']}
          right={['search', 'filter', 'pagination']}
          heading={{
            text: `Imported ${fileData?.length} ${
              fileData?.length > 1 ? 'Customers' : 'Customer'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.divisions],
            stringInputItemOptions: [
              StringInputItemOptions.customerCode,
              StringInputItemOptions.mobileNumber,
            ],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
            showSearchCard: false,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalRecords,
            setPageNo: onChangePageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onChangePageSize,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {editableData?.length === 0 ? (
        <EmptyView
          minHeight={'0'}
          image={SVGS.NoProducts}
          header={'No Customers available.'}
          subHeader={''}
        />
      ) : (
        <>
          <View style={{ flex: 1 }}>
            <AllInclusiveTable
              columns={columns}
              data={getRowCellDataMap(editableData ?? [])}
              wrapperClassName="fixActionColumn"
            />
          </View>
          <View
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={
                customersResponse?.isLoading
                  ? 'Please Wait...'
                  : `${convertedData?.length > 0 ? 'Upload' : ''} ${
                      convertedData?.length
                    } ${
                      convertedData?.length > 1 || convertedData?.length === 0
                        ? 'Customers'
                        : 'Customer'
                    }`
              }
              onPress={() => postCustomers()}
              disabled={
                customersResponse?.isLoading || convertedData?.length === 0
              }
              outerStyle={{ width: 180 }}
              gradientColors={
                customersResponse?.isLoading || convertedData?.length === 0
                  ? [colors.grey.color, colors.grey.color]
                  : Object?.values(theme.gradientButton)
              }
              plainColor={theme.disabledButton.background}
              textStyle={[
                theme.fontConfig.bold,
                {
                  textAlign: 'center',
                  color: colors.white.color,
                },
              ]}
            />
          </View>
        </>
      )}
      <CustomerAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        getCustomers={() => null}
        customerDetailsResponse={undefined}
        getCustomerDetailsIsLoading={false}
        getCustomerDetailsIsError={false}
        bulkCustomerEdit={true}
        currentBulkEdit={currentEdit}
        handleBulkEdit={handleEdit}
      />
    </>
  );
};
