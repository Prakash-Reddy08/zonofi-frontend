import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  updateHeaderVisible,
  useAppSelector,
  CustomerData as CData,
  useSendBulkCustomersMutation,
  getWorkspaceId,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  getSearchKey,
  showToast,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Popper } from '@mui/material';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  ColumnConfig,
  ColumnKey,
  CustomSvg,
  Environment,
  ErrorVariants,
  ListInputItemOptions,
  Modal,
  SelectDropDown,
  TableSkeleton,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { Switch } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { TextInput } from 'react-native';
import moment from 'moment';
import { isArray, isObject, isString } from 'lodash';
import CustomerSearchCard from '../customer-search-card/customer-search-card';
import { Hoverable } from 'react-native-web-hover';
import { CfaAddDrawer } from '../cfa-add-drawer/cfa-add-drawer';

interface SortBy {
  sortBy: string;
  sortDirection: string;
  fileName: string;
}

export const BulkUploadCfa = ({ convertedData, fileName }: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postCfaBulk, cfasResponse] = useSendBulkCustomersMutation();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkCfaUpload'));
  const selectedConfig = columnConfig;
  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');

  const searchText = useAppSelector(getSearchKey);
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();

  const [pageNo, setPageNo] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);

  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const [editableData, setEditableData] = useState<any>([]);

  const [currentEdit, setCurrentEdit] = useState<any>({
    name: '',
    code: '',
    phone: '',
    email: '',
    address: '',
    pin: '',
    city: '',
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

  const [currentEditIndex, setCurrentEditIndex] = useState<any>();

  const [proceedModal, setProceedModal] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });

  const [isSearchShow, setIsSearchShow] = useState(false);
  const textStyle: TextStyle = {
    fontSize: 16,
    color: theme.text.primary,
    fontFamily: theme.fontConfig.regular.fontFamily,
    // @ts-ignore
    textWrap: 'nowrap',
  };
  const workspaceDetails = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const companyCode = workspaceDetails?.code;

  const navigate = useNavigate();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
  };

  const getStateOption = (obj: any, options: any) => {
    if (options?.length > 0) {
      return options?.filter(
        (i: any) =>
          i?.label?.replaceAll(' ', '')?.toLowerCase() ===
          obj.label?.replaceAll(' ', '')?.toLowerCase()
      )[0];
    } else {
      return {};
    }
  };

  const [sortDirection, setSortDirection] = useState('ASC');

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const handleNavigate = () => {
    // navigate(-1);
  };

  const columns = useReactTableCell(
    selectedConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  const parseData = async () => {
    let temp = convertedData?.map((item: any) => {
      console.log('item: ', item);
      const selectedState = stateOptions?.find((state) => {
        return (
          state?.label?.toLowerCase()?.trim() ===
          item?.state?.toString()?.toLowerCase()
        );
      });
      if (selectedState) {
        return {
          ...item,
          stateCode: selectedState?.value,
          country: 'IN',
        };
      }
      return {
        ...item,
        state: '-',
        stateCode: '',
        country: 'IN',
      };
    });
    setEditableData(temp);
  };

  useEffect(() => {
    parseData();
  }, [convertedData, stateOptions]);

  console.log('editableData: ', editableData);

  useEffect(() => {
    setProceedModal(false);
    if (cfasResponse?.isSuccess) {
      setSuccessModal(true);
    }
  }, [cfasResponse]);

  React.useEffect(() => {
    setPageNo(1);
  }, [searchText]);

  React.useEffect(() => {
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerSearchList('keyEnter');
    // buildData()
  };

  React.useEffect(() => {
    setShowSearchCard(true);
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <CustomerSearchCard
        companyName={item?.companyName ?? '-'}
        customerCode={item?.distributorCode}
        mobile={item?.phone ?? '-'}
        status={item?.status ?? '-'}
        cityName={item?.cityName ?? '-'}
        isActive={item?.isActive === 1 ? true : false}
        showViewDetail={false}
      />
    );
  };

  const handleEdit = (data: any) => {
    const newData = editableData?.map((i: any, index: any) => {
      if (index === currentEditIndex) {
        return data;
      } else {
        return i;
      }
    });
    setEditableData(newData);
  };

  const handleDelete = (ind: number) => {
    const newData = editableData?.filter((i: any, index: any) => index !== ind);
    setEditableData(newData);
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item: any, index: any) => {
      return {
        cfaName: {
          companyName: item?.cfaName,
          profilePic: item?.profilePic,
          status: '',
          textOverflowLimit: 40,
          isHyperLink: false,
          swapIcon: true,
        },
        cfaCode: item?.cfaCode ? item?.cfaCode : '',
        mobileNumber: item?.mobileNumber ? item?.mobileNumber : '',
        emailId: item?.email ? item?.email : '',
        postalCode: item?.pinCode ? item?.pinCode : '',
        stateCode: item?.state ? item?.state : '',
        countryCode: 'IN',
        cityName: item?.city ? item?.city : '',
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
                  address: item?.address,
                  pin: item?.pinCode,
                  city: item?.city,
                  state: getStateOption(
                    { value: item?.state, label: item?.state },
                    stateOptions
                  ),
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
    const cfas = editableData?.map((item: any) => {
      return {
        companyCode: companyCode,
        fulfillmentLocationCode: item?.cfaCode
          ? item?.cfaCode
          : item?.code
          ? item?.code
          : '',
        GSTNumber: '',
        supplierName: item?.cfaName
          ? item?.cfaName
          : item?.name
          ? item?.name
          : '',
        isActive: true,
        stateCode: item?.stateCode,
        cityName: item?.city ?? '',
        email: item?.email ?? '',
        fulfillmentAddress: '',
        businessPan: '',
        postalCode: item?.pinCode ? item?.pinCode : item?.pin ? item?.pin : '',
        country: item?.country ?? '',
        phone: item?.phone
          ? item?.phone
          : item?.mobileNumber
          ? item?.mobileNumber
          : '',
      };
    });

    const payload = {
      entity: 'CFA_MASTER',
      records: cfas?.length > 0 ? cfas : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.businessDetails?.id,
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
      let list: {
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
          right={['search', 'filter', 'break', 'pagination']}
          heading={{
            text: `Imported ${editableData?.length} ${
              editableData?.length > 1 ? 'CFAs' : 'CFA'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: searchData ?? [],
            showSearchCard: showSearchCard,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {getStatesAPIResponse?.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(editableData ?? []) ?? []}
          wrapperClassName="fixActionColumn"
        />
      )}
      <View style={{ marginTop: 15, alignSelf: 'flex-end' }}>
        <Button
          variant={'gradient'}
          text={`Upload ${editableData?.length} Cfas`}
          onPress={() => postCfas()}
          outerStyle={{ width: 150 }}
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
      <CfaAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        getCfas={() => null}
        bulkCfaEdit={true}
        cfaResponse={currentEdit}
        getCfaResponseIsLoading={false}
        currentBulkEdit={currentEdit}
        handleBulkEdit={handleEdit}
      />
    </>
  );
};

const styles = StyleSheet.create({
  checkBox: {
    height: 16,
    width: 16,
    marginRight: 8,
  },
  switch: { height: 24, borderRadius: 14 },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 30,
    borderRadius: 8,
    marginTop: 12,
    width: '100%',
    zIndex: 0,
  },
  placeholderTextstyle: {
    marginTop: -5,
  },
  textInputStyle: {
    fontSize: 16,
  },
  dropDownContainerStyles: {
    width: 215,
    borderColor: '#29346280',
    zIndex: 420000000,
  },
  selectContainerStyle: {
    height: 50,
    marginTop: 20,
    paddingRight: 6,
  },
  textInput: {
    textAlign: 'center',
    width: 100,
    height: 30,
    backgroundColor: '#FFFFFF',
    borderColor: '#29346240',
    borderWidth: 1,
    borderRadius: 4,
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
  },
});
