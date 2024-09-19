import React, { useEffect, useRef, useState, useContext } from 'react';
import Icon from 'react-native-easy-icon';
import {
  FlatList,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import Popup from 'reactjs-popup';
import _ from 'lodash';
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
  addOperationInputItem,
  updateOperationInputItem,
  addListInputItems,
  getPrincipalWorkspaceDetails,
  getAppliedFilters,
  useLazyGetAllStatesQuery,
  useLazyCollectionListQuery,
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  Operator,
  ArithmeticOperatorInputOptions,
} from '@zonofi/seller-rtk-store';
import { Picker } from '@react-native-picker/picker';
import {
  CustomSvg,
  Environment,
  ThemeContext,
  colors,
  textInputValidate,
} from '@zonofi/shared';
import { SmartFilterAccordion } from '../smart-filter-accordian/smart-filter-accordian';
import { SmartFilterCheckListItem } from '../smart-filter-check-list-item/smart-filter-check-list-item';
import { Z_SVGS } from '../assets';
import { getConfigValue } from '@zonofi/common';
import { Button, OutlinedInput } from '@mui/material';
import './smart-filter.scss';

interface SmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  salesPage?: boolean;
  icon?: JSX.Element | undefined;
  highlight?: boolean;
  setHighlight?: (state: boolean) => void;
  baseColor?: string;
  open?: boolean;
  setOpen?: (state: boolean) => void;
  iconSize?: number;
}

export const SmartFilter: React.FC<SmartFilterProps> = ({
  listInputItemOptions,
  booleanInputItemOptions,
  stringInputItemOptions,
  arithmeticInputItemOptions,
  salesPage = false,
  icon,
  highlight,
  setHighlight,
  baseColor,
  open,
  setOpen,
  iconSize = 30,
}) => {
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
                      value: 'Active',
                      selected: false,
                      eitherOr: true,
                    },
                    {
                      id: 'INACTIVE',
                      value: 'Inactive',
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
                    id: 'NotInvited',
                    value: 'Not Invited',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Invited',
                    value: 'Invited',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'Accepted',
                    value: 'Accepted',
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
                    eitherOr: true,
                  },
                  {
                    id: 'EXPIRED',
                    value: 'Expired',
                    selected: false,
                    eitherOr: true,
                  },
                  {
                    id: 'COMING_SOON',
                    value: 'Coming Soon',
                    selected: false,
                    eitherOr: true,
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

  const getListInputItem = () => {
    return (
      listInputItemOptions?.map((key) => {
        const inputitem = storeFilterInputs?.listInputItem?.[key] || [];

        return {
          title: key?.includes('_') ? key.split('_')[1] : key,
          type: 'listinput',
          contents: (
            <FlatList
              data={inputitem}
              // horizontal={true}
              extraData={inputitem}
              numColumns={optionNumOfColumnKeyList?.includes(key) ? 4 : 2}
              // style={styles.listStyle}
              renderItem={({ item }) => (
                <SmartFilterCheckListItem
                  key={listKey}
                  eitherOr={item?.eitherOr || false}
                  setSelectedValue={(id, value, isSelected) => {
                    const newValue = inputitem?.map((item: any) => {
                      return item?.eitherOr
                        ? {
                            ...item,
                            selected: item.id === id ? !item.selected : false,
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
                />
              )}
            />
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
            <OutlinedInput
              id={`${key}-string-filter`}
              sx={{
                ...theme.fontConfig.regular,
                color: theme.text.primary,
                fontSize: '12px',
                padding: '10px',
                margin: '5px 0',
                '& .MuiOutlinedInput-input': { padding: 0 },
              }}
              fullWidth
              value={storeFilterInputs.stringInputItem?.[key] ?? ''}
              onChange={(event) => {
                const text = event.target.value;
                if (textInputValidate(text).success) {
                  dispatch(
                    updateStringInputItems({
                      key: key,
                      value: text,
                    })
                  );
                }
              }}
            />
          ),
        };
      }) || []
    );
  };

  const accordionList = () => {
    const stringArray = getStringInputItem();
    const listArray = getListInputItem()?.filter(
      (item) => !_.isNull(item?.contents)
    );
    return [...stringArray, ...listArray].length > 0
      ? [...stringArray, ...listArray]
      : [];
  };

  const ref = useRef() as any;

  return (
    <div>
      <Popup
        ref={ref}
        trigger={
          <div
            className="filter-button"
            style={
              highlight
                ? theme.filterButton.selected
                : baseColor
                ? { backgroundColor: baseColor, borderColor: baseColor }
                : theme.filterButton.unselected
            }
          >
            <CustomSvg
              svg={Z_SVGS.FilterNew}
              height={iconSize}
              width={iconSize}
              colors={{
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              }}
            />
          </div>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setOpen && setOpen(true);
          !_.isUndefined(setHighlight) && setHighlight(true);
        }}
        onClose={() => {
          setTimeout(() => {
            setOpen && setOpen(false);
          }, 140);
          !_.isUndefined(setHighlight) && setHighlight(false);
        }}
        open={open}
        contentStyle={{
          zIndex: 150000,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        <div className="filter-container">
          <div className="header-row">
            <span
              className="title"
              style={{ ...theme.fontConfig.bold, color: theme.text.primary }}
            >
              FILTERS
            </span>
            <span
              style={{ ...theme.fontConfig.bold, color: theme.filter.tick }}
            >
              Clear Filter
            </span>
          </div>
          <div className="scrollable-container">
            <SmartFilterAccordion list={accordionList()} />
          </div>
          <div className="apply-filter-container">
            <Button
              variant="contained"
              sx={{
                background:
                  'linear-gradient(45deg, rgb(52, 167, 232), rgb(119, 196, 240))',
                color: 'white',
                borderRadius: '4px',
                '&:hover': {
                  background:
                    'linear-gradient(45deg, rgb(52, 167, 232), rgb(119, 196, 240))',
                  opacity: 0.9,
                },
                textTransform: 'capitalize',
                ...theme.fontConfig.semiBold,
              }}
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </Popup>
    </div>
  );
};
