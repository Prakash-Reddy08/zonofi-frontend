import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  useAppSelector,
  useBulkUploadMutation,
  getWorkspaceId,
  getWorkspace,
  getSearchKey,
  showToast,
  useLazyGetAllStatesQuery,
  CfaFormDetails,
  isOpenDrawerProps,
  addListInputItems,
  getAppliedFilters,
  getSelectedFilterIds,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  Environment,
  ErrorVariants,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TextStyle, TouchableOpacity, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { CustomerSearchCard } from '@zonofi/commerce-customers-stack';
import { CfaAddDrawer } from '@zonofi/commerce-cfa-stack';
import { isObject } from 'lodash';
import { getConfigValue } from '@zonofi/common';

interface SortBy {
  sortBy: string;
  sortDirection: string;
  fileName: string;
}

interface stateOption {
  label?: string;
  value?: string;
}

interface CfaUpload {
  cfaName: string;
  cfaCode: string;
  mobileNumber: string;
  email: string;
  pinCode: string;
  state: stateOption;
  country: string;
  city: string;
  stateCode?: string;
}

export const BulkUploadCfa = ({ convertedData, fileName }: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postCfaBulk, cfasResponse] = useBulkUploadMutation();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkCfaUpload'));
  const selectedConfig = columnConfig;
  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');

  const searchText = useAppSelector(getSearchKey);
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [editableData, setEditableData] = useState<CfaUpload[]>([]);

  const [mobileNumber, setMobileNumber] = useState('');
  const [filterEmpty, setFilterEmpty] = useState<boolean>(false);
  const [searchedData, setSearchedData] = useState<CfaUpload[]>([]);

  const [currentEdit, setCurrentEdit] = useState<CfaFormDetails>({
    name: '',
    code: '',
    phone: '',
    email: '',
    pin: '',
    city: '',
    address: '',
    state: {
      label: '',
      value: '',
    },
    country: 'IN',
    divisions: '',
    customers: '',
    businessPan: '',
    gstNumber: '',
  });

  const [currentEditIndex, setCurrentEditIndex] = useState<number>();

  const [proceedModal, setProceedModal] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);

  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });

  const [isSearchShow, setIsSearchShow] = useState(false);

  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;

  const navigate = useNavigate();

  const [sortDirection, setSortDirection] = useState('ASC');

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const handleNavigate = () => {
    // navigate(-1);
  };

  const getSelectedIds = (key: any) =>
    getSelectedFilterIds(appliedFilters, key);

  const columns = useReactTableCell(
    selectedConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  const parseData = async (data: CfaUpload[]) => {
    const temp = data?.map((item: any) => {
      const selectedState = isObject(item?.state)
        ? item?.state
        : stateOptions?.find((state) => {
            return (
              state?.label?.toLowerCase()?.trim() ===
              item?.state?.toString()?.toLowerCase()?.trim()
            );
          });
      if (selectedState) {
        return {
          ...item,
          state: selectedState,
          country: 'IN',
        };
      }
      return {
        ...item,
        state: {},
        country: 'IN',
      };
    });
    setEditableData(temp);
  };

  useEffect(() => {
    parseData(convertedData);
  }, [convertedData, stateOptions?.length]);

  useEffect(() => {
    const mapDataToInputItems = (data: any, idKey: any, valueKey: any) =>
      data?.map((x: any) => ({
        id: x[idKey],
        value: x[valueKey],
        selected: false,
      }));

    const stateInputItems = mapDataToInputItems(
      getStatesAPIResponse?.data,
      'id',
      'name'
    );
    dispatch(
      addListInputItems({
        inputItems: stateInputItems,
        key: ListInputItemOptions?.states,
      })
    );
  }, [getStatesAPIResponse?.data]);

  useEffect(() => {
    let filteredData = [...editableData];

    const statesFilter = getSelectedIds(ListInputItemOptions?.states);

    if (statesFilter?.length > 0) {
      const filteredDivs = getStatesAPIResponse?.data
        ?.filter((i) => {
          return statesFilter?.includes(i?.id);
        })
        ?.map((i) => {
          return i?.name?.toLowerCase();
        });

      if (filteredDivs) {
        filteredData = filteredData?.filter((i: any) =>
          filteredDivs?.includes(i?.state?.label?.toLowerCase())
        );
      }
    }

    if (searchText) {
      filteredData = filteredData.filter(
        (data) =>
          data?.mobileNumber
            ?.toLowerCase()
            ?.includes(searchText?.toLowerCase()) ||
          data?.cfaCode?.toLowerCase().includes(searchText?.toLowerCase()) ||
          data?.cfaName?.toLowerCase()?.includes(searchText?.toLowerCase())
      );
    }
    if (
      (searchText?.length || statesFilter?.length) &&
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
    appliedFilters?.listInputItem?.[ListInputItemOptions?.states],
  ]);

  useEffect(() => {
    setProceedModal(false);
    if (cfasResponse?.isSuccess) {
      setSuccessModal(true);
    }
  }, [cfasResponse]);

  React.useEffect(() => {
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  React.useEffect(() => {
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const handleEdit = (data: CfaUpload) => {
    const newData = editableData?.map((i: any, index: any) => {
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
      (i: CfaUpload, index: number) => index !== ind
    );
    setEditableData(newData);
  };

  const getRowCellDataMap = (data: CfaUpload[]) => {
    return data?.map((item: any, index: number) => {
      return {
        cfaName: {
          companyName: item?.cfaName,
          profilePic: '',
          status: '',
          textOverflowLimit: 40,
          isHyperLink: false,
          swapIcon: true,
        },
        cfaCode: item?.cfaCode ? item?.cfaCode : '',
        mobileNumber: item?.mobileNumber ? item?.mobileNumber : '',
        email: item?.email ? item?.email : '',
        pinCode: item?.pinCode ? item?.pinCode : '',
        state: item?.state?.label ? item?.state?.label : '',
        country: 'IN',
        city: item?.city ? item?.city : '',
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
                  name: item?.cfaName,
                  code: item?.cfaCode,
                  phone: item?.mobileNumber,
                  email: item.email,
                  pin: item?.pinCode,
                  city: item?.city,
                  address: item?.address,
                  state: item?.state,
                  country: item?.country ?? 'IN',
                  divisions: item?.noOfDivisions ?? '',
                  customers: item?.noOfCustomers ?? '',
                  businessPan: item?.businessPan ?? '',
                  gstNumber: item?.gstNumber ?? '',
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

  const postCfas = () => {
    const cfas = editableData?.map((item: CfaUpload) => {
      return {
        companyCode: companyCode,
        fulfillmentLocationCode: item?.cfaCode ? item?.cfaCode : '',
        GSTNumber: '',
        supplierName: item?.cfaName ? item?.cfaName : '',
        isActive: true,
        stateCode: item?.state?.value,
        cityName: item?.city ?? '',
        email: item?.email ?? '',
        fulfillmentAddress: '',
        businessPan: '',
        postalCode: item?.pinCode ? item?.pinCode : '',
        country: item?.country ?? '',
        phone: item?.mobileNumber ? item?.mobileNumber : '',
      };
    });

    const payload = {
      entity: 'CFA_MASTER',
      records: cfas?.length > 0 ? cfas : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.id ?? '',
    };

    postCfaBulk(payload);
  };

  useEffect(() => {
    if (cfasResponse?.isSuccess) {
      dispatch(
        showToast({
          message: 'Bulk Cfas Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setTimeout(() => {
        navigate(CFA_COMMERCE_APP_ROUTES.CFA_LIST);
      }, 1500);
    }
  }, [cfasResponse]);

  useEffect(() => {
    getStatesAPI();
  }, []);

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
    }
  }, [getStatesAPIResponse]);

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
              convertedData?.length > 1 ? 'CFAs' : 'CFA'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions?.states],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: searchedData ?? [],
            placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {getStatesAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : filterEmpty ? (
        <EmptyView
          minHeight={'85.5vh'}
          image={SVGS.NoProducts}
          header={'No Cfas available.'}
          subHeader={''}
        />
      ) : (
        <View
          // @ts-ignore
          style={{ height: '100%', maxHeight: '78vh' }}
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
            style={{
              marginRight: 5,
              alignSelf: 'flex-end',
              marginBottom: 10,
            }}
          >
            <Button
              variant={'gradient'}
              text={`${editableData?.length > 0 ? 'Upload' : ''} ${
                editableData?.length
              } ${
                editableData?.length > 1 || editableData?.length === 0
                  ? 'CFAs'
                  : 'CFA'
              }`}
              onPress={() => postCfas()}
              outerStyle={{ width: 180 }}
              disabled={editableData?.length === 0}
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
      <CfaAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        getCfas={() => null}
        bulkCfaEdit={true}
        cfaResponse={undefined}
        getCfaResponseIsLoading={false}
        currentBulkEdit={currentEdit}
        handleBulkEdit={handleEdit}
      />
    </>
  );
};
