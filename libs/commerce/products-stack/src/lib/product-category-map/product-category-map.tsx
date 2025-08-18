import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, ScrollView, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

import {
  Categories,
  CategoryFilterItem,
  Children,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useGetCategoriesMutation,
  useMapProductCategoryMutation,
  useUnmapCategoryFromProductMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  CustomFooter,
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';
import { SVGS, ToastType } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

interface Category {
  id: number;
  categoryName: string;
  categoryCode: string;
  productCount?: number;
  childData?: Children[];
}

export type CategoryItem = {
  [key: string]: Category;
};

export interface CategoryObj {
  id: number;
  parentId?: number;
  isSubChild?: boolean;
  categoryName: string;
  categoryCode: string;
  description?: string;
  productCount?: number | undefined;
  childrenData?: Category[] | undefined;
  parentData: Category | null;
}

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

interface ProductCategoryMapProps {
  selectedIds: number[];
  selectedVariantIds: number[];
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  fetchProducts: () => void;
  setCategoryEdit: React.Dispatch<React.SetStateAction<boolean>>;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  categoryActionType: string;
  selectedCategories: CategoryFilterItem[];
  setSelectedVariantsIds?: React.Dispatch<React.SetStateAction<number[]>>;
}

type ExtendedCategory = {
  [key: string]: CategoryObj[];
};

type AllCategories = {
  [key: string]: CategoryObj;
};

export const ProductCategoryMap: React.FC<ProductCategoryMapProps> = ({
  selectedIds,
  setSelectedIds,
  fetchProducts,
  setCategoryEdit,
  setToastMsg,
  categoryActionType,
  selectedCategories,
  setSelectedVariantsIds,
  selectedVariantIds,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [categoriesList, setCategoriesList] = useState<CategoryObj[]>([]);
  const [allCategories, setAllCategories] = useState<AllCategories>();
  const [getCategories, categoriesResponse] = useGetCategoriesMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [extendedIds, setExtendedIds] = useState<number[]>([]);
  const [selectedCategoryCodes, setSelectedCategoryCodes] = useState<string[]>(
    [],
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  const [selectedCategoriesList, setSelectedCategoriesList] = useState<
    CategoryObj[]
  >([]);
  const [unmapCategoriesFromProduct, unmapCategoriesFromProdutRes] =
    useUnmapCategoryFromProductMutation();
  const [extendCategoryList, setExtendCategoryList] =
    useState<ExtendedCategory>({});
  const [mapProductCategory, mapProductCategoryResponse] =
    useMapProductCategoryMutation();
  const [popup, setPopup] = useState(false);

  React.useEffect(() => {
    getCategories({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      toplevelOnly: false,
      includeProductCount: true,
    });
    setSelectedCategoryCodes([]);
    setSelectedCategoryIds([]);
  }, []);
  React.useEffect(() => {
    const isIncludes =
      mapProductCategoryResponse?.data &&
      !_.isEmpty(mapProductCategoryResponse?.data) &&
      Object.keys(mapProductCategoryResponse?.data)?.includes(
        'successfulRecords',
      );
    if (
      mapProductCategoryResponse?.data &&
      mapProductCategoryResponse?.isSuccess &&
      isIncludes
    ) {
      setTimeout(() => {
        fetchProducts();
      }, 3800);
      setSelectedIds([]);
      setSelectedVariantsIds?.([]);
      setCategoryEdit(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: mapProductCategoryResponse?.data?.successfulRecords?.message,
        title: ToastType.SUCCESS,
      });
    } else if (mapProductCategoryResponse?.isError) {
      setSelectedIds([]);
      setSelectedVariantsIds?.([]);
      setCategoryEdit(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    } else if (mapProductCategoryResponse?.isSuccess && !isIncludes) {
      setSelectedIds([]);
      setSelectedVariantsIds?.([]);
      setCategoryEdit(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: mapProductCategoryResponse?.data?.successfulRecords?.message,
        title: ToastType.ERROR,
      });
    }
  }, [mapProductCategoryResponse]);

  React.useEffect(() => {
    if (
      unmapCategoriesFromProdutRes?.data &&
      unmapCategoriesFromProdutRes?.isSuccess
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: unmapCategoriesFromProdutRes?.data?.message,
        title: ToastType.SUCCESS,
      });
      setSelectedIds([]);
      setSelectedVariantsIds?.([]);
      setCategoryEdit(false);
      setTimeout(() => {
        fetchProducts();
      }, 3800);
    } else if (unmapCategoriesFromProdutRes?.error) {
      setSelectedIds([]);
      setSelectedVariantsIds?.([]);
      setCategoryEdit(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    }
  }, [unmapCategoriesFromProdutRes]);

  const returnChildernData = (category: CategoryObj, fromRes: boolean) => {
    let categoriesObjData: CategoryItem = {};
    categoriesResponse?.data?.individualCategories.forEach((item) => {
      categoriesObjData = {
        ...categoriesObjData,
        [item?.id]: {
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
        },
      };
    });
    const children = category?.childrenData?.map((item) => {
      const selected = categoriesResponse?.data?.individualCategories?.find(
        (x) => x?.id === item?.id,
      );
      return {
        id: item?.id,
        categoryName: categoriesObjData[item?.id]?.categoryName,
        categoryCode: categoriesObjData[item?.id]?.categoryCode,
        childrenData: selected?.children?.map((x) => categoriesObjData[x?.id]),
        parentData: null,
      };
    });
    if (fromRes) {
      return children;
    } else {
      setExtendCategoryList({
        ...extendCategoryList,
        [category.id]: children,
      });
      return undefined;
    }
  };

  React.useEffect(() => {
    if (
      categoriesResponse?.data &&
      categoriesResponse?.isSuccess &&
      !_.isEmpty(categoriesResponse?.data?.individualCategories)
    ) {
      let categoriesObjData: CategoryItem = {};
      categoriesResponse?.data?.individualCategories.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.name,
            categoryCode: item?.categoryCode,
          },
        };
      });

      const categoriesRoots =
        categoriesResponse?.data?.individualCategories.map((item) => ({
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          parentData: categoriesObjData[item?.parentId] ?? null,
          parentId: item?.parentId,
        }));

      let allCategories: AllCategories = {};
      categoriesRoots?.forEach((item) => {
        allCategories = {
          ...allCategories,
          [item?.id]: item,
        };
      });

      const rootCategories: CategoryObj[] = categoriesRoots?.filter(
        (x) => x?.parentData === null,
      );

      if (categoryActionType === 'remove') {
        const selectedCategoryIds = selectedCategories?.map(
          (x) => x?.categoryId,
        );
        let extendedIds: number[] = [];
        let tempExtendedIds: number[] = [];
        let extendCategory: ExtendedCategory = {};
        let tempExtendCategory: ExtendedCategory = {};
        const checkIsSelected = (category: CategoryObj) => {
          if (!selectedCategoryIds?.includes(category.id)) {
            tempExtendedIds = [...tempExtendedIds, category.id];
            const categoryChild = returnChildernData(
              allCategories[category.id],
              true,
            );
            tempExtendCategory = {
              ...tempExtendCategory,
              [category.id]: categoryChild,
            };
          }

          if (category?.childrenData && category?.childrenData?.length > 0) {
            category?.childrenData?.forEach((each) => {
              if (selectedCategoryIds?.includes(each.id)) {
                extendedIds = [...tempExtendedIds, each.id];
                tempExtendedIds = [];
                extendCategory = tempExtendCategory;
                tempExtendCategory = {};
              } else {
                const extendCategoryChild = returnChildernData(
                  allCategories[each?.id],
                  true,
                );
                if (extendCategoryChild) {
                  tempExtendCategory = {
                    ...tempExtendCategory,
                    [each?.id]: extendCategoryChild,
                  };
                }
                checkIsSelected(allCategories[each.id]);
              }
            });
          }
        };
        let parentsData: CategoryObj[] = [];
        const getPrentIds = (category: CategoryObj) => {
          if (
            category?.parentId &&
            !_.isEmpty(allCategories[category?.parentId]?.parentData)
          ) {
            getPrentIds(allCategories[category?.parentId]);
          } else {
            parentsData = [...parentsData, allCategories[category?.id]];
          }
        };

        let filteredSelectedCategories: CategoryObj[] = [];
        const getSelectedCategory = (category: CategoryObj) => {
          if (
            selectedCategoryIds?.includes(category?.id) &&
            _.isEmpty(category?.childrenData) &&
            _.isEmpty(category?.parentData)
          ) {
            filteredSelectedCategories = [
              ...filteredSelectedCategories,
              category,
            ];
          }
          if (category?.childrenData && category?.childrenData?.length > 0) {
            category?.childrenData?.forEach((childern) => {
              if (selectedCategoryIds?.includes(childern?.id)) {
                getPrentIds(allCategories[childern?.id]);
              }
              getSelectedCategory(allCategories[childern?.id]);
            });
          }
        };
        rootCategories?.forEach((category) => {
          getSelectedCategory(category);
        });

        filteredSelectedCategories = [
          ...filteredSelectedCategories,
          ...parentsData,
        ];
        const filteredCategoryIds = filteredSelectedCategories
          ?.map((x) => x?.id)
          .filter((each, index, array) => array.indexOf(each) === index);
        const selectedCategoriesList = filteredCategoryIds?.map(
          (x) => allCategories[x],
        );
        rootCategories?.forEach((category) => {
          checkIsSelected(category);
        });

        setSelectedCategoriesList(selectedCategoriesList);
        setExtendCategoryList(extendCategory);
        setExtendedIds(extendedIds);
      }

      setAllCategories(allCategories);
      setCategoriesList(rootCategories);
    }
  }, [categoriesResponse, selectedIds]);

  const onClickCategory = (item: CategoryObj) => {
    if (selectedCategoryCodes?.includes(item?.categoryCode)) {
      setSelectedCategoryCodes(
        selectedCategoryCodes?.filter((x) => x !== item?.categoryCode),
      );
    } else {
      setSelectedCategoryCodes([...selectedCategoryCodes, item?.categoryCode]);
    }

    if (selectedCategoryIds?.includes(item?.id)) {
      setSelectedCategoryIds(
        selectedCategoryIds?.filter((x) => x !== item?.id),
      );
    } else {
      setSelectedCategoryIds([...selectedCategoryIds, item?.id]);
    }
  };

  const getOption = (item: CategoryObj, marginLeft: number) => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <TouchableOpacity
            style={[
              styles['subContainer'],
              {
                width: '100%',
                marginLeft,
                backgroundColor: hovered
                  ? theme.enableEdit
                    ? theme.input.label
                    : '#4481B41A'
                  : 'transparent',
              },
            ]}
            onPress={() => {
              if (item?.childrenData && item?.childrenData?.length > 0) {
                if (extendedIds?.includes(item?.id)) {
                  setExtendedIds(extendedIds?.filter((x) => x !== item?.id));
                } else {
                  allCategories &&
                    returnChildernData(allCategories[item?.id], false);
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
                color={'#000'}
                size={12}
                style={{ marginRight: 2 }}
              />
            )}
            {_.isEmpty(item?.childrenData) && (
              <img
                src={
                  selectedCategoryCodes?.includes(item?.categoryCode) &&
                  !_.isEmpty(selectedCategoryCodes)
                    ? SVGS.Checked
                    : selectedCategories.find(
                          (x) => x?.categoryCode === item?.categoryCode,
                        ) && categoryActionType === 'assign'
                      ? SVGS.CheckBoxGrey
                      : SVGS.DefaultCheck
                }
                style={{
                  height: 15,
                  width: 15,
                  zIndex: 932432424,
                }}
                alt=""
                onClick={() => {
                  if (
                    selectedCategories.find(
                      (x) => x?.categoryCode === item?.categoryCode,
                    ) &&
                    categoryActionType === 'assign'
                  )
                    return;
                  onClickCategory(item);
                }}
              />
            )}

            <Text
              style={{
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
                // color: theme.text.primary,
                color:
                  item?.childrenData && item?.childrenData?.length > 0
                    ? '#000'
                    : theme.text.primary,
                fontWeight:
                  item?.childrenData && item?.childrenData?.length > 0
                    ? 'bold'
                    : '400',
                marginLeft: 8,
                textTransform: 'capitalize',
              }}
              onPress={() => {
                onClickCategory(item);
              }}
            >
              {item?.categoryName}
            </Text>
          </TouchableOpacity>
        )}
      </Hoverable>
    );
  };

  const renderOptionsRecursively = (
    category: CategoryObj,
    indentLevel: number,
  ): JSX.Element => {
    return (
      <>
        {getOption(category, indentLevel)}
        {extendedIds.includes(category.id) &&
          extendCategoryList[category.id] &&
          extendCategoryList[category.id].map((subCategory: CategoryObj) =>
            renderOptionsRecursively(subCategory, indentLevel + 20),
          )}
      </>
    );
  };

  const renderCategoriesModel = () => {
    return (
      <View
        style={[
          {
            borderColor: colors.chineseWhite.primary,
            backgroundColor: theme.dropDown.background,
            position: 'relative',
            bottom: '2px',
          },
          styles['modelContainer'],
        ]}
      >
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
            padding: 10,
            borderBottomWidth: 1,
            borderColor: '#d9d9d9',
            borderStyle: 'solid',
          }}
        >
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            Categories
          </Text>
          {/* Clear All Button */}
          {selectedCategoryCodes.length > 0 && (
            <TouchableOpacity
              style={{
                padding: 0,
                margin: 0,
              }}
              onPress={() => {
                setSelectedCategoryCodes([]);
                setSelectedCategoryIds([]);
              }}
            >
              <Text style={{ color: '#DD360C', fontWeight: '600' }}>
                Clear All
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <ScrollView
          style={{ height: 378, width: '100%' }}
          contentContainerStyle={{ flexDirection: 'column' }}
          showsVerticalScrollIndicator={true}
        >
          {categoryActionType === 'assign'
            ? categoriesList?.map((category) =>
                renderOptionsRecursively(category, 0),
              )
            : selectedCategoriesList?.map((category) =>
                renderOptionsRecursively(category, 0),
              )}
        </ScrollView>
      </View>
    );
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <CustomFooter
      footerWidth="100%"
      customInnerStyles={{
        height: '70px',
        paddingLeft: 16,
        paddingRight: 16,
        borderRadius: '8px',
        position: 'relative',
        top: '0px',
      }}
      // left={
      //   <Text
      //     style={{
      //       // color: theme.text.primary,
      //       color: '#fff',
      //       fontFamily: theme.fontConfig.regular.fontFamily,
      //       fontSize: 16,
      //     }}
      //   >{`${selectedIds.length} Products Selected`}</Text>
      // }
      left={
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              color: '#fff',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              marginRight: 16,
            }}
          >{`${selectedIds.length} Products Selected`}</Text>
          {selectedIds.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSelectedIds([]);
                setSelectedVariantsIds?.([]);
              }}
              style={[
                styles[''],
                {
                  // backgroundColor: '#f7cfc5',
                  // borderColor: '#dd360c',
                  // borderWidth: 1,
                  // borderStyle: 'solid',
                  // borderRadius: 4,
                  // paddingHorizontal:20,
                  // paddingVertical:10,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 8,
                },
              ]}
            >
              <Text
                style={{
                  color: '#DD360C',
                  ...theme.fontConfig.semiBold,
                  fontSize: 16,
                  textAlign: 'center',
                }}
              >
                Clear Selection
              </Text>
            </TouchableOpacity>
          )}
        </View>
      }
      right={
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingRight: 50,
          }}
        >
          <TouchableOpacity disabled={selectedIds.length === 0}>
            <Hoverable>
              {({ hovered }) => (
                <CustomPopUp
                  open={popup}
                  onOpen={() => setPopup(true)}
                  onClose={() => setPopup(false)}
                  icon={
                    <View
                      style={[
                        styles['buttonStyle'],
                        // {
                        //   backgroundColor:
                        //     hovered || popup ? '#32A7E8' : '#32A7E8',
                        //   // borderColor:
                        //   //   hovered || popup ? '#78c4ef' : '#78c4ef',
                        //   width: 120,
                        //   height: 44,
                        // },
                        {
                          backgroundColor:
                            selectedIds.length === 0
                              ? '#999'
                              : hovered || popup
                                ? '#32A7E8'
                                : '#32A7E8',
                          width: 120,
                          height: 44,
                          opacity: selectedIds.length === 0 ? 1 : 1, // Visually indicate disabled state
                        },
                      ]}
                    >
                      {/* <img
                        alt=""
                        width={22}
                        height={22}
                        style={{ marginRight: 3 }}
                        src={
                          hovered || popup
                            ? 'data:image/png;base64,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'
                            : 'data:image/png;base64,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'
                        }
                      /> */}
                      <Text
                        style={{
                          color: hovered || popup ? '#fff' : '#fff',
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          marginBottom: 3,
                          fontSize: 14,
                          marginRight: 8,
                        }}
                      >
                        {categoryActionType === 'assign' ? 'Assign' : 'Remove'}
                      </Text>
                      {/* <Icon
                        type={'antdesign'}
                        name={popup ? 'caretup' : 'caretdown'}
                        color={hovered || popup ? '#33A7E8' : '#9ca3b3'}
                        size={12}
                        style={{ marginRight: 4, marginTop: popup ? 2 : 0 }}
                      /> */}
                      {popup ? (
                        <CustomSvg
                          svg={SVGS.DropdownUpArrowNew}
                          colors={{
                            fill: '#FFFFFF',
                          }}
                          height={20}
                          width={20}
                        />
                      ) : (
                        <CustomSvg
                          svg={SVGS.DropdownDownArrowNew}
                          colors={{
                            fill: '#FFFFFF',
                          }}
                          height={20}
                          width={20}
                        />
                      )}
                    </View>
                  }
                  event="click"
                  arrow={false}
                  position={['top right', 'top right']}
                  content={renderCategoriesModel()}
                />
              )}
            </Hoverable>
          </TouchableOpacity>

          {/* <TouchableOpacity
            style={[
              styles['subContainer'],
              {
                backgroundColor: 'transparent',
              },
            ]}
            onPress={() => {}}
          >
            <CustomSvg
              svg={SVGS.DeleteIcon}
              colors={{
                fill: '#DD360C',
              }}
              height={20}
              width={20}
            />
            <Text
              style={[
                {
                  fontSize: 16,
                  marginLeft: 5,
                  color: '#DD360C',
                  ...theme.fontConfig.medium,
                },
              ]}
            >
              Delete
            </Text>
          </TouchableOpacity> */}

          <View
            style={[
              styles['subContainer'],
              { paddingLeft: 0, marginLeft: 16, marginRight: 16 },
            ]}
          >
            <Button
              variant={'gradient'}
              text={'Save'}
              onPress={() => {
                const props = {
                  workspaceId,
                  sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
                  productIds: selectedIds.filter(
                    (id, i) => selectedIds.indexOf(id) === i,
                  ),
                  productVariantIds: [],
                };
                if (categoryActionType === 'assign') {
                  if (!_.isEmpty(selectedCategoryCodes)) {
                    mapProductCategory({
                      ...props,
                      categoryCodes: selectedCategoryCodes,
                    });
                  }
                } else {
                  if (!_.isEmpty(selectedCategoryIds)) {
                    unmapCategoriesFromProduct({
                      ...props,
                      categoryIds: selectedCategoryIds,
                    });
                  }
                }
              }}
              isLeftIcon={false}
              icon={
                <Icon
                  type="antdesign"
                  name="check"
                  // color={'#fff'}
                  color={_.isEmpty(selectedCategoryCodes) ? '#fff' : '#32A7E8'}
                  size={20}
                  style={{ marginLeft: 8 }}
                />
              }
              disabled={_.isEmpty(selectedCategoryCodes)}
              // style={styles['buttonContainer']}
              style={[
                styles['buttonContainer'],
                {
                  backgroundColor: !_.isEmpty(selectedCategoryCodes)
                    ? undefined
                    : '#EBF6FD',
                  borderColor: !_.isEmpty(selectedCategoryCodes)
                    ? '#32A7E8'
                    : 'transparent',
                  borderWidth: 1,
                },
              ]}
              // gradientColors={
              //   _.isEmpty(selectedCategoryCodes)
              //     ? ['#999', '#999']
              //     : Object.values(theme.gradientButton)
              // }
              gradientColors={
                _.isEmpty(selectedCategoryCodes)
                  ? ['#999', '#999']
                  : ['#EBF6FD', '#EBF6FD']
              }
              textStyle={[
                styles['buttonText'],
                // { fontFamily: theme.fontConfig.regular.fontFamily },
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: !_.isEmpty(selectedCategoryCodes) ? '#32A7E8' : '#fff',
                },
              ]}
            />
          </View>
          {/* <TouchableOpacity
            style={[
              styles['subContainer'],
              {
                backgroundColor: '#f7cfc5',
                borderColor: '#dd360c',
                borderWidth: 1,
                borderStyle: 'solid',
                borderRadius: 4,
                width: '44px',
                height: '44px',
                minHeight: '44px',
                display: 'flex',
                justifyContent: 'center',
                gap: 8,
                paddingLeft: 0,
              },
            ]}
            onPress={() => {
              setSelectedIds([]);
              setCategoryEdit(false);
            }}
          >

            <Text
              style={[
                {
                  fontSize: 14,
                  color: '#dd360c',
                  ...theme.fontConfig.regular,
                },
              ]}
            >
              Cancel
            </Text>
            <Icon name="close" type="antdesign" size={30} color="#fff" />
          </TouchableOpacity> */}
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                style={[
                  styles['subContainer'],
                  {
                    backgroundColor: hovered ? '#EBF6FD' : 'transparent', // Apply hover background color
                    width: 44,
                    height: 44,
                    minHeight: 44,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center', // Center the icon properly
                    gap: 8,
                    paddingLeft: 0,
                    borderRadius: 4, // Optional for rounded edges
                  },
                ]}
                onPress={() => {
                  setSelectedIds([]);
                  setSelectedVariantsIds?.([]);
                  setCategoryEdit(false);
                }}
              >
                <Icon
                  name="close"
                  type="antdesign"
                  size={30}
                  color={hovered ? '#32A7E8' : '#fff'} // Change icon color on hover
                />
              </TouchableOpacity>
            )}
          </Hoverable>
        </View>
      }
    />
  );
};
const styles = EStyleSheet.create({
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    width: 100,
    borderWidth: 1.2,
    borderRadius: 4,
  },
  modelContainer: {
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
    width: 294,
    height: 418,
  },
  subContainer: {
    flexDirection: 'row',
    height: 44,
    width: 120,
    alignItems: 'center',
    paddingLeft: 16,
    // marginLeft: 10,
  },
  buttonContainer: {
    borderRadius: 4,
    height: 44,
    width: 120,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 14,
    textAlign: 'center',
  },
});
