import React, { useContext, useEffect, useState } from 'react';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { CustomerSearchCard } from '@zonofi/commerce-customers-stack';
import { DivisionAddDrawer } from '@zonofi/commerce-divisions-stack';
import {
  dispatch,
  getConfigByTableKey,
  useAppSelector,
  getWorkspaceId,
  getWorkspace,
  getSearchKey,
  showToast,
  DivisionFormDetails,
  HeadDivisionFormDetails,
  useLazyGetHeadDivisionsQuery,
  getPrincipalWorkspaceDetails,
  useBulkUploadMutation,
  isOpenDrawerProps,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  Environment,
  ErrorVariants,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { isObject } from 'lodash';
import { getConfigValue } from '@zonofi/common';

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

interface DivisionUpload {
  divisionName?: string;
  divisionCode?: string;
  headDivisionName?: string;
  headDivisionCode?: string;
}

export const BulkUploadDivision: React.FC<BulkDivisionsProps> = ({
  convertedData,
  fileName,
  screen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postBulk, cfasResponse] = useBulkUploadMutation();

  const columnConfig = useAppSelector(
    getConfigByTableKey(
      screen === 'Divisions' ? 'bulkDivisionUpload' : 'bulkHeadDivisionUpload'
    )
  );
  const selectedConfig = columnConfig;

  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');
  const searchText = useAppSelector(getSearchKey);

  const [editableData, setEditableData] = useState<DivisionUpload[]>([]);

  const [searchedData, setSearchedData] = useState<DivisionUpload[]>([]);

  const [filterEmpty, setFilterEmpty] = useState<boolean>(false);

  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  const [currentEdit, setCurrentEdit] = useState<
    DivisionFormDetails | HeadDivisionFormDetails
  >(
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

  const [currentEditIndex, setCurrentEditIndex] = useState<number>();

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });

  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [isSearchShow, setIsSearchShow] = useState(false);

  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;

  const navigate = useNavigate();

  const [sortDirection, setSortDirection] = useState('ASC');

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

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
    listHeadDivisionAPI(selectedPrincipal?.sellerId);
  }, []);

  useEffect(() => {
    let filteredData = [...editableData];

    if (searchText) {
      const nameKey =
        screen === 'Divisions' ? 'divisionName' : 'headDivisionName';
      const codeKey =
        screen === 'Divisions' ? 'divisionCode' : 'headDivisionCode';

      filteredData = filteredData.filter(
        (data) =>
          data?.[nameKey]?.toLowerCase()?.includes(searchText?.toLowerCase()) ||
          data?.[codeKey]?.toLowerCase().includes(searchText?.toLowerCase())
      );
    }

    if (searchText?.length && filteredData?.length === 0) {
      setFilterEmpty(true);
    } else {
      setFilterEmpty(false);
      setSearchedData(filteredData);
    }
  }, [editableData, searchText]);

  useEffect(() => {
    if (listHeadDivisionAPIResponse?.isSuccess) {
      const headDivisionList = listHeadDivisionAPIResponse?.data?.map(
        (headDivision) => {
          return { value: headDivision?.code, label: headDivision?.name };
        }
      );
      setHeadDivisionOptions((prevState: any) => {
        return headDivisionList;
      });
    }
  }, [listHeadDivisionAPIResponse]);

  const parseData = async (data: DivisionUpload[]) => {
    const temp = data?.map((item: any) => {
      const selectedDivision = isObject(item?.headDivisionName)
        ? item?.headDivisionName
        : headDivisionOptions?.find((division) => {
            return (
              division?.label?.toLowerCase()?.trim() ===
              item?.headDivisionName?.toString()?.toLowerCase()?.trim()
            );
          });
      if (selectedDivision) {
        return {
          ...item,
          headDivisionName: selectedDivision,
          country: 'IN',
        };
      }
      return {
        ...item,
        headDivisionName: {},
        country: 'IN',
      };
    });
    setEditableData(temp);
  };

  useEffect(() => {
    if (screen === 'Divisions') {
      parseData(convertedData);
    }
  }, [convertedData, headDivisionOptions?.length]);

  useEffect(() => {
    setEditableData(convertedData);
  }, [convertedData]);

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

  const handleEdit = (data: DivisionUpload) => {
    const newData = editableData?.map((i: any, index: number) => {
      if (index === currentEditIndex) {
        return data;
      } else {
        return i;
      }
    });
    if (screen === 'Divisions') {
      parseData(newData);
    } else {
      setEditableData(newData);
    }
  };

  const handleDelete = (ind: number) => {
    const newData = editableData?.filter(
      (i: DivisionUpload, index: number) => index !== ind
    );
    setEditableData(newData);
  };

  const getRowCellDataMap = (data: DivisionUpload[]) => {
    return data?.map((item: any, index: number) => {
      return {
        divisionName: item?.divisionName ? item?.divisionName : '',
        headDivisionName: isObject(item?.headDivisionName)
          ? item?.headDivisionName?.label
          : item?.headDivisionName,
        divisionCode: item?.divisionCode ? item?.divisionCode : '',
        headDivisionCode: item?.headDivisionCode ? item?.headDivisionCode : '',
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
                        code: item?.divisionCode,
                        headDivision: item?.headDivisionName,
                      }
                    : {
                        name: item?.headDivisionName ?? '',
                        code: item?.headDivisionCode ?? '',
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
            name: i?.divisionName ? i?.divisionName : '',
            code: i?.divisionCode ? i?.divisionCode : '',
            isActive: true,
            stateCode: '',
            headDivisionCode: i?.headDivisionName?.value
              ? i?.headDivisionName?.value
              : '',
            isDefault: false,
          }
        : {
            companyCode: companyCode,
            name: i?.headDivisionName ? i?.headDivisionName : '',
            code: i?.headDivisionCode ? i?.headDivisionCode : '',
            isActive: true,
            isDefault: false,
          };
    });

    postBulk({
      entity:
        screen === 'Divisions' ? 'DIVISION_MASTER' : 'HEADER_DIVISION_MASTER',
      records: divisions?.length > 0 ? divisions : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceId,
    });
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
          right={['search']}
          heading={{
            text: `Imported ${convertedData?.length} ${
              screen === 'Divisions' ? 'Division' : 'Head Division'
            }${convertedData?.length > 1 ? 's' : ''}`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: searchedData,
            placeholderText:
              screen === 'Divisions'
                ? 'Search by Division Name, Division Code'
                : 'Search by Head Division Name, Head Division Code',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {filterEmpty ? (
        <EmptyView
          minHeight={'85.5vh'}
          image={SVGS.NoProducts}
          header={`No ${screen} available.`}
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
              } ${screen === 'Divisions' ? 'Division' : 'Head Division'}${
                editableData?.length > 1 || editableData?.length === 0
                  ? 's'
                  : ''
              }`}
              onPress={() => postDivisions()}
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
