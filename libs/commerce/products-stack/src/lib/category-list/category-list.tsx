import {
  useAppSelector,
  getPrincipalWorkspaceDetails,
  useRemoveCategoryMutation,
  getWorkspaceId,
  useGetLoggedInUserType,
  dispatch,
  updateListInputItem,
  updateAppliedFilters,
  ListInputItemOptions,
  ColumnConfig,
  ColumnKey,
  CategoryFilterItem,
  addListInputItems,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CustomSvg,
  ThemeContext,
  colors,
  fontConfig,
  WarningModal,
  SHARED_SVGS,
} from '@zonofi/shared';

import { CreateAndEditCategory } from '../create-and-edit-category/create-and-edit-category';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SVGS, ToastType } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { CategoryObj } from '../product-category-map/product-category-map';

/* eslint-disable-next-line */

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

export interface CategoryListProps {
  data: CategoryObj[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  loadData: () => void;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  setExtendedIds: React.Dispatch<React.SetStateAction<number[]>>;
  extendedIds: number[];
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  categoryFilters: CategoryFilterItem[];
}

export const CategoryList: React.FC<CategoryListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  loadData,
  setToastMsg,
  setExtendedIds,
  extendedIds,
  setSelectedTab,
  categoryFilters,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [popup_, setPopup_] = useState({
    open: false,
    id: '',
  });
  const [popup, setPopup] = useState({
    open: false,
    id: '',
  });
  const [editPopup, setEditPopup] = useState({
    open: false,
    id: '',
  });
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [selectedId, setSelectedId] = useState<number>();

  const mapDataToInputItems = (
    data: any,
    idKey: any,
    valueKey: any,
    selected?: any
  ) =>
    data?.map((x: any) => ({
      id: x[idKey],
      value: x[valueKey],
      selected: selected ?? false,
    }));
  const categoryInputItems = mapDataToInputItems(
    categoryFilters,
    'categoryCode',
    'categoryName'
  );

  useEffect(() => {
    dispatch(
      addListInputItems({
        inputItems: categoryInputItems,
        key: ListInputItemOptions.categories,
      })
    );
  }, []);

  const [deleteCategory, deleteCategoryResponse] = useRemoveCategoryMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    setOpenWarningModal(false);
    if (
      deleteCategoryResponse?.isSuccess &&
      deleteCategoryResponse?.data?.result === 'DELETED'
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Category Removed Successfully',
        title: ToastType.SUCCESS,
      });
    } else if (deleteCategoryResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    }
  }, [deleteCategoryResponse]);

  const renderWarningMessage = (
    <Text
      style={{
        fontSize: 16,
        color: theme.text.primary,
        fontFamily: theme.fontConfig.regular.fontFamily,
        marginVertical: 35,
      }}
    >
      <strong>{warningMessage}</strong>
    </Text>
  );

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const loggedInUserType = useGetLoggedInUserType();

  const getRowCellDataMap = (data: CategoryObj[]) => {
    return data.map((item: CategoryObj, index) => {
      return {
        categories: (
          <View
            style={{
              flexDirection: 'column',
              maxHeight: 40,
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => {
                if (item?.childrenData && item?.childrenData?.length > 0) {
                  if (extendedIds?.includes(item?.id)) {
                    setExtendedIds(extendedIds?.filter((x) => x !== item?.id));
                  } else {
                    setExtendedIds([...extendedIds, item?.id]);
                  }
                }
              }}
            >
              {item?.childrenData && item?.childrenData?.length > 0 ? (
                <Icon
                  type={'antdesign'}
                  name={
                    extendedIds?.includes(item.id) ? 'caretdown' : 'caretright'
                  }
                  color={'#B3B9C4'}
                  size={12}
                  style={{ marginRight: 4 }}
                />
              ) : (
                <View style={{ width: 15, height: 13 }} />
              )}
              <Text
                style={{
                  marginLeft: 4,
                  fontSize: 14,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontWeight: '500',
                  color: '#2C9AD9',
                }}
              >
                {item?.categoryName}
              </Text>
            </TouchableOpacity>
          </View>
        ),
        code: item?.categoryCode,
        parentCategory: item?.parentData?.categoryName ?? 'root',
        products: item?.productCount,

        style: {
          ...((editPopup?.id === item?.id?.toString() && editPopup.open) ||
          popup?.id === item?.id?.toString() ||
          extendedIds?.includes(item?.id)
            ? { backgroundColor: '#e5f5fc' }
            : {}),
        },
        actions: (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            {_.isEmpty(item?.childrenData) && (item?.productCount ?? 0) > 0 && (
              <Hoverable>
                {({ hovered }) => (
                  <TouchableOpacity
                    onPress={() => {
                      const newValue = categoryInputItems?.map((each: any) => {
                        if (each?.id === item?.categoryCode) {
                          return {
                            ...each,
                            selected: true,
                          };
                        } else {
                          return each;
                        }
                      });
                      dispatch(
                        updateListInputItem({
                          value: newValue,
                          key: ListInputItemOptions.categories,
                        })
                      );
                      dispatch(updateAppliedFilters());
                      setSelectedTab(0);
                    }}
                  >
                    <View
                      style={[
                        styles.buttonStyle,
                        {
                          width: 165,
                          marginBottom: 1.5,
                          backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                          borderColor: hovered ? '#78c4ef' : 'transparent',
                        },
                      ]}
                    >
                      <Icon
                        type={'entypo'}
                        name={'eye'}
                        size={16}
                        color={'#33A7E8'}
                        style={{
                          marginTop: 4,
                        }}
                      />
                      <Text
                        style={{
                          color: '#33A7E8',
                          fontFamily: theme.fontConfig.medium.fontFamily,
                          fontSize: 14,
                          marginLeft: 5,
                        }}
                      >
                        View Products
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              </Hoverable>
            )}

            {loggedInUserType === 'principal' ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                }}
              >
                <CreateAndEditCategory
                  category={item}
                  isEdit={false}
                  defaultOpen={false}
                  popup={popup}
                  setPopup={setPopup}
                  setEditPopup={setEditPopup}
                  setToastMsg={setToastMsg}
                  loadData={loadData}
                />

                {editPopup?.id === item?.id?.toString() && editPopup.open && (
                  <CreateAndEditCategory
                    category={item}
                    isEdit={true}
                    defaultOpen={true}
                    popup={popup}
                    setPopup={setPopup}
                    setEditPopup={setEditPopup}
                    setToastMsg={setToastMsg}
                    loadData={loadData}
                  />
                )}
                <Popup
                  open={popup_?.id === item?.id?.toString() && popup_.open}
                  onOpen={() => {
                    setPopup_({
                      open: true,
                      id: item?.id?.toString(),
                    });
                  }}
                  onClose={() => {
                    setPopup_({
                      open: false,
                      id: '',
                    });
                  }}
                  trigger={
                    <View
                      style={[
                        {
                          borderRadius: 4,
                          marginLeft: 10,
                          borderWidth: 1,
                          borderColor: 'transparent',
                          width: 30,
                          height: 30,
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        },
                        popup_?.id === item?.id?.toString() && {
                          ...theme.filterButton.selected,
                        },
                      ]}
                    >
                      <Icon
                        type={'entypo'}
                        name={'dots-three-vertical'}
                        size={16}
                        color={
                          popup_?.id === item?.id?.toString()
                            ? theme.filterButton.selected.borderColor
                            : theme.filter.text
                        }
                      />
                    </View>
                  }
                  arrowStyle={{
                    color: theme.enableEdit ? '#808285' : 'transparent',
                  }}
                  position={['bottom right', 'bottom left', 'top center']}
                >
                  <View
                    style={[
                      styles.popupContainer,
                      {
                        borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
                        backgroundColor: theme.enableEdit
                          ? '#21222b'
                          : theme.primary,
                        height: _.isEmpty(item?.childrenData) ? 88 : 52,
                      },
                    ]}
                  >
                    <Hoverable>
                      {({ hovered }) => (
                        <TouchableOpacity
                          style={[
                            styles.subContainer,
                            {
                              backgroundColor: hovered
                                ? '#e8f4fb'
                                : 'transparent',
                              borderColor: hovered ? '#78c4ef' : 'transparent',
                              paddingLeft: 21,
                            },
                          ]}
                          onPress={() => {
                            setPopup_({
                              open: false,
                              id: '',
                            });
                            setEditPopup({
                              open: true,
                              id: item?.id?.toString(),
                            });
                          }}
                        >
                          <CustomSvg
                            svg={SVGS.CreateIcon}
                            colors={{
                              fill: '#33A7E8',
                            }}
                          />
                          <Text
                            style={[
                              {
                                fontSize: 16,
                                marginLeft: 5,
                                color: '#33A7E8',
                                ...theme.fontConfig.regular,
                              },
                            ]}
                          >
                            Edit
                          </Text>
                        </TouchableOpacity>
                      )}
                    </Hoverable>
                    {_.isEmpty(item?.childrenData) && (
                      <Hoverable>
                        {({ hovered }) => (
                          <TouchableOpacity
                            style={[
                              styles.subContainer,
                              {
                                backgroundColor: hovered
                                  ? '#e8f4fb'
                                  : 'transparent',
                              },
                            ]}
                            onPress={() => {
                              setSelectedId(item?.id);
                              if (
                                _.isUndefined(item?.productCount) ||
                                item?.productCount === 0
                              ) {
                                setOpenWarningModal(true);
                                setWarningMessage(
                                  'you want to delete this Category'
                                );
                              } else if (
                                item?.productCount &&
                                item?.productCount > 0
                              ) {
                                setOpenWarningModal(true);
                                setWarningMessage(
                                  `you want to delete? ${item?.productCount} products will be removed from the category`
                                );
                              }
                            }}
                          >
                            <CustomSvg
                              svg={SVGS.DeleteIcon}
                              colors={{
                                fill: '#DD360C',
                              }}
                            />
                            <Text
                              style={[
                                {
                                  fontSize: 16,
                                  marginLeft: 5,
                                  color: '#DD360C',
                                  ...theme.fontConfig.regular,
                                },
                              ]}
                            >
                              Delete
                            </Text>
                          </TouchableOpacity>
                        )}
                      </Hoverable>
                    )}
                  </View>
                </Popup>
              </View>
            ) : null}
          </View>
        ),
      };
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <AllInclusiveTable
        columns={columns}
        wrapperClassName="fixActionColumn"
        data={getRowCellDataMap(data ?? [])}
      />
      <WarningModal
        open={openWarningModal}
        heading={'Are You Sure!'}
        headingStyle={{
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 22,
          color: theme.text.primary,
        }}
        contentStyle={{
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 16,
          color: theme.text.primary,
        }}
        content={renderWarningMessage}
        cancelButton={{
          text: 'Remove Category',
          onPress: () => {
            deleteCategory({
              workspaceId,
              sellerWorkspaceId: selectedPrincipal.sellerId,
              categoryId: selectedId ?? 0,
            });
          },
        }}
        primaryButton={{
          text: 'Cancel',
          onPress: () => {
            setOpenWarningModal(false);
          },
        }}
        primaryButtonColors={Object.values(theme.gradientButton)}
        onClose={() => setOpenWarningModal(false)}
      />
    </View>
  );
};

export default CategoryList;

const styles = StyleSheet.create({
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 117,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  modelContainer: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2, // This is for Android
    display: 'flex',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: 6,
    borderStyle: 'solid',
    width: 392,
    height: 'auto',
    padding: 8,
  },
  popupContainer: {
    height: 88,
    width: 160,
    borderRadius: 4,
    borderStyle: 'solid',
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    paddingVertical: 8,
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 16,
  },
  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  button2: {
    height: 42,
    width: '100%',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    borderRadius: 6,
    height: 42,
    width: 364,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});
