import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, ScrollView } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

import {
  Categories,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useGetCategoriesMutation,
  useMapProductCategoryMutation,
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
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';

interface Category {
  id: number;
  categoryName: string;
  categoryCode: string;
  productCount?: number;
}

export type CategoryItem = {
  [key: string]: Category;
};

export interface CategoryObj {
  id: number;
  categoryName: string;
  categoryCode: string;
  productCount?: number;
  childrenData: Category[] | undefined;
  parentData: Category | null;
}

interface ProductCategoryMapProps {
  selectedIds: number[];
  setSelectedIds: React.Dispatch<React.SetStateAction<any[]>>;
  setSelectedRows: React.Dispatch<React.SetStateAction<any[]>>;
  fetchProducts: () => void;
}

type ExtendedCategory = {
  [key: string]: CategoryObj[];
};

export const ProductCategoryMap: React.FC<ProductCategoryMapProps> = ({
  selectedIds,
  setSelectedIds,
  setSelectedRows,
  fetchProducts,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [categoriesList, setCategoriesList] = useState<CategoryObj[]>([]);
  const [getCategories, categoriesResponse] = useGetCategoriesMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [extendedIds, setExtendedIds] = useState<number[]>([]);
  const [selectedCategoryCode, setSelectedCategoryCode] = useState<string>('');
  const [getCategoryByCode, getCategoryByCodeResponse] =
    useGetCategoriesMutation();
  const [extendCategoryList, setExtendCategoryList] =
    useState<ExtendedCategory>({});
  const [mapProductCategory, mapProductCategoryResponse] =
    useMapProductCategoryMutation();

  React.useEffect(() => {
    getCategories({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      toplevelOnly: false,
      includeProductCount: true,
    });
  }, []);

  React.useEffect(() => {
    if (
      mapProductCategoryResponse?.data &&
      mapProductCategoryResponse?.isSuccess &&
      mapProductCategoryResponse?.data?.productVariantsResult?.length > 0
    ) {
      setSelectedIds([]);
      setSelectedRows([]);
      fetchProducts();
    }
  }, [mapProductCategoryResponse]);

  const returnChildernData = (categoriesList: Categories[]) => {
    let categoriesObjData: CategoryItem = {};
    categoriesResponse?.data?.categories.forEach((item) => {
      categoriesObjData = {
        ...categoriesObjData,
        [item?.id]: {
          id: item?.id,
          categoryName: item?.translations[0]?.name,
          categoryCode: item?.translations[0]?.categoryCode,
        },
      };
    });
    const children = categoriesList[0]?.children?.map((item) => {
      const selected = categoriesResponse?.data?.categories?.find(
        (x) => x?.id === item?.id
      );
      return {
        id: item?.id,
        categoryName: categoriesObjData[item?.id]?.categoryName,
        categoryCode: categoriesObjData[item?.id]?.categoryCode,
        childrenData: selected?.children?.map((x) => categoriesObjData[x?.id]),
        parentData: null,
      };
    });
    setExtendCategoryList({
      ...extendCategoryList,
      [categoriesList[0].id]: children,
    });
  };

  React.useEffect(() => {
    if (
      categoriesResponse?.data &&
      categoriesResponse?.isSuccess &&
      !_.isEmpty(categoriesResponse?.data?.categories)
    ) {
      let categoriesObjData: CategoryItem = {};
      categoriesResponse?.data?.categories.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.translations[0]?.name,
            categoryCode: item?.translations[0]?.categoryCode,
          },
        };
      });

      const categoriesRoots = categoriesResponse?.data?.categories.map(
        (item) => ({
          id: item?.id,
          categoryName: item?.translations[0]?.name,
          categoryCode: item?.translations[0]?.categoryCode,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          parentData: categoriesObjData[item?.parent?.id] ?? null,
        })
      );
      const rootCategories: CategoryObj[] = categoriesRoots?.filter(
        (x) => x?.parentData === null
      );
      setCategoriesList(rootCategories);
    }
  }, [categoriesResponse]);

  React.useEffect(() => {
    if (
      getCategoryByCodeResponse?.data &&
      getCategoryByCodeResponse?.isSuccess &&
      !_.isEmpty(getCategoryByCodeResponse?.data?.categories)
    ) {
      returnChildernData(getCategoryByCodeResponse?.data?.categories);
    }
  }, [getCategoryByCodeResponse]);

  const getOption = (item: CategoryObj, marginLeft: number, parent: string) => {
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
                  setExtendedIds([...extendedIds, item?.id]);
                  getCategoryByCode({
                    workspaceId,
                    sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
                    toplevelOnly: false,
                    includeProductCount: true,
                    categoryCode: item?.categoryCode,
                  });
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
            <img
              src={
                selectedCategoryCode === item?.categoryCode
                  ? SVGS.Checked
                  : SVGS.DefaultCheck
              }
              style={{
                height: 15,
                width: 15,
                zIndex: 932432424,
                marginLeft: item?.childrenData && item?.childrenData?.length > 0  ? 0 : 16
              }}
              alt=""
              onClick={() => setSelectedCategoryCode(item?.categoryCode)}
            />
            <Text
              style={{
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                marginLeft: 4,
              }}
            >
              {item?.categoryName}
            </Text>
          </TouchableOpacity>
        )}
      </Hoverable>
    );
  };

  const renderCategoriesModel = () => {
    return (
      <View
        style={[
          {
            borderColor: colors.chineseWhite.primary,
            backgroundColor: theme.dropDown.background,
          },
          styles['modelContainer'],
        ]}
      >
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginBottom: 10,
              padding: 10
            },
          ]}
        >
          Categories
        </Text>
        <ScrollView
          style={{ height: 378, width: '100%' }}
          contentContainerStyle={{ flexDirection: 'column' }}
          showsVerticalScrollIndicator={true}
        >
          {categoriesList?.map((item) => {
            return (
              <>
                {getOption(item, 0, 'category')}
                {extendedIds?.includes(item?.id) &&
                  extendCategoryList[item?.id] &&
                  extendCategoryList[item?.id]?.map((subItem) =>
                    getOption(subItem, 25, 'subCategory')
                  )}
              </>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <CustomFooter
      left={
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >{`${selectedIds.length} Products Selected`}</Text>
      }
      right={
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Hoverable>
            {({ hovered }) => (
              <CustomPopUp
                icon={
                  <View
                    style={[
                      styles['buttonStyle'],
                      {
                        width: 115,
                        backgroundColor: hovered
                          ? theme.enableEdit
                            ? 'rgb(33, 34, 43)'
                            : '#4481B41A'
                          : 'transparent',
                        borderColor: hovered
                          ? theme.enableEdit
                            ? '#474747'
                            : '#4481B480'
                          : 'transparent',
                      },
                    ]}
                  >
                    <Icon
                      type={'antdesign'}
                      name={'database'}
                      size={20}
                      color={'#9BA4B3'}
                    />
                    <Text
                      style={{
                        color: theme.enableEdit ? theme.input.label : '#4481B4',
                        fontFamily: theme.fontConfig.medium.fontFamily,
                        marginRight: 4,
                        marginLeft: 2,
                      }}
                    >
                      Move
                    </Text>
                    <CustomSvg
                      svg={SVGS.UpArrow}
                      colors={{
                        fill: '#2C9AD9',
                      }}
                      height={6}
                      width={10}
                    />
                  </View>
                }
                event="click"
                arrow={false}
                position={['top left', 'top right']}
                content={renderCategoriesModel()}
              />
            )}
          </Hoverable>
          <TouchableOpacity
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
              height={14}
              width={14}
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
          <TouchableOpacity
            style={[
              styles['subContainer'],
              {
                backgroundColor: 'transparent',
              },
            ]}
            onPress={() => {}}
          >
            <CustomSvg
              svg={SVGS.RejectCross}
              colors={{
                fill: '#44546F',
              }}
              height={14}
              width={14}
            />
            <Text
              style={[
                {
                  fontSize: 16,
                  marginLeft: 5,
                  color: '#44546F',
                  ...theme.fontConfig.regular,
                },
              ]}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <View style={[styles['subContainer']]}>
            <Button
              variant={'gradient'}
              text={'Save'}
              onPress={() => {
                if (!_.isEmpty(selectedCategoryCode)) {
                  mapProductCategory({
                    workspaceId,
                    sellerWorkspaceId:
                      selectedPrincipal.sellerId || workspaceId,
                    productVariantIds: selectedIds,
                    categoryCode: selectedCategoryCode,
                  });
                }
              }}
              isLeftIcon={true}
              icon={
                <Icon
                  type="antdesign"
                  name="check"
                  color={'#fff'}
                  size={20}
                  style={{ marginRight: 10 }}
                />
              }
              disabled={_.isEmpty(selectedCategoryCode)}
              style={styles['buttonContainer']}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                styles['buttonText'],
                { fontFamily: theme.fontConfig.regular.fontFamily },
              ]}
            />
          </View>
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
    height: 38,
    width: 135,
    borderWidth: 1,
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
    height: 35,
    width: 120,
    alignItems: 'center',
    paddingLeft: 10,
    marginLeft: 10,
  },
  buttonContainer: {
    borderRadius: 3.5,
    height: 33,
    width: 88,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});
