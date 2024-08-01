import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  useAppSelector,
  useBulkUploadMutation,
  getWorkspace,
  getSearchKey,
  showToast,
  useLazyGetAllStatesQuery,
  CfaFormDetails,
  isOpenDrawerProps,
  getAppliedFilters,
  getSelectedFilterIds,
  ListInputItemOptions,
  ErrorVariants,
  getPaginationKey,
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
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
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
  id: number;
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

export const BulkUploadCfa = ({ fileData, fileName }: any) => {
  const currentTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const { theme } = currentTheme;

  const [postCfaBulk, cfasResponse] = useBulkUploadMutation();
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkCfaUpload'));
  const selectedConfig = columnConfig;
  const searchText = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const workspaceDetails = useAppSelector(getWorkspace);

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [editableData, setEditableData] = useState<CfaUpload[]>([]);
  const [convertedData, setConvertedData] = useState<CfaUpload[]>([]);
  const [totalRecords, setTotalRecords] = useState(fileData?.length);
  const [pageSize, setPageSize] = useState(pagination || 0);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [editedRecords, setEditedRecords] = useState<CfaUpload[]>([]);
  const [deletedProductsIds, setDeletedProductsIds] = useState<number[]>([]);
  const [currentEditId, setCurrentEditId] = useState<number>();
  const [proceedModal, setProceedModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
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
  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });

  const companyCode = workspaceDetails?.code;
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

  const parseData = async (
    data: CfaUpload[],
    startRecord?: number,
    endRecord?: number
  ) => {
    if (startRecord && endRecord) {
      data = data?.slice(startRecord - 1, endRecord);
    }
    return data?.map((item: any) => {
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
  };

  useEffect(() => {
    getStatesAPI();
  }, []);

  useEffect(() => {
    setConvertedData(fileData);
    setTotalRecords(fileData?.length);
  }, [fileData]);

  useEffect(() => {
    parseData(convertedData, startRecord, endRecord).then((res) =>
      setEditableData(res)
    );
  }, [convertedData, stateOptions]);

  useEffect(() => {
    let filteredData = [...convertedData];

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

    if (searchText?.length !== 0) {
      onChangePageSize(20);
      filteredData = filteredData.filter(
        (data) =>
          data?.mobileNumber
            ?.toLowerCase()
            ?.includes(searchText?.toLowerCase()) ||
          data?.cfaCode?.toLowerCase().includes(searchText?.toLowerCase()) ||
          data?.cfaName?.toLowerCase()?.includes(searchText?.toLowerCase())
      );
    }
    parseData(filteredData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  }, [
    convertedData,
    searchText,
    pageNo,
    pageSize,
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

  useEffect(() => {
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const handleEdit = (data: CfaUpload) => {
    const ModifiedData = convertedData
      ?.map((i: any) => {
        const obj = editedRecords?.find((obj) => obj.id === i.id);
        return obj ? obj : i;
      })
      ?.filter((i: CfaUpload) => !deletedProductsIds?.includes(Number(i?.id)));

    const newData = ModifiedData?.map((i: any) => {
      if (i?.id === currentEditId) {
        return data;
      } else {
        return i;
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
    parseData(newData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  };

  const handleDelete = (id: number) => {
    const newData = convertedData?.filter(
      (i: CfaUpload, index: number) => i?.id !== id
    );
    setConvertedData(newData);
    parseData(newData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  };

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
                setCurrentEditId(item?.id);
                setCurrentEdit({
                  id: item?.id,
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

  const postCfas = () => {
    parseData(convertedData)?.then((res) => {
      const cfas = res?.map((item: CfaUpload) => {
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
    });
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
          right={['search', 'filter', 'pagination']}
          heading={{
            text: `Imported ${totalRecords} ${
              totalRecords > 1 ? 'CFAs' : 'CFA'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          filter={{}}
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
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {editableData?.length === 0 ? (
        <EmptyView
          minHeight={'0'}
          image={SVGS.NoProducts}
          header={'No Cfas available.'}
          subHeader={''}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? [])}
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
              text={
                cfasResponse?.isLoading
                  ? 'Please Wait...'
                  : `${convertedData?.length > 0 ? 'Upload' : ''} ${
                      convertedData?.length
                    } ${
                      convertedData?.length > 1 || convertedData?.length === 0
                        ? 'CFAs'
                        : 'CFA'
                    }`
              }
              onPress={() => postCfas()}
              outerStyle={{ width: 180 }}
              disabled={convertedData?.length === 0}
              gradientColors={
                convertedData?.length === 0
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
