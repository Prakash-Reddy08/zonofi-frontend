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
  fileData: any;
  fileName: string;
  screen: 'Divisions' | 'Head Divisions';
}

interface DivisionUpload {
  id: number;
  divisionName?: string;
  divisionCode?: string;
  headDivisionName?: string;
  headDivisionCode?: string;
}

export const BulkUploadDivision: React.FC<BulkDivisionsProps> = ({
  fileData,
  fileName,
  screen,
}) => {
  const [postBulk, bulkResponse] = useBulkUploadMutation();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  const workspaceDetails = useAppSelector(getWorkspace);
  const searchText = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columnConfig = useAppSelector(
    getConfigByTableKey(
      screen === 'Divisions' ? 'bulkDivisionUpload' : 'bulkHeadDivisionUpload'
    )
  );
  const pagination = useAppSelector(getPaginationKey);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedConfig = columnConfig;
  const companyCode = workspaceDetails?.code;
  const navigate = useNavigate();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [pageSize, setPageSize] = useState(pagination || 0);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(fileData?.length);
  const [editableData, setEditableData] = useState<DivisionUpload[]>([]);
  const [convertedData, setConvertedData] = useState<DivisionUpload[]>([]);
  const [editedRecords, setEditedRecords] = useState<DivisionUpload[]>([]);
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
  const [currentEditId, setCurrentEditId] = useState<number>();
  const [showSearchCard, setShowSearchCard] = useState(true);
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
    let filteredData = [...convertedData];

    if (searchText?.length !== 0) {
      onChangePageSize(20);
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

    parseData(filteredData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  }, [convertedData, searchText, pageNo, pageSize]);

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

  const parseData = async (
    data: DivisionUpload[],
    startRecord?: number,
    endRecord?: number
  ) => {
    if (startRecord && endRecord) {
      data = data?.slice(startRecord - 1, endRecord);
    }

    if (screen === 'Divisions') {
      return data?.map((item: any) => {
        const selectedDivision = isObject(item?.headDivisionName)
          ? item?.headDivisionName
          : headDivisionOptions?.find((division) => {
              return (
                division?.value?.toLowerCase()?.trim() ===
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
    } else {
      return data;
    }
  };

  useEffect(() => {
    parseData(convertedData, startRecord, endRecord).then((res) =>
      setEditableData(res)
    );
  }, [convertedData, headDivisionOptions?.length]);

  useEffect(() => {
    setConvertedData(fileData);
    setTotalRecords(fileData?.length);
  }, [fileData]);

  useEffect(() => {
    setTotalRecords(convertedData?.length);
  }, [convertedData]);

  React.useEffect(() => {
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  React.useEffect(() => {
    setShowSearchCard(true);
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const handleEdit = (data: DivisionUpload) => {
    const ModifiedData = convertedData?.map((i: any) => {
      const obj = editedRecords?.find((obj) => obj.id === i.id);
      return obj ? obj : i;
    });

    const newData = ModifiedData?.map((i: any, index: number) => {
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

    parseData(newData, startRecord, endRecord).then((res) =>
      setEditableData(res)
    );
  };

  const handleDelete = (id: number) => {
    const newData = convertedData?.filter(
      (i: DivisionUpload, index: number) => i?.id !== id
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
                setCurrentEditId(item?.id);
                setCurrentEdit(
                  screen === 'Divisions'
                    ? {
                        id: item?.id,
                        name: item?.divisionName,
                        code: item?.divisionCode,
                        headDivision: item?.headDivisionName,
                      }
                    : {
                        id: item?.id,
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

  const postDivisions = () => {
    parseData(convertedData)?.then((res) => {
      const divisions = res?.map((i: any) => {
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
    });
  };

  useEffect(() => {
    if (bulkResponse?.isSuccess) {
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
  }, [bulkResponse]);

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
          right={['search', 'pagination']}
          heading={{
            text: `Imported ${fileData?.length} ${
              screen === 'Divisions' ? 'Division' : 'Head Division'
            }${fileData?.length > 1 ? 's' : ''}`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            placeholderText:
              screen === 'Divisions'
                ? 'Search by Division Name, Division Code'
                : 'Search by Head Division Name, Head Division Code',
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
          header={`No ${screen} available.`}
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
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={
                bulkResponse?.isLoading
                  ? 'Please Wait...'
                  : `${convertedData?.length > 0 ? 'Upload' : ''} ${
                      convertedData?.length
                    } ${screen === 'Divisions' ? 'Division' : 'Head Division'}${
                      convertedData?.length > 1 || convertedData?.length === 0
                        ? 's'
                        : ''
                    }`
              }
              onPress={() => postDivisions()}
              disabled={convertedData?.length === 0}
              outerStyle={{ width: 180 }}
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
