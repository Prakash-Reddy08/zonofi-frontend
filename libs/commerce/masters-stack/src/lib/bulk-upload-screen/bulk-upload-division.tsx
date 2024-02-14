import React, { useContext, useEffect, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import CustomerSearchCard from '../customer-search-card/customer-search-card';
import { DivisionAddDrawer } from '../division-add-drawer/division-add-drawer';
import {
  dispatch,
  getConfigByTableKey,
  updateHeaderVisible,
  useAppSelector,
  useSendBulkCustomersMutation,
  getWorkspaceId,
  getWorkspace,
  getSearchKey,
  showToast,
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
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import {
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

interface SortBy {
  sortBy: string;
  sortDirection: string;
  fileName: string;
  screen?: string;
}

interface BulkDivisionsProps {
  convertedData: any;
  fileName: string;
  screen: 'Divisions' | 'Head Divisions';
}

export const BulkUploadDivision: React.FC<BulkDivisionsProps> = ({
  convertedData,
  fileName,
  screen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postBulk, cfasResponse] = useSendBulkCustomersMutation();

  const columnConfig = useAppSelector(
    getConfigByTableKey(
      screen === 'Divisions' ? 'bulkDivisionUpload' : 'bulkHeadDivisionUpload'
    )
  );
  const selectedConfig = columnConfig;

  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');
  const searchText = useAppSelector(getSearchKey);

  const [pageNo, setPageNo] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);

  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const [editableData, setEditableData] = useState<any>([]);

  const [currentEdit, setCurrentEdit] = useState<any>(
    screen === 'Divisions'
      ? {
          name: '',
          code: '',
          headDivision: {
            label: '',
            value: '',
          },
        }
      : {
          name: '',
          code: '',
        }
  );

  const [currentEditIndex, setCurrentEditIndex] = useState<any>();

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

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

  useEffect(() => {
    setEditableData(convertedData);
  }, [convertedData]);

  console.log('editableData: ', editableData);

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
        divisionName: item?.divisionName
          ? item?.divisionName
          : item?.name
          ? item?.name
          : '',
        headerDivisionName: item?.headerDivisionName ?? item?.name,
        code: item?.code ? item?.code : '',
        headerDivision: item?.headerDivisionCode
          ? item?.headerDivisionCode
          : '',
        actions: (
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
            }}
          >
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
                setCurrentEdit(
                  screen === 'Divisions'
                    ? {
                        name: item?.divisionName,
                        code: item?.code,
                        headDivision: {
                          label: item?.headerDivision ?? '',
                          value: item?.headerDivision ?? '',
                        },
                      }
                    : {
                        name: item?.headerDivisionName ?? item?.name,
                        code: item?.code,
                      }
                );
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

  const postDivisions = () => {
    const divisions = editableData?.map((i: any) => {
      return screen === 'Divisions'
        ? {
            companyCode: companyCode,
            divisionName: i?.divisionName
              ? i?.divisionName
              : i?.name
              ? i?.name
              : '',
            code: i?.code ? i?.code : '',
            isActive: true,
            stateCode: '',
            headDivisionCode: i?.headerDivisionCode
              ? i?.headerDivisionCode
              : i?.headerDivisionCode?.value
              ? i?.headerDivisionCode?.value
              : '',
            isDefault: false,
          }
        : {
            companyCode: companyCode,
            name: i?.headerDivisionName
              ? i?.headerDivisionName
              : i?.name
              ? i?.name
              : '',
            code: i?.code ? i?.code : '',
            isActive: true,
            isDefault: false,
          };
    });

    const payload = {
      entity:
        screen === 'Divisions' ? 'DIVISION_MASTER' : 'HEAD_DIVISION_MASTER',
      records: divisions?.length > 0 ? divisions : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.businessDetails?.id,
    };

    postBulk(payload);
  };

  useEffect(() => {
    if (cfasResponse?.isSuccess) {
      dispatch(
        showToast({
          message:
            screen === 'Divisions'
              ? 'Bulk Divisions Uploaded!'
              : 'Bulk Head Divisions Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setTimeout(() => {
        navigate(CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST, {
          state: {
            selectedTab: screen === 'Divisions' ? 1 : 0,
          },
        });
      }, 1500);
    }
  }, [cfasResponse]);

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
            text: `Imported ${editableData?.length} ${screen}`,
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
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(editableData ?? []) ?? []}
        wrapperClassName="fixActionColumn"
      />
      <View style={{ marginTop: 15, alignSelf: 'flex-end' }}>
        <Button
          variant={'gradient'}
          text={`Upload ${editableData?.length} ${screen}`}
          onPress={() => postDivisions()}
          disabled={editableData?.length === 0}
          outerStyle={{ width: 150 }}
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
      <DivisionAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        getDivisions={() => null}
        getHeadDivisions={() => null}
        selectedTab={screen === 'Divisions' ? 1 : 0}
        selectedDivisionDetails={undefined}
        selectedHeadDivisionDetails={undefined}
        resetSelected={() => null}
        bulkDivisionEdit={true}
        bulkDivisionData={currentEdit}
        handleBulkEdit={handleEdit}
      />
    </>
  );
};
