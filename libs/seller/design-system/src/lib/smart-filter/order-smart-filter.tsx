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
import { Button } from '../button/button';
import { SmartFilterSearchBar } from '../smart-filter-search-bar/smart-filter-search-bar';
import { SmartFilterCheckListItem } from '../smart-filter-check-list-item/smart-filter-check-list-item';
import { Z_SVGS } from '../assets';
import { getConfigValue } from '@zonofi/common';
import './order-smart-filter.scss';
import '/libs/seller/design-system/src/styles.scss'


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

export const OrderSmartFilter: React.FC<SmartFilterProps> = ({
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
        return (
            listInputItemOptions?.map((key) => {
                const inputitem = storeFilterInputs?.listInputItem?.[key] || [];
                const searchInputItem = [];
                // storeFilterInputs?.searchInputItem?.listInputItem?.[key] ||[];
                const searchTerm = '';
                // storeFilterInputs?.searchInputItem?.searchTerm;

                return {
                    title: key?.includes('_') ? key.split('_')[1] : key,
                    type: 'listinput',
                    contents:
                        !_.isEmpty(searchInputItem) || !_.isEmpty(inputitem) ? (
                            <>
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
                            </>
                        ) : null,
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
                                    borderColor: theme.enableEdit ? '#3e414a' : '#cdd7fa',
                                    width: '100%',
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
                                style={[
                                    styles.lightText,
                                    { color: theme.text.primary, width: '100%' },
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
            arithmeticInputItemOptions?.map((key) => {
                const inputitem = storeFilterInputs?.arithmeticOperatorInputItem?.[key];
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

    const accordionList = () => {
        const stringArray = getStringInputItem();
        const listArray = getListInputItem()?.filter(
            (item) => !_.isNull(item?.contents)
        );
        const operationArray = getArithmaticInputItem();
        return [...stringArray, ...listArray, ...operationArray].length > 0
            ? [...stringArray, ...listArray, ...operationArray]
            : [];
    };

    const ref = useRef() as any;

    return (
        <TouchableOpacity activeOpacity={1}>
            <Popup
                ref={ref}
                trigger={
                    <View
                        style={[
                            styles.filterButton,
                            highlight
                                ? theme.filterButton.selected
                                : baseColor
                                    ? { backgroundColor: baseColor, borderColor: baseColor }
                                    : theme.filterButton.unselected,
                        ]}
                    >
                        {icon ?? (
                            <CustomSvg
                                svg={Z_SVGS.FilterNew}
                                height={iconSize}
                                width={iconSize}
                                colors={{
                                    fill: highlight ? theme.filter.highlight : theme.filter.text,
                                }}
                            />
                        )}
                    </View>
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
                <View
                    style={[
                        styles.container,
                        {
                            backgroundColor: theme.enableEdit
                                ? 'rgb(52, 53, 62)'
                                : theme.primary,
                            borderColor: theme.enableEdit ? 'transparent' : '#C9CCD680',
                        },
                    ]}
                >
                    {!_.isEmpty(storeFilterInputs?.booleanInputItem) &&
                        getBooleanInputItem()}
                    <div className='filter_heading'>
                        <h3 className='zono-font-bold'
                        // style={[
                        //     styles.semiBoldText,
                        //     {
                        //         fontSize: 14,
                        //         color: theme.text.primary,
                        //         fontFamily: theme.fontConfig.bold.fontFamily,
                        //     },
                        // ]}
                        >
                            FILTERS
                        </h3>
                        {/* <TouchableOpacity
                            disabled={Object.keys(appliedFilters)?.length === 0}
                            onPress={() => {
                                dispatch(clearAppliedFilter());
                                ref?.current?.close();
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontFamily: theme.fontConfig.bold.fontFamily,
                                    color:
                                        Object.keys(appliedFilters)?.length > 0
                                            ? theme.filter.tick
                                            : theme.addToCart.backGround,
                                }}
                            >
                                Clear Filter
                            </Text>
                        </TouchableOpacity> */}
                        <button className='zono-font-bold'
                            disabled={Object.keys(appliedFilters)?.length === 0}
                            onClick={() => {
                                dispatch(clearAppliedFilter());
                                ref?.current?.close();
                            }}
                            style={{
                                // fontSize: 14,
                                // fontFamily: theme.fontConfig.bold.fontFamily,
                                color:
                                    Object.keys(appliedFilters)?.length > 0
                                        ? theme.filter.tick
                                        : theme.addToCart.backGround,
                                // backgroundColor: 'transparent',
                                // border: 'none',
                                // cursor: Object.keys(appliedFilters)?.length > 0 ? 'pointer' : 'not-allowed',
                            }}
                        >
                            Clear Filter
                        </button>
                    </div>
                    <ScrollView
                        ref={scrollViewRef}
                        showsVerticalScrollIndicator={true}
                        style={{
                            height: 'auto',
                            maxHeight: 450,
                            paddingTop: 10,
                            flexDirection: 'column',
                        }}
                    >
                        <SmartFilterAccordion list={accordionList()} />
                    </ScrollView>
                    <View
                        style={{
                            paddingHorizontal: 8,
                            paddingTop: 15,
                            justifyContent: 'center',
                        }}
                    >
                        <Button
                            variant="gradient"
                            gradientColors={Object.values(theme.gradientButton)}
                            text={'Apply Filter'}
                            style={styles.button}
                            textStyle={[
                                styles.buttonText,
                                {
                                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                                },
                            ]}
                            onPress={() => {
                                dispatch(updateAppliedFilters());
                                ref?.current?.close();
                            }}
                        />
                    </View>
                </View>
            </Popup>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    filterButton: {
        borderRadius: 6,
        borderWidth: 1,
    },
    lightText: {
        fontSize: 12,
        fontFamily: 'Fira Sans',
    },
    lightTextGrey: {
        fontSize: 12,
        fontFamily: 'Fira Sans',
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
        fontFamily: 'Fira Sans',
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
