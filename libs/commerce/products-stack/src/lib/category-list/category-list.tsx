import {
  CreateCategoryDropDown,
  useCreateCategoriesMutation,
  useUpdateCategoriesMutation,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Button,
  ColumnConfig,
  ColumnKey,
  CustomPopUp,
  CustomSvg,
  Environment,
  ThemeContext,
  colors,
  fontConfig,
  getConfigValue,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { TextField } from '@mui/material';
import _ from 'lodash';
import { CategoryObj } from '../product-category-map/product-category-map';

/* eslint-disable-next-line */
export interface CategoryListProps {
  data: CategoryObj[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEdit?: (id: number) => any;
  loadData: () => void;
}

interface Category {
  id: number;
  categoryName: string;
  categoryCode: string;
  productCount?: number;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  onClickEdit,
  loadData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [createCategory, createCategoryResponse] =
    useCreateCategoriesMutation();
  const [updateCategory, updateCategoryResponse] =
    useUpdateCategoriesMutation();
  const [selectedRowId, setSelectedRowId] = useState(0);
  const [selectedPopupId, setSelectedPopupId] = useState(0);

  const [extendedIds, setExtendedIds] = useState<number[]>([]);
  const [popup, setPopup] = useState(false);
  const [categoryName, setCategoryName] = useState({
    value: '',
    error: false,
    errorType: '',
  });
  const [categoryCode, setCategoryCode] = useState({
    value: '',
    error: false,
    errorType: '',
  });

  const [description, setDescription] = useState({
    error: false,
    errorType: '',
    value: '',
  });

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  const sellerWorkspaceId = selectedPrincipal?.sellerId;

  React.useEffect(() => {
    const setOperations = () => {
      setCategoryName({
        error: false,
        value: '',
        errorType: '',
      });
      setCategoryCode({
        error: false,
        value: '',
        errorType: '',
      });
      setPopup(false);
      loadData();
    };
    if (createCategoryResponse?.data && createCategoryResponse?.isSuccess) {
      setOperations();
    }
    if (updateCategoryResponse?.data && updateCategoryResponse?.isSuccess) {
      setOperations();
    }
  }, [createCategoryResponse, updateCategoryResponse]);

  const categoryFileds: CreateCategoryDropDown = {
    categoryName: {
      id: 1,
      name: 'subCategoryName',
      label: 'Sub-Category Name',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryName({
          ...categoryName,
          value: val,
        });
      },
    },
    code: {
      id: 2,
      name: 'code',
      label: 'Code',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryCode({
          ...categoryCode,
          value: val,
        });
      },
    },
    description: {
      id: 3,
      name: 'description',
      label: 'Description',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: false,
      onChange: (val) => {
        setDescription({
          ...description,
          value: val,
        });
      },
    },
  };

  const inputItem = {
    categoryName: categoryName,
    code: categoryCode,
    description: description,
  };

  const inputMethods = {
    categoryName: setCategoryName,
    code: setCategoryCode,
    description: setDescription,
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const createAndEditCategoryPopup = (item: CategoryObj, isEdit?: boolean) => (
    <Hoverable>
      {({ hovered }) => (
        <CustomPopUp
          onOpen={() => {
            setSelectedPopupId(item?.id);
            setPopup(true);
            isEdit &&
              setCategoryName({
                ...categoryName,
                value: item?.categoryName,
              });
            isEdit &&
              setCategoryCode({
                ...categoryCode,
                value: item?.categoryCode,
              });
          }}
          onClose={() => {
            setSelectedPopupId(0);
            setPopup(false);
            setCategoryName({
              error: false,
              value: '',
              errorType: '',
            });
            setCategoryCode({
              error: false,
              value: '',
              errorType: '',
            });
          }}
          icon={
            isEdit ? (
              <View
                style={[
                  styles.subContainer,
                  {
                    backgroundColor:
                      hovered && selectedPopupId === item?.id
                        ? theme.enableEdit
                          ? theme.input.label
                          : '#4481B41A'
                        : 'transparent',
                  },
                ]}
              >
                <CustomSvg
                  svg={SVGS.CreateIcon}
                  colors={{
                    fill: theme.secondary,
                  }}
                />
                <Text
                  style={[
                    {
                      fontSize: 16,
                      marginLeft: 5,
                      color: theme.secondary,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  Edit
                </Text>
              </View>
            ) : (
              <View
                style={[
                  styles.buttonStyle,
                  {
                    width: 165,
                    backgroundColor:
                      (hovered || popup) && selectedPopupId === item?.id
                        ? theme.enableEdit
                          ? 'rgb(33, 34, 43)'
                          : '#4481B41A'
                        : 'transparent',
                    borderColor:
                      (hovered || popup) && selectedPopupId === item?.id
                        ? theme.enableEdit
                          ? '#474747'
                          : '#4481B480'
                        : 'transparent',
                  },
                ]}
              >
                <View
                  style={{
                    backgroundColor: '#4481B4',
                    borderRadius: 15,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    marginRight: 3,
                    paddingBottom: 1.2,
                    height: 20,
                    width: 20,
                  }}
                >
                  <span style={{ color: '#fff' }}>+</span>
                </View>
                <Text
                  style={{
                    color: theme.enableEdit ? theme.input.label : '#4481B4',
                    fontFamily: theme.fontConfig.medium.fontFamily,
                  }}
                >
                  Add Sub-Category
                </Text>
              </View>
            )
          }
          iconStyles={{
            padding: isEdit ? 0 : 10,
            marginHorizontal: isEdit ? 0 : 2,
            marginVertical: isEdit ? 0 : 4,
            fontFamily: theme.fontConfig.bold.fontFamily,
            color: colors.steelBlue.color,
            cursor: 'pointer',
            flexDirection: 'row',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderRadius: 4,
            backgroundColor: 'inherit',
          }}
          event="click"
          arrow={false}
          position={['bottom left', 'bottom right']}
          content={
            <View
              style={[
                {
                  borderColor: colors.chineseWhite.primary,
                },
                styles.modelContainer,
              ]}
            >
              <Text
                style={[
                  {
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    marginBottom: 16,
                  },
                ]}
              >
                {isEdit ? 'Edit Category' : 'Add Sub-Category'}
              </Text>
              <View style={{ flexDirection: 'column' }}>
                {Object.keys(categoryFileds)?.map((key, index) => {
                  //@ts-ignore
                  const item = categoryFileds[key];
                  return (
                    <View style={{ marginBottom: 16 }}>
                      <TextField
                        variant="outlined"
                        inputProps={{
                          style: { fontSize: 13 },
                          maxLength: 100,
                        }}
                        InputLabelProps={{ style: { fontSize: 13 } }}
                        InputProps={{
                          sx: { borderRadius: '10px' },
                        }}
                        label={
                          isEdit && index === 0 ? 'Category Name' : item?.label
                        }
                        name={item?.name}
                        id={item?.name}
                        key={item?.id}
                        placeholder={item?.placeholder}
                        required={item?.required}
                        onChange={(e) => item.onChange(e?.target?.value)}
                        //@ts-ignore
                        value={inputItem[item?.name]?.value}
                        onBlur={() => {
                          const isEmpty = _.isEmpty(
                            //@ts-ignore
                            inputItem[item?.name]?.value
                          );
                          const isInvalid =
                            //@ts-ignore
                            inputItem[item?.name]?.value?.length < 3;
                          const error = isEmpty || isInvalid;
                          const errorType = isEmpty
                            ? 'required'
                            : isInvalid
                            ? 'invalid'
                            : '';
                          item?.name !== 'description' &&
                            //@ts-ignore
                            inputMethods[item?.name]({
                              //@ts-ignore
                              value: inputItem[item?.name]?.value,
                              error,
                              errorType,
                            });
                        }}
                        disabled={item?.disabled}
                        style={{
                          flex: 1,
                          marginLeft: 5,
                          marginRight: 5,
                          borderRadius: 6,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                        //@ts-ignore
                        error={inputItem[item?.name]?.error}
                        helperText={
                          //@ts-ignore
                          inputItem[item?.name]?.errorType === 'required'
                            ? 'Required field'
                            : //@ts-ignore
                            inputItem[item?.name]?.errorType === 'invalid'
                            ? 'Invalid'
                            : null
                        }
                      />
                    </View>
                  );
                })}

                <View style={styles.button2}>
                  <Button
                    variant={'gradient'}
                    text={isEdit ? 'Save' : 'Add'}
                    onPress={() => {
                      isEdit
                        ? updateCategory({
                            languageCode: 'en',
                            name: categoryName.value,
                            categoryCode: categoryCode.value,
                            description: description.value,
                            categoryId: item?.id,
                            workspaceId,
                            sellerWorkspaceId,
                          })
                        : createCategory({
                            workspaceId,
                            sellerWorkspaceId,
                            languageCode: 'en',
                            name: categoryName.value,
                            categoryCode: categoryCode.value,
                            description: description.value,
                            parentId: item?.id,
                          });
                    }}
                    disabled={false}
                    style={styles.buttonContainer}
                    gradientColors={Object.values(theme.gradientButton)}
                    textStyle={[
                      styles.buttonText,
                      { fontFamily: theme.fontConfig.regular.fontFamily },
                    ]}
                  />
                </View>
              </View>
            </View>
          }
        />
      )}
    </Hoverable>
  );

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const loggedInUserType = useGetLoggedInUserType();

  const getSubRowCellDataMap = (data: Category[]) => {
    return data.map((item: Category, index) => {
      return {
        categories: item?.categoryName,
        CategoryCode: item?.categoryCode,
        products: item?.productCount,
        customers: '-',
        actions: null,
      };
    });
  };
  // const fixedStyles = extendedIds?.includes(selectedRowId)
  // ? { position: 'absolute', top: -40 }
  // : {};

  const getRowCellDataMap = (data: CategoryObj[]) => {
    return data.map((item: CategoryObj, index) => {
      return {
        categories: (
          <View
            style={{
              flexDirection: 'column',
              maxHeight: 40,

              // marginBottom:
              //   item?.childrenData &&
              //   item?.childrenData?.length > 0 &&
              //   extendedIds?.includes(item?.id)
              //     ? item?.childrenData?.length * 40
              //     : 0,
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => {
                if (item?.childrenData && item?.childrenData?.length > 0) {
                  if (extendedIds?.includes(item?.id)) {
                    setSelectedRowId(0);
                    setExtendedIds(extendedIds?.filter((x) => x !== item?.id));
                  } else {
                    setSelectedRowId(item?.id);
                    setExtendedIds([...extendedIds, item?.id]);
                  }
                }
              }}
            >
              {item?.childrenData && item?.childrenData?.length > 0 && (
                <Icon
                  type={'antdesign'}
                  name={
                    extendedIds?.includes(item.id) ? 'caretdown' : 'caretright'
                  }
                  color={'#B3B9C4'}
                  size={12}
                  style={{ marginRight: 4 }}
                />
              )}
              <Text
                style={{
                  marginLeft: 4,
                  fontSize: 14,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                }}
              >
                {item?.categoryName}
              </Text>
            </TouchableOpacity>
            {/* <View style={{width: '568%'}}>
              {extendedIds?.includes(item?.id) && (
                <AllInclusiveTable
                  columns={columns}
                  data={getSubRowCellDataMap(item?.childrenData ?? [])}
                  includeHeader={false}
                />
              )}
            </View> */}
          </View>
        ),
        CategoryCode: item?.categoryCode,

        products: item?.productCount,
        customers: '-',
        actions:
          loggedInUserType === 'principal'
            ? // <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              //   {createAndEditCategoryPopup(item, false)}
              //   <Popup
              //     trigger={
              //       <View
              //         style={[
              //           {
              //             borderRadius: 4,
              //             marginLeft: 10,
              //             borderWidth: 1,
              //             borderColor: 'transparent',
              //             width: 30,
              //             height: 30,
              //             flexDirection: 'row',
              //             justifyContent: 'center',
              //             alignItems: 'center',
              //           },
              //           selectedId === item?.id && {
              //             ...theme.filterButton.selected,
              //           },
              //         ]}
              //       >
              //         <Icon
              //           type={'entypo'}
              //           name={'dots-three-vertical'}
              //           size={16}
              //           color={
              //             selectedId === item?.id
              //               ? theme.filterButton.selected.borderColor
              //               : theme.filter.text
              //           }
              //         />
              //       </View>
              //     }
              //     open={open}
              //     onOpen={() => {
              //       setSelectedId(item?.id);
              //       setOpen(true);
              //     }}
              //     onClose={() => {
              //       setSelectedId(0);
              //       setOpen(false);
              //     }}
              //     arrowStyle={{
              //       color: theme.enableEdit ? '#808285' : 'transparent',
              //     }}
              //     position={['bottom right', 'bottom left', 'top center']}
              //   >
              //     {selectedId === item?.id && (
              //       <View
              //         style={[
              //           styles.popupContainer,
              //           {
              //             borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
              //             backgroundColor: theme.enableEdit
              //               ? '#21222b'
              //               : theme.primary,
              //           },
              //         ]}
              //       >
              //         <View style={styles.subContainer}>
              //           {createAndEditCategoryPopup(item, true)}
              //         </View>

              //         <Hoverable>
              //           {({ hovered }) => (
              //             <TouchableOpacity
              //               style={[
              //                 styles.subContainer,
              //                 {
              //                   backgroundColor: hovered
              //                     ? theme.enableEdit
              //                       ? theme.input.label
              //                       : '#4481B41A'
              //                     : 'transparent',
              //                 },
              //               ]}
              //               onPress={() => {}}
              //             >
              //               <CustomSvg
              //                 svg={SVGS.DeleteIcon}
              //                 colors={{
              //                   fill: '#DD360C',
              //                 }}
              //               />
              //               <Text
              //                 style={[
              //                   {
              //                     fontSize: 16,
              //                     marginLeft: 5,
              //                     color: '#DD360C',
              //                     ...theme.fontConfig.regular,
              //                   },
              //                 ]}
              //               >
              //                 Delete
              //               </Text>
              //             </TouchableOpacity>
              //           )}
              //         </Hoverable>
              //       </View>
              //     )}
              //   </Popup>
              // </View>
              null
            : null,
      };
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        // fixedStyles={fixedStyles}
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
    borderWidth: 1,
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
    width: 191,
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
    maxHeight: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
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
