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
import { isArray } from 'lodash';
import { getConfigValue } from '@zonofi/common';

interface BulkCustomerProps {
  convertedData: any;
  fileName: string;
  screen: string;
}

interface customerUpload {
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
  convertedData,
  fileName,
  screen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [sortBy, setSortBy] = useState('');
  const searchText = useAppSelector(getSearchKey);

  const [editableData, setEditableData] = useState<customerUpload[]>([]);

  const [sortDirection, setSortDirection] = useState('ASC');

  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [searchedData, setSearchedData] = useState<customerUpload[]>([]);

  const [currentEditIndex, setCurrentEditIndex] = useState<number>();

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [postCustomerBulk, customersResponse] = useBulkUploadMutation();

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const workspaceDetails = useAppSelector(getWorkspace);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const [mobileNumber, setMobileNumber] = useState('');
  const [customerCode, setCustomercode] = useState('');

  const [filterEmpty, setFilterEmpty] = useState<boolean>(false);

  const getSelectedIds = (key: any) =>
    getSelectedFilterIds(appliedFilters, key);

  const companyCode = workspaceDetails?.code;

  const navigate = useNavigate();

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

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkCustomerUpload')
  );

  const handleNavigate = () => {
    // navigate(-1);
  };

  const handleEdit = (data: customerUpload) => {
    const newData = editableData?.map((i: any, index: number) => {
      if (index === currentEditIndex) {
        return data;
      } else {
        return i;
      }
    });
    parseData(newData);
  };

  const handleDelete = (ind: number) => {
    const newData = editableData?.filter(
      (i: customerUpload, index: number) => index !== ind
    );
    setEditableData(newData);
  };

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
      setTimeout(() => {
        navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
      }, 1500);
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
    const mapDataToInputItems = (data: any, idKey: any, valueKey: any) =>
      data?.map((x: any) => ({
        id: x[idKey],
        value: x[valueKey],
        selected: false,
      }));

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
    const mobile = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem?.[StringInputItemOptions?.mobileNumber]
      : '';
    setMobileNumber(mobile);
    const customerCode = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem?.[StringInputItemOptions?.customerCode]
      : '';
    setCustomercode(customerCode);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    let filteredData = [...editableData];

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
        filteredData = filteredData?.filter((i: any) =>
          filteredDivs?.includes(i?.division[0]?.value?.toLowerCase())
        );
      }
    }

    if (searchText) {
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

    if (
      (searchText?.length || divisionsFilter?.length) &&
      filteredData?.length === 0
    ) {
      setFilterEmpty(true);
    } else {
      setFilterEmpty(false);
      setSearchedData(filteredData);
    }
  }, [
    editableData,
    searchText,
    mobileNumber,
    customerCode,
    appliedFilters?.listInputItem?.[ListInputItemOptions?.divisions],
  ]);

  const parseData = async (data: customerUpload[]) => {
    const temp = data?.map((item: any) => {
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
      const divisions = divisionDropdownOptions?.filter((i) => {
        if (isArray(reformedItem?.division)) {
          return reformedItem?.division
            ?.map((i: any) => i?.value?.toLowerCase()?.trim())
            ?.includes(i?.value?.trim()?.toLowerCase());
        } else {
          return reformedItem?.division
            ?.toLowerCase()
            ?.trim()
            ?.split(',')
            ?.includes(i?.value?.trim()?.toLowerCase());
        }
      });
      const cfas = cfaSearchAPIResponse?.data?.cfas
        ?.filter((cfa) => {
          if (isArray(reformedItem?.cfa)) {
            return reformedItem?.cfa
              ?.map((i: any) => i?.cfaCode?.toLowerCase()?.trim())
              ?.includes(cfa?.fulfillmentLocationCode?.trim()?.toLowerCase());
          } else {
            return reformedItem?.cfa
              ?.toLowerCase()
              ?.trim()
              ?.split(',')
              ?.includes(cfa?.fulfillmentLocationCode?.trim()?.toLowerCase());
          }
        })
        ?.map((i) => {
          const selectedCfaInReform = reformedItem?.cfa?.filter(
            (cfa: any) => cfa?.id === i?.id
          );
          if (selectedCfaInReform?.length !== 0) {
            return {
              cfaCode: i?.fulfillmentLocationCode,
              divisions: selectedCfaInReform?.[0]?.divisions,
              id: i?.id,
              name: i?.supplierName,
              salesOrg: '',
            };
          }
          return {
            cfaCode: i?.fulfillmentLocationCode,
            divisions: i?.divisionData,
            id: i?.id,
            name: i?.supplierName,
            salesOrg: '',
          };
        });

      const dlExp = reformedItem?.dlExpiry?.includes('-')
        ? dayjs(
            reformedItem?.dlExpiry,
            reformedItem?.dlExpiry?.length > 8 ? 'DD-MM-YYYY' : 'DD-MM-YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.dlExpiry?.includes('/')
        ? dayjs(
            reformedItem?.dlExpiry,
            reformedItem?.dlExpiry?.length > 8 ? 'DD/MM/YYYY' : 'DD/MM/YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.dlExpiry;
      if (selectedState || selectedShippingState || divisions || cfas) {
        return {
          ...reformedItem,
          state: selectedState,
          shippingState: selectedShippingState,
          division: divisions,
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
    setEditableData(temp);
  };

  useEffect(() => {
    parseData(convertedData);
  }, [
    convertedData,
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

  const postCustomers = () => {
    const customers = editableData?.map((item: any) => {
      const newCfas = item?.cfa?.map((i: CustomerSearchCFA) => {
        return {
          divisionCodes: i?.divisions?.map((x) => ({
            code: x?.code,
            isActive: x?.isActive,
          })),
          cfaCode: i?.cfaCode,
          salesOrg: i?.salesOrg,
        };
      });

      return {
        phone: item?.mobileNumber ? '091' + item?.mobileNumber : '',
        phone2: '',
        companyCode: companyCode,
        isActive: true,
        customerDetails: {
          name: item?.customerName,
          companyName: item?.firmName,
          telephone: '091' + item?.mobileNumber,
          email: item?.email,
          CSTNumber: item?.cstNumber,
          gstin: item?.gstNumber,
          dlNumber: item?.licenseNumber,
          dlExpiry: item?.licenseExpiryDate
            ? dayjs(item?.licenseExpiryDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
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
        },
        cfa: newCfas,
        creditLimitDetails: [],
      };
    });

    const payload = {
      entity: 'CUSTOMER_MASTER',
      records: customers?.length > 0 ? customers : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.id ?? '',
    };
    postCustomerBulk(payload);
  };

  const getRowCellDataMap = (data: customerUpload[]) => {
    return data?.map((item: any, index: number) => {
      return {
        firmName: item?.firmName,
        customerName: item?.customerName,
        customerCode: item?.customerCode,
        mobileNumber: item?.mobileNumber,
        email: item?.email,
        gstNumber: item?.gstNumber,
        cstNumber: Number(item?.cstNumber),
        licenseNumber: item?.licenseNumber,
        licenseExpiryDate: item?.licenseExpiryDate
          ? item?.licenseExpiryDate
          : '',
        division: Array.isArray(item?.division)
          ? item?.division?.map((i: any) => i?.value)?.join(',')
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
                setCurrentEditIndex(index);
                setCurrentEdit({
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
              onPress={() => handleDelete(index)}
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
          right={['search', 'filter']}
          heading={{
            text: `Imported ${convertedData?.length} ${
              convertedData?.length > 1 ? 'Customers' : 'Customer'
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
            searchData: searchedData,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {filterEmpty ? (
        <EmptyView
          minHeight={'85.5vh'}
          image={SVGS.NoProducts}
          header={'No Customers available.'}
          subHeader={''}
        />
      ) : (
        <View
          // @ts-ignore
          style={{ height: '100%', maxHeight: '80vh' }}
        >
          <AllInclusiveTable
            columns={columns}
            data={
              getRowCellDataMap(
                searchedData?.length > 0 ? searchedData : editableData ?? []
              ) ?? []
            }
            wrapperClassName="fixActionColumn"
          />
          <View
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={`${editableData?.length > 0 ? 'Upload' : ''} ${
                editableData?.length
              } ${
                editableData?.length > 1 || editableData?.length === 0
                  ? 'Customers'
                  : 'Customer'
              }`}
              onPress={() => postCustomers()}
              disabled={editableData?.length === 0}
              outerStyle={{ width: 180 }}
              gradientColors={
                editableData?.length === 0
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
        </View>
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
