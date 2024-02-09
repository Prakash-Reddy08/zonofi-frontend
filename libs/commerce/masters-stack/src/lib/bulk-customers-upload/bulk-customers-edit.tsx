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
  Environment,
  ListInputItemOptions,
  Modal,
  SelectDropDown,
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
import MessageModal from './messageModal';
import { isArray, isObject, isString } from 'lodash';
import CustomerSearchCard from '../customer-search-card/customer-search-card';

interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface Row {
  original: CustomerData;
}

interface CustomerListProps {
  customersList?: CustomerData[];
  buildData: (data?: SortBy) => Promise<void>;
  pageNo: number;
  columns?: any;
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setColumnConfig: (key: ColumnKey, value: boolean) => void;
  showPlaceOrderColumn?: boolean;
  isCfaOrdersToManualOrderFlow?: boolean;
  isLedgerFlow?: boolean;
  setIsCustomerDetailsDrawerOpen?: (value: boolean) => void;
  setSelectedId?: (value: string) => void;
  isCfaReturnsToManualOrUploadReturnFlow?: boolean;
  setOpenSelectionModal?: (value: boolean) => void;
  setCreateReturnType?: (value: string) => void;
}

export interface CustomerData {
  companyName?: string;
  distributorCode?: string;
  profilePic: string;
  status: string;
  emailId: string;
  phone: string;
  gstin: string;
}

export interface bulkCustomerEditProps {
  convertedData: any;
}

export const BulkCustomerEdit = ({ convertedData }: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [sendBulkCustomers, customersResponse] = useSendBulkCustomersMutation();

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkCustomerUpload')
  );
  const selectedConfig = columnConfig;
  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');
  const [isDisabled, setIsDisabled] = useState();
  const [selected, setIsSelected] = useState<boolean>();
  const [isEdit, setIsEdit] = useState<string>('');
  const searchText = useAppSelector(getSearchKey);

  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const [editableData, setEditableData] = useState<any>([]);

  const [currentEdit, setCurrentEdit] = useState<any>();

  const [fieldEdit, setFieldEdit] = useState<any>();

  const [newValue, setNewValue] = useState<any>();

  const [cfaDropDownShown, setCFADropDownShown] = useState(false);

  const [selectedOptions, setSelectedOptions] = useState([]);

  const [proceedModal, setProceedModal] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);

  const [successCount, setSuccessCount] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

  const [selectedCfas, setSelectedCfas] = useState({ cfas: [] });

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
  const companyName = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceDetails?.businessDetails?.legalName
    : workspaceDetails?.spaceName;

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

  useEffect(() => {
    setProceedModal(false);
    if (customersResponse?.isSuccess) {
      setSuccessModal(true);
    }
  }, [customersResponse]);

  const getOptions = (item: any) => {
    return item?.cfa?.length > 0
      ? item?.cfa
          .filter((i: any) => i?.cfaCode)
          .map((i: any) => {
            return {
              mainText: i?.cfaCode,
              cfaCode: i?.cfaCode,
              id: i?.cfaCode,
            };
          })
      : [];
  };

  const checkSwitch = (item: any) => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Switch
          value={Boolean(item?.isActive)}
          onValueChange={(value) => {
            setFieldEdit('');
            setEditableData(
              editableData?.map((i: any) => {
                if (i?.gstin === item?.gstin) {
                  return {
                    ...i,
                    isActive: value,
                  };
                } else {
                  return i;
                }
              })
            );
          }}
          style={[
            styles.switch,
            {
              backgroundColor:
                item?.isActive?.toString() === 'true'
                  ? theme.selectedTab.color
                  : '#808285',
            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: theme.selectedTab.color }}
          thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
        />
        <Text
          style={{
            fontSize: 16,
            marginLeft: 10,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Lock
        </Text>
      </View>
    );
  };

  const dateField = (item: any, index: any, field: string, value: any) => {
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={''}
          value={currentEdit ? dayjs(currentEdit[field]) : null}
          // maxDate={dayjs(new Date())}
          // onError={(newError) => setError(newError)}
          // slotProps={{
          //   textField: {
          //     helperText: errorMessage,
          //   },
          // }}
          slots={{
            popper: (props) => (
              <Popper {...props} sx={{ ...props.sx, zIndex: 14000 }} />
            ),
          }}
          onChange={(newValue) => {
            const value = dayjs(newValue).format('YYYY-MM-DD');
            setFieldEdit(`${index}${field}${item?.gstin}`);
            setCurrentEdit({
              ...currentEdit,
              [field]: value,
            });
          }}
          format="YYYY-MM-DD"
          sx={{
            width: '100%',
            '& .MuiInputLabel-root.Mui-focused': {
              color: colors.indigo.opacity50,
            }, //styles the label
            '& .MuiOutlinedInput-root': {
              '&:hover > fieldset': {
                borderColor: colors.indigo.opacity50,
              },
              borderRadius: '8px',
              borderWidth: '1px',
              fontSize: 14,
              height: '30px',
              width: '150px',
            },
          }}
        />
      </LocalizationProvider>
    );
  };

  const editIcon = (item: any) => {
    return (
      <View>
        {isEdit === `${item?.gstin}` ? (
          <TouchableOpacity
            onPress={() => {
              setEditableData(
                editableData?.map((i: any) => {
                  if (i?.gstin === currentEdit?.gstin) {
                    return {
                      ...currentEdit,
                    };
                  } else {
                    return i;
                  }
                })
              );
              setIsEdit('');
            }}
          >
            <Text style={[textStyle]}>Confirm</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            disabled={isEdit === `${item?.gstin}`}
            onPress={() => {
              setCurrentEdit(item);
              setIsEdit(`${item?.gstin}`);
            }}
          >
            <Icon
              type={'octicon'}
              name={'pencil'}
              size={16}
              color={theme.filter.text}
            />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const TextField = (item: any, index: any, field: string, value: any) => {
    const isPhone = ['telephone', 'phone', 'phone2']?.includes(field);

    return (
      // <FloatingTextInput
      //   containerStyle={[
      //     styles.inputContainerStyle,
      //     {
      //       borderColor: isEdit ? theme.input.border : 'transparent',
      //       fontFamily: theme.fontConfig.regular.fontFamily,
      //     },
      //   ]}
      //   placeholderTextstyle={[]}
      //   textInputStyles={[styles.textInputStyle, { color: theme.text.primary }]}
      //   title={field}
      //   value={currentEdit.customerDetails[field]}

      //   onChangeText={(v) => {
      // const newArr = editableData?.map((i: any) => {
      //   const newObj = { ...i };
      //   if (item?.gstin === i?.gstin) {
      //     return {
      //       ...newObj,
      //       customerDetails: { ...i?.customerDetails, field: v },
      //     };
      //   } else {
      //     return i;
      //   }
      // });
      // setFieldEdit(true);
      // setNewValue(v);
      //     setCurrentEdit({
      //       ...currentEdit,
      //       customerDetails: { ...currentEdit?.customerDetails, [field]: v },
      //     });
      //   }}
      // />
      <View style={{ marginVertical: 10 }}>
        <TextInput
          value={currentEdit ? currentEdit[field] : ''}
          maxLength={isPhone ? 10 : Infinity}
          onChangeText={(newText) => {
            let value = newText;
            if (isPhone) {
              value = value.replace(/[^0-9]/g, '');
            }
            setFieldEdit(`${index}${field}${item?.gstin}`);
            setCurrentEdit({
              ...currentEdit,
              [field]: value,
            });
          }}
          onFocus={() => {
            setFieldEdit(`${index}${field}${item?.gstin}`);
          }}
          autoFocus={fieldEdit === `${index}${field}${item?.gstin}`}
          keyboardType="numeric"
          style={[styles.textInput, textStyle]}
          onBlur={() => {
            // updateHandler();
          }}
        />
      </View>
    );
  };

  const dropdownField = (item: any, index: any, field: string, value: any) => {
    const cfaOptions = [
      { id: 'Hyd_001', mainText: 'Hyd_001' },
      { id: 'SKINCP1', mainText: 'SKINCP1' },
    ];
    return (
      <SelectDropDown
        // enableSearch
        title={'Select CFA'}
        populateSelected={currentEdit[field]}
        containerStyle={{
          flex: 1,
          paddingRight: 6,
          paddingVertical: 6,
          width: 200,
        }}
        textStyle={{
          borderRadius: 6,
          fontSize: 14,
        }}
        styledArrow={true}
        crossColor={'#000000'}
        // optionList={item?.cfa?.length > 0 ? getOptions(item) : cfaOptions}
        optionList={cfaOptions}
        arrowSize={12}
        multiSelect={true}
        inputHeight={30}
        onSelect={(value: any) => {
          if (currentEdit?.cfa?.map((i: any) => i?.cfaCode)?.includes(value)) {
            setCurrentEdit({
              ...currentEdit,
              cfa: currentEdit?.cfa?.filter((i: any) => i?.cfaCode !== value),
            });
          } else {
            setCurrentEdit({
              ...currentEdit,
              cfa: [
                ...currentEdit.cfa,
                { cfaCode: value, id: value, mainText: value },
              ],
            });
          }

          // setFieldEdit(`${field}${item?.gstin}`);
          // setCurrentEdit(
          //   type === 'nonest'
          //     ? {
          //         ...currentEdit,
          //         [field]: item?.cfa?.map((i: any) => {
          //           if (i?.cfaCode === value) {
          //             return {
          //               ...i,
          //               selected: true,
          //             };
          //           }
          //         }),
          //       }
          //     : type === 'innested'
          //     ? {
          //         ...currentEdit,
          //         customerDetails: {
          //           ...currentEdit?.customerDetails,
          //           [nestingField]: {
          //             ...currentEdit?.customerDetails[nestingField],
          //             [field]: value,
          //           },
          //         },
          //       }
          //     : {
          //         ...currentEdit,
          //         customerDetails: {
          //           ...currentEdit?.customerDetails,
          //           [field]: value,
          //         },
          //       }
          // );
        }}
      />
      // <SelectDropDown
      //   data={getOptions(item)}
      //   title=""
      //   containerStyles={[
      //     styles.selectContainerStyle,
      //     {
      //       width: '98%',
      //       marginTop: 20,
      //       marginRight: 18,
      //       paddingLeft: 13,
      //       borderColor: isEdit ? theme.input.border : 'transparent',
      //     },
      //   ]}
      //   multiSelectStyle={{ width: '94%' }}
      //   labelStyles={{
      //     marginLeft: -3,
      //     color: isEdit ? theme.input.placeHolder : '#808285',
      //   }}
      //   dropDownContainerStyles={[styles.dropDownContainerStyles]}
      //   showDropdown={roleDropDownShown}
      //   setShowDropdown={setRoleDropDownShown}
      //   optionList={getOptions(item)}
      //   multiSelect={true}
      //   iconStyles={{ marginLeft: -10 }}
      //   multiOption
      //   changeSelectedOptions={(v) => {
      //     // setTeamDetails({ ...teamDetails, roles: v });
      //   }}
      //   onOpen={() => {}}
      // />
      // <SelectDropDown
      //   backgroundColor={'#F1EFE6'}
      //   title={''}
      //   optionList={getOptions(item)}
      //   inlineView={true}
      //   onSelect={(id: any) => {
      //     setFieldEdit(`${field}${item?.gstin}`);

      //     const cfas = currentEdit?.cfa?.map((i: any) => i?.cfaCode || i?.id);
      //     let newCfas = [];
      //     if (cfas?.includes(id)) {
      //       newCfas = getOptions(currentEdit)?.filter((i: any) => i?.id !== id);
      //     } else if (!cfas?.includes(id)) {
      //       newCfas = getOptions(currentEdit);
      //       newCfas.push({ id: id, mainText: id });
      //     }

      //     setCurrentEdit(
      //       type === 'nonest'
      //         ? {
      //             ...currentEdit,
      //             [field]: newCfas,
      //           }
      //         : type === 'innested'
      //         ? {
      //             ...currentEdit,
      //             customerDetails: {
      //               ...currentEdit?.customerDetails,
      //               [nestingField]: {
      //                 ...currentEdit?.customerDetails[nestingField],
      //                 [field]: value,
      //               },
      //             },
      //           }
      //         : {
      //             ...currentEdit,
      //             customerDetails: {
      //               ...currentEdit?.customerDetails,
      //               [field]: value,
      //             },
      //           }
      //     );
      //   }}
      //   multiSelect={true}
      //   inputHeight={38}
      //   initialValue={
      //     currentEdit?.cfa
      //       ? currentEdit?.cfa?.map((i: any) => ({
      //           id: i?.cfaCode,
      //           mainText: i?.cfaCode,
      //         }))
      //       : null
      //   }
      //   crossColor={'grey'}
      // />
    );
  };

  const updateCount: any = () => {
    let errCount = 0;
    let successCount = 0;
    editableData?.map((i: any) => {
      const empty: any = [];
      const allValues = Object?.values(i);
      allValues?.map((i: any) => {
        if (isObject(i)) {
          const vals = Object?.values(i)?.filter((i) => i?.replaceAll === '');
          if (vals?.length > 0) {
            empty.push(true);
          }
        } else if (Array.isArray(i) && i?.length === 0) {
          empty.push(true);
        } else {
          if (i?.toString()?.replaceAll(' ', '') === '') {
            empty.push(true);
          }
        }
      });
      if (empty.includes(true)) {
        errCount = errCount + 1;
      } else if (empty.every((i: any) => false)) {
        successCount = successCount + 1;
      }
    });
    setErrorCount(errCount);
    setSuccessCount(successCount);
  };

  const getDetailsStatus = (i: any) => {
    const empty: any = [];
    const allValues = Object?.values(i);
    allValues?.map((i: any) => {
      if (isObject(i)) {
        const vals = Object?.values(i)?.filter((i) => i?.replaceAll === '');
        if (vals?.length > 0) {
          empty.push(true);
        }
      } else if (Array.isArray(i) && i?.length === 0) {
        empty.push(true);
      } else {
        if (i?.toString()?.replaceAll(' ', '') === '') {
          empty.push(true);
        }
      }
    });
    return empty?.includes(true);
  };

  useEffect(() => {
    updateCount();
  }, [editableData]);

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

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item: any, index: any) => {
      return {
        customerName: {
          companyName: item?.companyName,
          profilePic: item?.profilePic,
          status: getDetailsStatus(item) ? 'missing' : '',
          textOverflowLimit: 40,
          isHyperLink: false,
          swapIcon: true,
        },
        customerCode:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'distributorCode', item?.distributorCode)
          ) : (
            <Text style={[textStyle]}>{item?.distributorCode}</Text>
          ),
        customerPhone:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'telephone', item?.telephone)
          ) : item?.telephone?.length > 10 ? (
            <Text style={[textStyle]}>{`+91-${item?.telephone?.slice(
              3
            )}`}</Text>
          ) : item?.telephone ? (
            <Text style={[textStyle]}>{`+91-${item?.telephone}`}</Text>
          ) : (
            <Text style={[textStyle]}>-</Text>
          ),
        emailId:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'email', item?.email)
          ) : (
            <Text style={[textStyle]}>{item?.email}</Text>
          ),
        gstNumber:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'gstin', item?.gstin)
          ) : (
            <Text style={[textStyle]}>{item?.gstin}</Text>
          ),
        cstNumber:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'CSTNumber', item?.CSTNumber)
          ) : (
            <Text style={[textStyle]}>{item?.CSTNumber}</Text>
          ),
        dlNumber:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'dlNumber', item?.dlNumber)
          ) : (
            <Text style={[textStyle]}>{item?.dlNumber}</Text>
          ),
        dlExpiry:
          isEdit === `${item?.gstin}` ? (
            dateField(item, index, 'dlExpiry', item?.dlExpiry)
          ) : (
            <Text style={[textStyle]}>{item?.dlExpiry}</Text>
          ),
        distributorChannel:
          isEdit === `${item?.gstin}` ? (
            TextField(
              item,
              index,
              'distributorChannel',
              item?.distributorChannel
            )
          ) : (
            <Text style={[textStyle]}>{item?.distributorChannel}</Text>
          ),
        cfa:
          isEdit === `${item?.gstin}` ? (
            dropdownField(item, index, 'cfa', item?.cfa)
          ) : (
            <Text style={[textStyle]}>
              {item?.cfa?.map((i: any) => i?.cfaCode)?.join(',')}
            </Text>
          ),
        shippingAddress1:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'shippingAddress1', item?.shippingAddress1)
          ) : (
            <Text style={[textStyle]}>{item?.shippingAddress1}</Text>
          ),
        shippingAddress2:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'shippingAddress2', item?.shippingAddress2)
          ) : (
            <Text style={[textStyle]}>{item?.shippingAddress2}</Text>
          ),
        companyName:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'companyName', item?.companyName)
          ) : (
            <Text style={[textStyle]}>{item?.companyName}</Text>
          ),
        physicalAddress1:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'address1', item?.address1)
          ) : (
            <Text style={[textStyle]}>{item?.address1}</Text>
          ),
        physicalAddress2:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'address2', item?.address2)
          ) : (
            <Text style={[textStyle]}>{item?.address2}</Text>
          ),
        postalCode:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'postalCode', item?.postalCode)
          ) : (
            <Text style={[textStyle]}>{item?.postalCode}</Text>
          ),
        stateCode:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'stateCode', item?.stateCode)
          ) : (
            <Text style={[textStyle]}>{item?.stateCode}</Text>
          ),
        countryCode:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'countryCode', item?.countryCode)
          ) : (
            <Text style={[textStyle]}>{item?.countryCode}</Text>
          ),
        cityName:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'cityName', item?.cityName)
          ) : (
            <Text style={[textStyle]}>{item?.cityName}</Text>
          ),
        companyCode:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'companyCode', item?.companyCode)
          ) : (
            <Text style={[textStyle]}>{item?.companyCode}</Text>
          ),
        mobileNumber:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'phone', item?.phone)
          ) : item?.phone?.length > 10 ? (
            <Text style={[textStyle]}>{`+91-${item?.phone?.slice(3)}`}</Text>
          ) : <Text style={[textStyle]}>{item?.phone}</Text> ? (
            <Text style={[textStyle]}>{`+91-${item?.phone}`}</Text>
          ) : (
            <Text style={[textStyle]}>'-'</Text>
          ),
        alternativeMobile:
          isEdit === `${item?.gstin}` ? (
            TextField(item, index, 'phone2', item?.phone2)
          ) : item?.phone2?.length > 10 ? (
            <Text style={[textStyle]}>{`+91-${item?.phone2?.slice(3)}`}</Text>
          ) : item?.phone2 ? (
            <Text style={[textStyle]}>{`+91-${item?.phone2}`}</Text>
          ) : (
            <Text style={[textStyle]}>-</Text>
          ),
        actionLocking: checkSwitch(item),
        actionEdit: editIcon(item),
      };
    });
  };

  const sendCustomers = () => {
    const cfas = [
      {
        divisionCodes: [
          { code: 'MED_2313', isActive: true },
          { code: 'SKINCP1', isActive: true },
        ],
        cfaCode: 'Hyd_001',
        salesOrg: '101001',
      },
      {
        divisionCodes: [
          { code: 'MED_2313', isActive: true },
          { code: 'SKINCP1', isActive: true },
        ],
        cfaCode: 'Maharastra01',
      },
    ];

    const customers = editableData
      ?.filter((item: any) => !getDetailsStatus(item))
      ?.map((i: any) => {
        const allCfas = i?.cfa?.map((item: any) => item?.cfaCode);
        return {
          phone: i?.phone,
          phone2: i?.phone2,
          companyCode: i?.companyCode,
          isActive: i?.isActive,
          customerDetails: {
            telephone: i?.telephone,
            email: i?.email,
            CSTNumber: i?.CSTNumber,
            gstin: i?.gstin,
            dlNumber: i?.dlNumber,
            dlExpiry: i?.dlExpiry,
            distributorChannel: i?.distributorChannel,
            shippingAddress: {
              shippingAddress1: i?.shippingAddress1,
              shippingAddress2: i?.shippingAddress2,
            },
            distributorCode: i?.distributorCode,
            name: i?.name,
            companyName: i?.companyName,
            physicalAddress: {
              address1: i?.address1,
              address2: i?.address2,
            },
            postalCode: i?.postalCode,
            stateCode: i?.stateCode,
            countryCode: i?.countryCode,
            cityName: i?.cityName,
          },
          cfa: cfas?.filter((ele: any) => {
            if (allCfas?.includes(ele?.cfaCode)) {
              return ele;
            }
          }),
        };
      });

    const payload = {
      entity: 'CUSTOMER_MASTER',
      records: customers?.length > 0 ? customers : [],
      companyCode: companyName,
      workspaceId: workspaceDetails?.businessDetails?.id,
    };

    sendBulkCustomers(payload);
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
          right={['search', 'filter', 'break', 'pagination']}
          heading={{
            text: `Imported ${editableData?.length} ${
              editableData?.length > 1 ? 'Customers' : 'Customer'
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
          extraJSXElements={[
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '7px',
                    backgroundColor: 'green',
                    borderRadius: '50%',
                    marginRight: 2,
                  }}
                ></div>
                <Text style={[textStyle]}>{`${successCount} Success`}</Text>
              </View>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginLeft: 5,
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '7px',
                    backgroundColor: '#C93532',
                    borderRadius: '50%',
                    marginRight: 2,
                  }}
                ></div>
                <Text style={[textStyle]}>{`${errorCount} Error`}</Text>
              </View>
            </View>,
          ]}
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
          disabled={successCount === 0}
          text={`${
            successCount > 0
              ? `Add ${successCount} ${
                  successCount > 1 ? 'Customers' : 'Customer'
                }`
              : `No Customers`
          }`}
          onPress={() => setProceedModal(!proceedModal)}
          outerStyle={{ width: 150 }}
          gradientColors={
            successCount === 0
              ? [
                  theme.disabledButton.background,
                  theme.disabledButton.background,
                ]
              : Object.values(theme.gradientButton)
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
      <MessageModal
        open={proceedModal}
        gradient
        warningText={`Proceed with ${editableData?.length} ${
          editableData?.length > 1 ? 'customers' : 'customer'
        }`}
        warningMessage={
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >{`We have ${editableData?.length} customer details, ${
            errorCount > 0
              ? `but there are ${errorCount} customer details with errors.`
              : ''
          }  Shall we proceed with these ${successCount} ${
            successCount > 1 ? 'records' : 'record'
          } upload.`}</Text>
        }
        buttonText={'Edit'}
        onClose={() => sendCustomers()}
        deleteHandler={() => setProceedModal(false)}
      />
      <MessageModal
        singleButton={true}
        open={successModal}
        gradient
        warningText={`${successCount} Customers Added`}
        warningMessage={
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >{`We’ve added ${successCount} customers successfully, ${
            errorCount > 0
              ? `but there are ${errorCount} customer details with errors that have been excluded. Kindly correct the data and upload it again.`
              : ''
          }`}</Text>
        }
        buttonText={'Done'}
        onClose={() => setSuccessModal(false)}
        deleteHandler={() => {
          goBack();
          setSuccessModal(false);
        }}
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
