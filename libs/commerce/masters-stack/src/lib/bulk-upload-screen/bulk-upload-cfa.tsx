import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  updateHeaderVisible,
  useAppSelector,
  CustomerData as CData,
  useSendBulkCustomersMutation,
  getWorkspaceId,
  getWorkspace,
  getSearchKey,
  showToast,
  useLazyGetAllStatesQuery,
  CfaFormDetails,
} from '@zonofi/seller-rtk-store';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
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
  getConfigValue,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TextStyle, TouchableOpacity, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import CustomerSearchCard from '../customer-search-card/customer-search-card';
import { CfaAddDrawer } from '../cfa-add-drawer/cfa-add-drawer';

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

  const [editableData, setEditableData] = useState<CfaUpload[]>([]);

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
    const temp = convertedData?.map((item: any) => {
      const selectedState = stateOptions?.find((state) => {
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
    parseData();
  }, [convertedData, stateOptions]);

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

  const handleEdit = (data: CfaUpload) => {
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
        cfaResponse={undefined}
        getCfaResponseIsLoading={false}
        currentBulkEdit={currentEdit}
        handleBulkEdit={handleEdit}
      />
    </>
  );
};
