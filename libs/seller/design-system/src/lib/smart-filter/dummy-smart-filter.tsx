import React, { useEffect, useRef, useState, useContext } from 'react';
import Icon from 'react-native-easy-icon';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Popup from 'reactjs-popup';
import _, { isEmpty, isUndefined } from 'lodash';
import {
  getWorkspaceId,
  useAppSelector,
  dispatch,
  addBooleanInputItem,
  addStringInputItems,
  getFilters,
  updateBooleanInputItem,
  // updateSearchListInputItem,
  updateListInputItem,
  updateStringInputItems,
  updateAppliedFilters,
  addOperationInputItem,
  updateOperationInputItem,
  addListInputItems,
  getPrincipalWorkspaceDetails,
  clearAppliedFilter,
  getAppliedFilters,
  useLazyGetAllStatesQuery,
  useLazyCollectionListQuery,
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  Operator,
  ArithmeticOperatorInputOptions,
  SiftScreenEnum,
  getSiftByScreen,
  updateAppliedFiltersByScreen,
  updateIndividualSiftByKeyAndScreen,
  clearAppliedFiltersByScreen,
  TreeInputItemOptions,
  store,
  TreeInputItem,
  Folder,
  ListInputItemOptionsWithSearch,
} from '@zonofi/seller-rtk-store';
import { Picker } from '@react-native-picker/picker';
import {
  CustomSvg,
  Environment,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { SmartFilterAccordion } from '../smart-filter-accordian/smart-filter-accordian';
import { Button } from '../button/button';
import { SmartFilterSearchBar } from '../smart-filter-search-bar/smart-filter-search-bar';
import { SmartFilterCheckListItem } from '../smart-filter-check-list-item/smart-filter-check-list-item';
import { Z_SVGS } from '../assets';
import { getConfigValue, textInputValidate } from '@zonofi/common';
import { useNavigate } from 'react-router-dom';
import './dummy-smart-filter.scss';
import { Box, Divider, Input, InputAdornment, Tabs } from '@mui/material';
import { useDummySmartFilter } from './use-dummy-smart-filter';
import { DummySmartFilterAccordian } from '../smart-filter-accordian/dummy-smart-filter-accordian';
import { DummySmartFilterCheckListItem } from '../smart-filter-check-list-item/dummy-smart-filter-check-list';
import { DummyRecursiveTreeList } from './DummyRecursiveTreeList';
import { ListItemWithSearchFilter } from './list-item-with-search-filter';

interface SmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  listInputItemOptionsWithSearch?: ListInputItemOptionsWithSearch[];
  stringInputItemOptions?: StringInputItemOptions[];
  treeInputItemOptions?: TreeInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  salesPage?: boolean;
  icon?: JSX.Element | undefined;
  highlight?: boolean;
  setHighlight?: (state: boolean) => void;
  baseColor?: string;
  iconSize?: number;
  SiftScreenType?: SiftScreenEnum;
  showInvoiceDateFilter?: boolean;
}

export const DummySmartFilter: React.FC<SmartFilterProps> = ({
  listInputItemOptions,
  listInputItemOptionsWithSearch,
  booleanInputItemOptions,
  stringInputItemOptions,
  treeInputItemOptions,
  arithmeticInputItemOptions,
  salesPage = false,
  icon,
  highlight,
  setHighlight,
  baseColor,
  iconSize = 24,
  SiftScreenType,
  showInvoiceDateFilter = false,
}) => {
  const navigate = useNavigate();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [statesList] = useLazyGetAllStatesQuery();
  const [collectionList] = useLazyCollectionListQuery();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [listKey, setListKey] = useState(1);
  const optionOnlyKeyList = ['Scheme Status', 'Scheme Type', 'By Alphabets'];
  const optionNumOfColumnKeyList = ['By Alphabets'];
  const scrollViewRef = useRef() as any;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [localSearchKey, setLocalSearchkey] = useState('');

  const [open, setOpen] = useState(false);
  const [hoverColor, setHoverColor] = useState(false);

  let filtersToRenderFromSift: any;
  if (SiftScreenType) {
    filtersToRenderFromSift = useAppSelector(getSiftByScreen(SiftScreenType));
  }

  const { tabs, selectedFilterTab, handleTabChange } = useDummySmartFilter({
    stringInputItemOptions,
    booleanInputItemOptions,
    arithmeticInputItemOptions,
    listInputItemOptions,
    treeInputItemOptions,
    listInputItemOptionsWithSearch,
    showInvoiceDateFilter,
  });

  const importSource = [
    {
      id: 'upload',
      value: 'Upload Order',
      selected: false,
      eitherOr: true,
    },
    {
      id: 'whatsapp',
      value: 'WhatsApp Order',
      selected: false,
      eitherOr: true,
    },
    ...(isPharmConnect
      ? [
          {
            id: 'e-mail',
            value: 'Email Order',
            selected: false,
            eitherOr: true,
          },
          {
            id: 'dt-erp',
            value: 'DT-ERP Order',
            selected: false,
            eitherOr: true,
          },
        ]
      : []),
  ];

  useEffect(() => {
    listInputItemOptions &&
      listInputItemOptions?.forEach((x) => {
        switch (x) {
          case ListInputItemOptions.ledgerTransactionType:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.ledgerTransactionType,
                inputItems: [
                  { id: 'INV', value: 'Purchase Invoice', selected: false },
                  {
                    id: 'PYMNT',
                    value: 'Payment Transaction',
                    selected: false,
                  },
                  {
                    id: 'CN',
                    value: 'Credit Note',
                    selected: false,
                  },
                  {
                    id: 'DN',
                    value: 'Debit Note',
                    selected: false,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.outstandingTransactionType:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.outstandingTransactionType,
                inputItems: [
                  { id: 'INV', value: 'Purchase Invoice', selected: false },
                  {
                    id: 'CN',
                    value: 'Credit Note',
                    selected: false,
                  },
                  {
                    id: 'DN',
                    value: 'Debit Note',
                    selected: false,
                  },
                ],
              })
            );
            break;

          case ListInputItemOptions.multiMapping:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.multiMapping,
                inputItems: [
                  {
                    id: 'true',
                    value: 'True',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'false',
                    value: 'False',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.modifiedQty:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.modifiedQty,
                inputItems: [
                  {
                    id: 'true',
                    value: 'True',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'false',
                    value: 'False',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.importSource:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.importSource,
                inputItems: [
                  {
                    id: 'manual',
                    value: 'Manual Order',
                    selected: false,
                    eitherOr: true,
                  },
                  ...importSource,
                ],
              })
            );
            break;
          case ListInputItemOptions.poImportSource:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.poImportSource,
                inputItems: importSource,
              })
            );
            break;
          case ListInputItemOptions.status:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.status,
                inputItems: [
                  { id: 'P', value: 'Success', selected: false },
                  { id: 'F', value: 'Failed', selected: false },
                  { id: 'N', value: 'Cancelled', selected: false },
                ],
              })
            );
            break;
          case ListInputItemOptions.invoiceStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.invoiceStatus,
                inputItems: [
                  { id: 'PD', value: 'Paid', selected: false, eitherOr: true },
                  {
                    id: 'P',
                    value: 'Pending',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'PP',
                    value: 'Partially paid',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'C',
                    value: 'Cancelled',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'OD',
                    value: 'Over due',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'UD',
                    value: 'Un Paid',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.activeStatus:
            salesPage &&
              dispatch(
                addListInputItems({
                  key: ListInputItemOptions.activeStatus,
                  inputItems: [
                    {
                      id: 'ACTIVE',
                      value: 'Enabled',
                      selected: false,
                      eitherOr: true,
                    },
                    {
                      id: 'INACTIVE',
                      value: 'Disabled',
                      selected: false,
                      eitherOr: true,
                    },
                  ],
                })
              );
            break;
          case ListInputItemOptions.cfaStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.cfaStatus,
                inputItems: [
                  {
                    id: 'Unlocked',
                    value: 'Unlocked',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Locked',
                    value: 'Locked',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.states:
            statesList();
            break;
          case ListInputItemOptions.collections:
            selectedPrincipal &&
              collectionList({
                sellerWorkspaceId: selectedPrincipal?.sellerId,
              });
            break;
          case ListInputItemOptions.customerStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.customerStatus,
                inputItems: [
                  {
                    id: 'Unlocked',
                    value: 'Unlocked',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Locked',
                    value: 'Locked',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.onboardingStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.onboardingStatus,
                inputItems: [
                  {
                    id: 'M',
                    value: 'New Entry',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.schemeActiveStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.schemeActiveStatus,
                inputItems: [
                  {
                    id: 'ACTIVE',
                    value: 'Active',
                    selected: false,
                    eitherOr: false,
                  },
                  {
                    id: 'EXPIRED',
                    value: 'Expired',
                    selected: false,
                    eitherOr: false,
                  },
                  {
                    id: 'UPCOMING',
                    value: 'Upcoming',
                    selected: false,
                    eitherOr: false,
                  },
                  {
                    id: 'DISABLED',
                    value: 'Disabled',
                    selected: false,
                    eitherOr: false,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.schemeType:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.schemeType,
                inputItems: [
                  {
                    id: 'buy_x_get_y_free',
                    value: 'Free Product',
                    selected: false,
                    eitherOr: false,
                  },
                  {
                    id: 'product_discount',
                    value: 'Offer',
                    selected: false,
                    eitherOr: false,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.mappingStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.mappingStatus,
                inputItems: [
                  {
                    id: 'AUTO',
                    value: 'auto',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'MANUAL',
                    value: 'manual',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.adminImportSource:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.adminImportSource,
                inputItems: [
                  {
                    id: 'manual',
                    value: 'Manual',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'upload',
                    value: 'Upload',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'whatsapp',
                    value: 'Whatsapp',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.adminOrderStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.adminOrderStatus,
                inputItems: [
                  {
                    id: 'MAPPED',
                    value: 'Mapped',
                    selected: false,
                  },
                  {
                    id: 'UNMAPPED',
                    value: 'Unmapped',
                    selected: false,
                  },
                  {
                    id: 'ORDER_CREATED',
                    value: 'Order created',
                    selected: false,
                  },
                  {
                    id: 'ORDER_SUBMITTED',
                    value: 'Order submitted',
                    selected: false,
                  },
                  {
                    id: 'LOCKED',
                    value: 'Locked ',
                    selected: false,
                  },
                  {
                    id: 'PRODUCT_NOT_FOUND',
                    value: 'product not found',
                    selected: false,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.cfaInventory:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.cfaInventory,
                inputItems: [
                  {
                    id: 'Low',
                    value: 'Low',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Medium',
                    value: 'Medium',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'High',
                    value: 'High',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.stockLevel:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.stockLevel,
                inputItems: [
                  {
                    id: 'UnderStock',
                    value: 'Under Stock',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'OverStock',
                    value: 'Over Stock',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Available',
                    value: 'Available',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.teamMemberType:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.teamMemberType,
                inputItems: [
                  { id: 'cfa', value: 'CFA', selected: false },
                  { id: 'sales', value: 'Sales', selected: false },
                  { id: 'member', value: 'Member', selected: false },
                ],
              })
            );
            break;
          case ListInputItemOptions.poOrderStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.poOrderStatus,
                inputItems: [
                  { id: 'MAPPED', value: 'Mapped', selected: false },
                  { id: 'UNMAPPED', value: 'Un Mapped', selected: false },
                  {
                    id: 'PRODUCT_NOT_FOUND',
                    value: 'Product Not Found',
                    selected: false,
                  },
                  { id: 'LOCKED', value: 'Locked', selected: false },
                  {
                    id: 'MAPPING_FAILED',
                    value: 'Mapping Failed',
                    selected: false,
                  },
                  {
                    id: 'ORDER_SUBMITTED',
                    value: 'Order Submitted',
                    selected: false,
                  },
                  { id: 'ORDER_CREATED', value: 'In Cart', selected: false },
                ],
              })
            );
            break;
          case ListInputItemOptions.paymentStatus:
            // PAID = 'P',
            // FAILED = 'F',
            // CREATED = 'C',
            // CONFIRMED = 'CNF',
            // Cancelled = 'N',
            // Settled = 'SS',
            // Settlment_Initiated = 'SSI'

            dispatch(
              addListInputItems({
                key: ListInputItemOptions.paymentStatus,
                inputItems: [
                  { id: 'P', value: 'Paid', selected: false },
                  { id: 'F', value: 'Failed', selected: false },

                  {
                    id: 'C',
                    value: 'Created',
                    selected: false,
                  },
                  {
                    id: 'CNF',
                    value: 'Confirmed',
                    selected: false,
                  },
                  {
                    id: 'N',
                    value: 'Cancelled',
                    selected: false,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.view:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.view,
                inputItems: [
                  {
                    id: 'notAdded',
                    value: 'Not Added',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'alreadyAdded',
                    value: 'Already Added',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.accountStatus:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.accountStatus,
                inputItems: [
                  {
                    id: 'IMP',
                    value: 'Implementation',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'HLD',
                    value: 'Hold',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'LIV',
                    value: 'Live',
                    selected: false,
                    eitherOr: true,
                  },
                ],
              })
            );
            break;
          case ListInputItemOptions.alphabets:
            dispatch(
              addListInputItems({
                key: ListInputItemOptions.alphabets,
                inputItems: [
                  { id: 'a-c', value: 'A-C', selected: false, eitherOr: true },
                  { id: 'd-f', value: 'D-F', selected: false, eitherOr: true },
                  { id: 'g-i', value: 'G-I', selected: false, eitherOr: true },
                  { id: 'j-l', value: 'J-L', selected: false, eitherOr: true },
                  { id: 'm-p', value: 'M-P', selected: false, eitherOr: true },
                  { id: 'q-s', value: 'Q-S', selected: false, eitherOr: true },
                  { id: 't-v', value: 'T-V', selected: false, eitherOr: true },
                  { id: 'w-z', value: 'W-Z', selected: false, eitherOr: true },
                ],
              })
            );
            break;

          default:
            break;
        }
      });
    booleanInputItemOptions &&
      booleanInputItemOptions.forEach((x) => {
        dispatch(
          addBooleanInputItem({
            key: x,
            value: false,
          })
        );
      });
    stringInputItemOptions &&
      stringInputItemOptions?.forEach((x) => {
        dispatch(
          addStringInputItems({
            key: x,
            value: '',
          })
        );
      });
    arithmeticInputItemOptions &&
      arithmeticInputItemOptions?.forEach((x) => {
        dispatch(
          addOperationInputItem({
            key: x,
            operator: Operator.less_than,
            value: 0,
          })
        );
      });
  }, [salesPage, selectedPrincipal, workspaceId, listInputItemOptions]);

  const storeFilterInputs = useAppSelector(getFilters);

  const getBooleanInputItem = () => {
    return booleanInputItemOptions?.map((key) => {
      const inputitem = storeFilterInputs?.booleanInputItem?.[key];
      return (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={styles.paymentIncludeText}>{`${key}`}</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#007AB2' }}
            thumbColor={'#fff'}
            onValueChange={(value) => {
              dispatch(
                updateBooleanInputItem({
                  key: key,
                  value: value,
                })
              );
            }}
            value={inputitem}
          />
        </View>
      );
    });
  };

  const getListInputItem = () => {
    if (SiftScreenType && filtersToRenderFromSift) {
      console.log(
        SiftScreenType,
        filtersToRenderFromSift,
        Object?.keys(filtersToRenderFromSift),
        'check4'
      );
      return Object?.keys(filtersToRenderFromSift)?.map((key) => {
        const filterArr = filtersToRenderFromSift?.[key];

        let updateItem = filterArr;
        if (localSearchKey) {
          const searchKey = localSearchKey?.toLowerCase();
          updateItem = updateItem?.filter((item) =>
            item?.value?.toLowerCase().includes(searchKey)
          );
        }

        return {
          title: key,
          type: 'listinput',
          contents: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Input
                value={localSearchKey}
                onChange={(e) => {
                  setLocalSearchkey(e.target.value);
                }}
                placeholder={`Search ${key}`}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flex: 1,
                  margin: '4px 12px 0px 4px',
                  width: '230px',
                  border: '1px solid #D9D9D9',
                  borderRadius: 6,
                }}
                inputProps={{
                  style: {
                    fontSize: '14px',
                    color: '#000', // Actual input text color
                    height: '24px',
                    fontFamily: 'Segoe-UI-VF',
                  },
                }}
                sx={{
                  '& input::placeholder': {
                    color: '#595959',
                    fontSize: '14px',
                    height: '24px',
                    fontFamily: 'Segoe-UI-VF',
                  },
                }}
                disableUnderline={true}
                startAdornment={
                  <InputAdornment
                    position="end"
                    style={{
                      marginLeft: 10,
                      marginRight: 10,
                      cursor: 'pointer',
                    }}
                  >
                    <img src={SHARED_SVGS?.searchIcon} alt="searchIcon" />
                  </InputAdornment>
                }
                endAdornment={
                  <InputAdornment
                    onClick={() => {
                      setLocalSearchkey('');
                    }}
                    position="end"
                    style={{
                      marginLeft: 10,
                      marginRight: 15,
                      cursor: 'pointer',
                    }}
                  >
                    {localSearchKey?.length !== 0 ? (
                      <img
                        src={SHARED_SVGS.CloseIconSmall}
                        alt=""
                        width={16}
                        height={16}
                      />
                    ) : null}
                  </InputAdornment>
                }
              />

              {!isEmpty(updateItem) ? (
                updateItem.map((item, i) => {
                  console.log(item, i, 'return the item');
                  return (
                    <div>
                      <DummySmartFilterCheckListItem
                        key={listKey}
                        eitherOr={item?.eitherOr || false}
                        setSelectedValue={(id, value, isSelected) => {
                          const newValue = updateItem?.map((item: any) => {
                            return item?.eitherOr
                              ? {
                                  ...item,
                                  selected:
                                    item.id === id ? !item.selected : false,
                                }
                              : {
                                  ...item,
                                  selected:
                                    item.id === id ? isSelected : item.selected,
                                };
                          });
                          if (item.eitherOr) {
                            setListKey(Math.random());
                          }
                          dispatch(
                            updateIndividualSiftByKeyAndScreen({
                              value: newValue,
                              key: key,
                              screen: SiftScreenType,
                            })
                          );
                        }}
                        listItem={item}
                        containerStyle={{
                          flex: 1,
                        }}
                      />
                    </div>
                  );
                })
              ) : (
                <span
                  className="primary-font-regular"
                  style={{
                    textAlign: 'center',
                    marginTop: 10,
                    fontSize: 14,
                  }}
                >
                  No Data Found
                </span>
              )}
            </div>
          ),
        };
      });
    }
    return (
      listInputItemOptions
        ?.filter((key) => key === selectedFilterTab)
        .map((key) => {
          const inputitem = storeFilterInputs?.listInputItem?.[key] || [];
          let updateItem = inputitem;
          if (localSearchKey) {
            const searchKey = localSearchKey?.toLowerCase();
            updateItem = updateItem?.filter((item) =>
              item?.value?.toLowerCase().includes(searchKey)
            );
          }

          const searchInputItem = [];
          // storeFilterInputs?.searchInputItem?.listInputItem?.[key] ||[];
          const searchTerm = '';
          // storeFilterInputs?.searchInputItem?.searchTerm;

          return {
            title: key?.includes('_') ? key.split('_')[1] : key,
            type: 'listinput',
            contents: (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* {!optionOnlyKeyList.includes(key) && inputitem?.length > 5 && (
                  <SmartFilterSearchBar
                    placeholder={`Search ${key} Name`}
                    defaultValue={
                      searchInputItem && searchInputItem?.length > 0
                        ? searchTerm
                        : ''
                    }
                    containerStyles={{ width: '100%' }}
                    setSearchTerm={(value) => {
                      dispatch(
                        updateSearchListInputItem({
                          searchTerm: value,
                          value: inputitem?.filter((x: { value: string }) =>
                            x?.value
                              ?.toLowerCase()
                              ?.includes(value?.toLowerCase())
                          ),
                          key: key,
                        })
                      );
                    }}
                  />
                )} */}
                <Input
                  value={localSearchKey}
                  onChange={(e) => {
                    setLocalSearchkey(e.target.value);
                  }}
                  placeholder={`Search ${key}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flex: 1,
                    margin: '4px 12px 0px 4px',
                    width: '230px',
                    border: '1px solid #D9D9D9',
                    borderRadius: 6,
                  }}
                  inputProps={{
                    style: {
                      fontSize: '14px',
                      color: '#000', // Actual input text color
                      height: '24px',
                      fontFamily: 'Segoe-UI-VF',
                    },
                  }}
                  sx={{
                    '& input::placeholder': {
                      color: '#595959',
                      fontSize: '14px',
                      height: '24px',
                      fontFamily: 'Segoe-UI-VF',
                    },
                  }}
                  disableUnderline={true}
                  startAdornment={
                    <InputAdornment
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <img src={SHARED_SVGS?.searchIcon} alt="searchIcon" />
                    </InputAdornment>
                  }
                  endAdornment={
                    <InputAdornment
                      onClick={() => {
                        setLocalSearchkey('');
                      }}
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 15,
                        cursor: 'pointer',
                      }}
                    >
                      {localSearchKey?.length !== 0 ? (
                        <img
                          src={SHARED_SVGS.CloseIconSmall}
                          alt=""
                          width={16}
                          height={16}
                        />
                      ) : null}
                    </InputAdornment>
                  }
                />
                {inputitem?.length > 0 ? (
                  <FlatList
                    data={updateItem}
                    // horizontal={true}
                    extraData={updateItem}
                    numColumns={optionNumOfColumnKeyList?.includes(key) ? 4 : 1}
                    // style={styles.listStyle}
                    renderItem={({ item }) => (
                      <DummySmartFilterCheckListItem
                        key={listKey}
                        eitherOr={item?.eitherOr || false}
                        setSelectedValue={(id, value, isSelected) => {
                          const newValue = inputitem?.map((item: any) => {
                            return item?.eitherOr
                              ? {
                                  ...item,
                                  selected:
                                    item.id === id ? !item.selected : false,
                                }
                              : {
                                  ...item,
                                  selected:
                                    item.id === id ? isSelected : item.selected,
                                };
                          });
                          if (item.eitherOr) {
                            setListKey(Math.random());
                          }
                          dispatch(
                            updateListInputItem({
                              value: newValue,
                              key: key,
                            })
                          );
                        }}
                        listItem={item}
                        containerStyle={{
                          flex: 1,
                        }}
                      />
                    )}
                  />
                ) : (
                  <span
                    className="primary-font-regular"
                    style={{
                      textAlign: 'center',
                      marginTop: 10,
                      fontSize: 14,
                    }}
                  >
                    No Data Found
                  </span>
                )}
              </div>
            ),
          };
        }) || []
    );
  };

  const getStringInputItem = () => {
    return (
      stringInputItemOptions?.map((key) => {
        return {
          title: key,
          type: 'stringinput',
          contents: (
            <View
              style={[
                styles.inputBox,
                {
                  borderColor: theme.enableEdit ? '#D9D9D9' : '#D9D9D9',
                  width: '100%',
                  padding: 0,
                },
              ]}
            >
              <TextInput
                value={storeFilterInputs.stringInputItem?.[key] ?? ''}
                onChangeText={(text) => {
                  if (textInputValidate(text).success) {
                    dispatch(
                      updateStringInputItems({
                        key: key,
                        value: text,
                      })
                    );
                  }
                }}
                placeholder={`Enter ${key}`}
                style={[
                  styles.lightText,
                  {
                    color: theme.text.primary,
                    width: '100%',
                    margin: 0,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    height: 36,
                    fontSize: 14,
                  },
                ]}
              />
            </View>
          ),
        };
      }) || []
    );
  };

  const getArithmaticInputItem = () => {
    return (
      arithmeticInputItemOptions
        ?.filter((key) => key === selectedFilterTab)
        .map((key) => {
          const inputitem =
            storeFilterInputs?.arithmeticOperatorInputItem?.[key];
          return {
            title: key,
            type: 'arithmaticinput',
            contents: (
              <>
                <Picker
                  selectedValue={inputitem?.operator}
                  onValueChange={(itemValue: Operator) => {
                    dispatch(
                      updateOperationInputItem({
                        key: key,
                        value: inputitem?.value || 0,
                        operator: itemValue,
                      })
                    );
                  }}
                  mode="dropdown"
                  style={styles.dropDownStyle}
                >
                  <Picker.Item label="less than" value={'lt'} />
                  <Picker.Item label="equal to" value={'eq'} />
                  <Picker.Item label="greater than" value={'gt'} />
                </Picker>
                <View
                  style={[
                    styles.inputBox,
                    { backgroundColor: theme.filter.input },
                  ]}
                >
                  <Text style={styles.lightText}>{`₹ `}</Text>
                  <TextInput
                    value={inputitem?.value?.toString()}
                    onChangeText={(text) => {
                      if (textInputValidate(text).success) {
                        const value = parseFloat(text.replace(/[^0-9.]+/g, ''));
                        dispatch(
                          updateOperationInputItem({
                            key: key,
                            value: value,
                            operator: inputitem?.operator,
                          })
                        );
                      }
                    }}
                    style={styles.lightText}
                  />
                </View>
              </>
            ),
            icon: (
              <Icon
                type="material-community"
                name={'progress-clock'}
                size={20}
                style={{ paddingHorizontal: 5 }}
              />
            ),
          };
        }) || []
    );
  };
  useEffect(() => {
    setLocalSearchkey('');
  }, [selectedFilterTab]);
  const getTreeInputItem = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks

    return (
      treeInputItemOptions
        ?.filter((key) => key === selectedFilterTab)
        .map((key) => {
          return {
            title: key,
            type: 'treeInput',
            contents: (
              <div>
                <Input
                  value={localSearchKey}
                  onChange={(e) => {
                    setLocalSearchkey(e.target.value);
                  }}
                  placeholder={`Search ${key}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flex: 1,
                    margin: '4px 12px 0px 4px',
                    width: '230px',
                    border: '1px solid #D9D9D9',
                    borderRadius: 6,
                  }}
                  inputProps={{
                    style: {
                      fontSize: '14px',
                      color: '#000', // Actual input text color
                      height: '24px',
                      fontFamily: 'Segoe-UI-VF',
                    },
                  }}
                  sx={{
                    '& input::placeholder': {
                      color: '#595959',
                      fontSize: '14px',
                      height: '24px',
                      fontFamily: 'Segoe-UI-VF',
                    },
                  }}
                  disableUnderline={true}
                  startAdornment={
                    <InputAdornment
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <img src={SHARED_SVGS?.searchIcon} alt="searchIcon" />
                    </InputAdornment>
                  }
                  endAdornment={
                    <InputAdornment
                      onClick={() => {
                        setLocalSearchkey('');
                      }}
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 15,
                        cursor: 'pointer',
                      }}
                    >
                      {localSearchKey?.length !== 0 ? (
                        <CustomSvg
                          svg={SHARED_SVGS?.CloseCross}
                          height={13}
                          width={13}
                          colors={{
                            fill: '#808285',
                          }}
                        />
                      ) : null}
                    </InputAdornment>
                  }
                />
                <DummyRecursiveTreeList
                  key={key}
                  treeInputKey={key}
                  localSearchKey={localSearchKey}
                />
              </div>
            ),
            icon: (
              <Icon
                type="material-community"
                name={'progress-clock'}
                size={20}
                style={{ paddingHorizontal: 5 }}
              />
            ),
          };
        }) || []
    );
  };

  function getEnumKeyByValue<T extends Record<string, string>>(
    enumObj: T,
    value: string
  ): keyof T | undefined {
    return (
      (Object.entries(enumObj).find(
        ([_, val]) => val === value
      )?.[0] as keyof T) || undefined
    );
  }

  const getListInputItemWithSearch = () => {
    return (
      listInputItemOptionsWithSearch
        ?.filter((key) => key === selectedFilterTab)
        .map((key) => {
          return {
            title: key,
            type: 'listInputWithSearch',
            contents: (
              <ListItemWithSearchFilter
                type={key}
                siftScreenType={SiftScreenType}
                filterKeyName={getEnumKeyByValue(
                  ListInputItemOptionsWithSearch,
                  key
                )}
              />
            ),
          };
        }) || []
    );
  };

  const getInvoiceDateFilterItem = () => {
    // Only show Invoice Date filter if explicitly enabled via props
    if (!showInvoiceDateFilter) {
      return null;
    }

    // Lazily load the component to avoid circular dependencies
    let InvoiceDateFilterComponent: React.ComponentType<any> | null = null;
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const schemesStack = require('@zonofi/commerce-schemes-stack');
      InvoiceDateFilterComponent = schemesStack.InvoiceDateFilter;

      if (!InvoiceDateFilterComponent) {
        return null;
      }
    } catch (e) {
      // Component not available, skip
      return null;
    }

    return {
      title: 'Invoice Date',
      type: 'custom',
      contents: <InvoiceDateFilterComponent />,
    };
  };

  const accordionList = (): any[] => {
    const stringArray = getStringInputItem();
    const operationArray = getArithmaticInputItem();
    const treeArray = getTreeInputItem();
    const listInputItemWithSearch = getListInputItemWithSearch();
    const invoiceDateFilterItem = getInvoiceDateFilterItem();

    // Handle Invoice Date tab
    if (selectedFilterTab === 'Invoice Date') {
      return invoiceDateFilterItem ? [invoiceDateFilterItem] : [];
    }

    if (selectedFilterTab === 'Others') {
      return stringArray.length > 0 ? stringArray : [];
    } else if (
      listInputItemOptions?.includes(selectedFilterTab as ListInputItemOptions)
    ) {
      let listArray = [];
      if (
        SiftScreenType &&
        [
          SiftScreenEnum.INVOICE_REPORTS,
          SiftScreenEnum.PAYMENTS_REPORT,
          SiftScreenEnum.ORDER_DETAILS_REPORT,
          SiftScreenEnum.CAMPAIGN_CUSTOMER_REPORTS,
          SiftScreenEnum.SALES_LEADERBOARD_REPORT,
          SiftScreenEnum.SALES_CLOCKIN_REPORT,
          SiftScreenEnum.PRODUCT_PERFORMANCE_REPORTS,
          SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
          SiftScreenEnum.SUPPLY_TRACKER,
          SiftScreenEnum.CAMPAIGN_ATTEMPTS,
          SiftScreenEnum.PRICE_LIST_SCREEN,
          SiftScreenEnum.PAYMENTS_SCREEN,
          SiftScreenEnum.CAMPAIGN_LIST_SCREEN,
          SiftScreenEnum.TYPEBOT_USER_RESPONSES,
        ].includes(SiftScreenType)
      ) {
        listArray = getListInputItem()?.filter((item) => {
          console.log(
            ListInputItemOptions[
              item?.title as keyof typeof ListInputItemOptions
            ] === selectedFilterTab,
            selectedFilterTab,
            ListInputItemOptions[
              item?.title as keyof typeof ListInputItemOptions
            ],
            item,
            'item?.title === selectedFilterTab'
          );
          return (
            !_.isNull(item?.contents) &&
            selectedFilterTab ===
              ListInputItemOptions[
                item?.title as keyof typeof ListInputItemOptions
              ]
          );
        });
      } else {
        listArray = getListInputItem()?.filter(
          (item) => !_.isNull(item?.contents)
        );
      }
      return listArray.length > 0 ? listArray : [];
    } else if (
      arithmeticInputItemOptions?.includes(
        selectedFilterTab as ArithmeticOperatorInputOptions
      )
    ) {
      return [...operationArray].length > 0 ? [...operationArray] : [];
    } else if (
      treeInputItemOptions?.includes(selectedFilterTab as TreeInputItemOptions)
    ) {
      return [...treeArray].length > 0 ? [...treeArray] : [];
    } else if (
      listInputItemOptionsWithSearch?.includes(
        selectedFilterTab as ListInputItemOptionsWithSearch
      )
    ) {
      return listInputItemWithSearch.length > 0
        ? [...listInputItemWithSearch]
        : [];
    }
    return [...operationArray].length > 0 ? [...operationArray] : [];
  };

  const ref = useRef() as any;
  function isButtonDisabled(appliedFilters: any) {
    return !(
      appliedFilters?.listInputItem &&
      Object.keys(appliedFilters.listInputItem).length > 0
    );
  }

  // Handle clicks outside the modal
  React.useEffect(() => {
    if (!open) return () => {};

    const handleClickOutside = (event: any) => {
      const target = event.target as HTMLElement;

      // Don't close if clicking on date picker elements
      if (
        target.closest('.MuiPickersPopper-root') ||
        target.closest('.MuiPopper-root') ||
        target.closest('.MuiDateCalendar-root') ||
        target.closest('.MuiPickersDay-root') ||
        target.closest('.MuiPickersCalendarHeader-root') ||
        target.closest('.filter-popup') ||
        target.closest('[role="presentation"]')
      ) {
        return;
      }

      // Close the popup
      if (ref.current) {
        (ref.current as any).close();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div>
      <Popup
        ref={ref}
        trigger={
          <div
            onMouseEnter={() => setHoverColor && setHoverColor(true)}
            onMouseLeave={() => !open && setHoverColor && setHoverColor(false)}
            style={{
              ...styles.filterButton,
              ...(highlight || open || hoverColor
                ? {
                    backgroundColor: '#e8f4fb',
                    borderColor: '#e8f4fb',
                  }
                : baseColor
                  ? { backgroundColor: baseColor, borderColor: baseColor }
                  : theme.filterButton.unselected),
              paddingLeft: '5px',
              paddingRight: '5px',
              paddingTop: '5px',
              paddingBottom: '0px',
            }}
          >
            {icon || (
              <CustomSvg
                svg={Z_SVGS.FilterNewIcon} // Replace this with your SVG name
                height={24}
                width={24}
                colors={{
                  fill: highlight || open || hoverColor ? '#32A7E8' : '#262626',
                }}
              />
            )}
          </div>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick={false}
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setOpen && setOpen(true);
          setHighlight && setHighlight(true);
          setHoverColor && setHoverColor(true);
        }}
        onClose={() => {
          setTimeout(() => {
            setOpen && setOpen(false);
            setHighlight && setHighlight(false);
            setHoverColor && setHoverColor(false);
          }, 150);
        }}
        contentStyle={{
          zIndex: 150000,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        <div className="filter-popup">
          <div
            className="filter-header comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold }}
          >
            <span className="filter-header-name">Filters</span>
            <span className="filter-clear">
              <span
                className="closeFilter"
                onClick={() => {
                  dispatch(clearAppliedFilter());
                  if (SiftScreenType) {
                    const currentPath = location.pathname;
                    navigate({ pathname: currentPath, search: '' });
                    dispatch(
                      clearAppliedFiltersByScreen({ screen: SiftScreenType })
                    );
                  }
                  ref?.current?.close();
                  setOpen && setOpen(false);
                  setHighlight && setHighlight(false);
                  setHoverColor && setHoverColor(false);
                }}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={SHARED_SVGS?.CloseWhiteIcon}
                  alt="close Icon"
                  width={16}
                  height={16}
                />
              </span>
            </span>
          </div>
          <div className="tabs-and-filters">
            <div
              style={{
                minWidth: 172,
                paddingTop: '16px',
                paddingBottom: '16px',
              }}
            >
              <Tabs
                value={selectedFilterTab}
                onChange={handleTabChange}
                orientation="vertical"
                sx={{
                  '& .MuiTabs-indicator': {
                    display: 'none',
                  },
                }}
              >
                {tabs}
              </Tabs>
            </div>
            <Box
              sx={{
                width: '2px',
                backgroundColor: '#ddd',
              }}
            />
            {tabs?.length === 0 ? (
              <div className="threads-filter-empty-popup">
                <span
                  style={{ ...theme.fontConfig.regular }}
                  className="comms-font-size-regular"
                >
                  No Filters found
                </span>
              </div>
            ) : (
              <div className="filter-list">
                <DummySmartFilterAccordian list={accordionList()} />
              </div>
            )}
          </div>
          <Divider
            sx={{
              borderColor: '#ddd',
              marginY: 2,
              width: '100%',
              margin: 0,
            }}
          />
          <div className="clear-filter-container">
            <span
              className="clear-filter-container-text"
              onClick={() => {
                dispatch(clearAppliedFilter());
                if (SiftScreenType) {
                  const currentPath = location.pathname;

                  navigate({
                    pathname: currentPath,
                    search: '',
                  });
                  dispatch(
                    clearAppliedFiltersByScreen({ screen: SiftScreenType })
                  );
                }
                ref?.current?.close();
                setOpen && setOpen(false);
                setHighlight && setHighlight(false);
                setHoverColor && setHoverColor(false);
              }}
              style={{ ...theme.fontConfig.semiBold }}
            >
              Clear Filters
            </span>
            <button>
              <div
                className="filter-apply-btn"
                onClick={() => {
                  dispatch(updateAppliedFilters());
                  if (SiftScreenType) {
                    dispatch(
                      updateAppliedFiltersByScreen({ screen: SiftScreenType })
                    );
                  }
                  setHighlight?.(false);
                  ref?.current?.close();
                }}
              >
                <span
                  className="comms-font-size-regular"
                  style={theme.fontConfig.semiBold}
                >
                  Apply
                </span>
              </div>
            </button>
          </div>
        </div>
      </Popup>
    </div>
  );
};

const styles = StyleSheet.create({
  filterButton: {
    borderRadius: 4,
    borderWidth: 1,
    padding: 2,
  },
  lightText: {
    fontSize: 12,
    fontFamily: 'Segoe-UI-VF',
  },
  lightTextGrey: {
    fontSize: 12,
    fontFamily: 'Segoe-UI-VF',
    color: colors.manatee.color,
  },
  container: {
    borderRadius: 6,
    borderWidth: 1,
    width: 400,
    borderStyle: 'solid',
    shadowColor: '#0000000A',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    padding: 10,
    paddingBottom: 12,
  },
  semiBoldText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  paymentIncludeText: {
    fontSize: 12,
    fontFamily: 'Segoe-UI-VF',
    color: colors.manatee.color,
    fontWeight: '300',
    paddingTop: 10,
    paddingBottom: 10,
  },
  inputBox: {
    borderColor: '#ECF2F7',
    width: '50%',
    borderRadius: 4,
    borderWidth: 0.5,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  dropDownStyle: {
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white.color,
  },
  listStyle: {
    maxHeight: 125,
    flexWrap: 'wrap',
  },
  button: {
    height: 35,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
});
