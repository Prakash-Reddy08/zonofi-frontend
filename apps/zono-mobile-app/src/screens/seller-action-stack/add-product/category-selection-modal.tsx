import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  dispatch,
  getSearchKey,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useGetCategoriesMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  colors,
  Divider,
  EmptyStateView,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { BottomSheetModalHeader } from './bottomsheet-modal-header';
import { MultilevelCheckboxItem } from './multilevel-checkbox';
import { SelectCategoryItem } from './type';
import { cloneDeep } from 'lodash';

const mockCategories = [
  {
    id: 252,
    name: 'Dairy',
    categoryCode: 'DRY',
    description: 'Dairy',
    parentId: 219,
    productsCount: 12,
    children: [
      {
        id: 253,
        name: 'Oil',
        categoryCode: 'OIL',
        description: 'OIL',
        parentId: 252,
        productsCount: 12,
        children: [
          {
            id: 2531,
            name: 'Oil Sub1',
            categoryCode: 'OILSub1',
            description: 'OILSub1',
            parentId: 253,
            productsCount: 12,
            children: [
              {
                id: 25311,
                name: 'Oil Sub Sub1',
                categoryCode: 'OILSubSub1',
                description: 'OILSubSub1',
                parentId: 2531,
                productsCount: 12,
                children: [],
              },
            ],
          },
          {
            id: 2532,
            name: 'Oil Sub2',
            categoryCode: 'OILSub2',
            description: 'OILSub2',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2533,
            name: 'Oil Sub3',
            categoryCode: 'OILSub3',
            description: 'OILSub3',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2534,
            name: 'Oil Sub4',
            categoryCode: 'OILSub4',
            description: 'OILSub4',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2535,
            name: 'Oil Sub5',
            categoryCode: 'OILSub5',
            description: 'OILSub5',
            parentId: 253,
            productsCount: 12,
            children: [
              {
                id: 25351,
                name: 'Oil Sub Sub5',
                categoryCode: 'OILSubSub5',
                description: 'OILSubSub5',
                parentId: 253,
                productsCount: 12,
                children: [],
              },
            ],
          },
        ],
      },
      {
        id: 21231,
        name: 'Oil1',
        categoryCode: 'OIL1',
        description: 'OIL1',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
      {
        id: 21232,
        name: 'Oil2',
        categoryCode: 'OIL2',
        description: 'OIL2',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
      {
        id: 21233,
        name: 'Oil3',
        categoryCode: 'OIL3',
        description: 'OIL3',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
    ],
  },
  {
    id: 250,
    name: 'Others',
    categoryCode: 'OTHERS',
    description: 'Others',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 251,
        name: 'Misc',
        categoryCode: 'MISC',
        description: 'Misc',
        parentId: 250,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 248,
    name: 'Masala',
    categoryCode: 'MASALA',
    description: 'Masala',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 249,
        name: 'Garam masala',
        categoryCode: 'GARAM-MASALA',
        description: 'Garam masala',
        parentId: 248,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 221,
    name: 'Vegetables ',
    categoryCode: 'VEG01',
    description: 'All Vegetables',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 246,
        name: 'Leafy',
        categoryCode: 'LFY',
        description: 'veg',
        parentId: 221,
        productsCount: 5,
        children: [],
      },
    ],
  },
  {
    id: 220,
    name: 'Crops',
    categoryCode: 'Crop',
    description: 'Crops',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 247,
        name: 'Seasonal',
        categoryCode: 'Seasonal',
        description: 'Seasonal',
        parentId: 220,
        productsCount: 5,
        children: [
          {
            id: 2471,
            name: 'Seasonal 1',
            categoryCode: 'Seasonal1',
            description: 'Seasonal1',
            parentId: 247,
            productsCount: 5,
            children: [
              {
                id: 2471,
                name: 'Seasonal 1',
                categoryCode: 'Seasonal1',
                description: 'Seasonal1',
                parentId: 2471,
                productsCount: 5,
                children: [],
              },
              {
                id: 2472,
                name: 'Seasonal 2',
                categoryCode: 'Seasonal2',
                description: 'Seasonal2',
                parentId: 2471,
                productsCount: 5,
                children: [
                  {
                    id: 24721,
                    name: 'Seasonal 2 Sub 1',
                    categoryCode: 'Seasonal2Sub1',
                    description: 'Seasonal2Sub1',
                    parentId: 2472,
                    productsCount: 5,
                    children: [
                      {
                        id: 247211,
                        name: 'Seasonal 2 Sub 1 Sub 1',
                        categoryCode: 'Seasonal2Sub1Sub1',
                        description: 'Seasonal2Sub1Sub1',
                        parentId: 24721,
                        productsCount: 5,
                        children: [
                          {
                            id: 2472111,
                            name: 'Seasonal 2 Sub 1 Sub 1 Sub 1',
                            categoryCode: 'Seasonal2Sub1Sub1Sub1',
                            description: 'Seasonal2Sub1Sub1',
                            parentId: 247211,
                            productsCount: 5,
                            children: [
                              {
                                id: 24721111,
                                name: 'Seasonal 2 Sub 1 Sub 1 Sub 1 SubCategory 1',
                                categoryCode:
                                  'Seasonal2Sub1Sub1Sub1SubCategory 1',
                                description: 'Seasonal2Sub1Sub1SubCategory 1',
                                parentId: 2472111,
                                productsCount: 5,
                                children: [],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

interface Props {}
export const CategorySelectionModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['90%'], []);
    const [categoryData, setCategoryData] = React.useState<
      SelectCategoryItem[]
    >([]);
    const {
      product: { category: selectedCategories },
      setProduct,
    } = useAddProductContext();
    const [searchCategoryData, setSearchCategoryData] =
      React.useState<SelectCategoryItem[]>(categoryData);
    const searchKey = useAppSelector(getSearchKey);
    const workspaceId = useAppSelector(getWorkspaceId);
    // api
    const [fetchCategories, categoriesResponse] = useGetCategoriesMutation();

    // handlers
    const getData = () => {
      fetchCategories({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        pageSize: 20,
        pageNo: 1,
        toplevelOnly: false,
      });
    };

    const onClose = () => {
      ref?.current?.dismiss();
    };
    const onCheckBoxPress = (currentItem: SelectCategoryItem) => {
      if (
        selectedCategories.find(
          (currentCategory) => currentCategory.id === currentItem.id
        )
      ) {
        const filteredCategories = selectedCategories.filter(
          (currentCategory) => currentCategory.id !== currentItem.id
        );
        setProduct((prevProduct) => ({
          ...prevProduct,
          category: filteredCategories,
        }));
      } else {
        setProduct((prevProduct) => ({
          ...prevProduct,
          category: [
            ...prevProduct.category,
            {
              id: currentItem.id,
              categoryHeirarchy: currentItem.categoryHeirarchy,
            },
          ],
        }));
      }
    };

    const modifyCategory = (category: SelectCategoryItem[]) => {
      const tempCategoryData = cloneDeep(category);
      for (let i = 0; i < tempCategoryData.length; i++) {
        tempCategoryData[i].categoryHeirarchy = tempCategoryData[i].name;
        recurseCategory(tempCategoryData[i]);
      }
      return tempCategoryData;
    };

    const recurseCategory = (category: SelectCategoryItem) => {
      category.isSelected = false;

      if (category.children.length) {
        for (let i = 0; i < category.children.length; i++) {
          category.children[
            i
          ].categoryHeirarchy = `${category.categoryHeirarchy}-${category.children[i].name}`;
          recurseCategory(category.children[i]);
        }
      }
    };

    const checkIfCategoryPresent = (
      categoryItem: SelectCategoryItem,
      searchKey: string
    ) => {
      const isCurrentCategoryPresent = categoryItem.name
        ?.toLowerCase()
        .includes(searchKey.toLowerCase());
      if (isCurrentCategoryPresent) return true;
      if (categoryItem.children.length) {
        for (let i = 0; i < categoryItem.children.length; i++) {
          return checkIfCategoryPresent(categoryItem.children[i], searchKey);
        }
      }

      return false;
    };
    const RecurseRender: React.FC<{
      categoryItem: SelectCategoryItem;
    }> = ({ categoryItem }) => {
      const [isExpanded, setIsExpanded] = React.useState<boolean>(true);
      // const isExpanded = useSharedValue(true);
      if (categoryItem.children.length) {
        return (
          <View
            style={[globalStyles.flex1, globalStyles.mL16, globalStyles.gap16]}
          >
            <Divider
              style={[
                globalStyles.divider,
                {
                  backgroundColor: colors['lightTheme'].black,
                  width: ACTUAL_WIDTH,
                },
              ]}
            />
            <TouchableOpacity
              style={[
                globalStyles.flex1,
                globalStyles.flexRow,
                globalStyles.gap18,
              ]}
              onPress={() => {
                setIsExpanded((prev) => !prev);
              }}
            >
              <Icon
                name={isExpanded ? 'up' : 'down'}
                type={'antdesign'}
                size={20}
                color={colors['lightTheme'].midGrey}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {categoryItem.name}
              </Text>
            </TouchableOpacity>

            {isExpanded &&
              categoryItem.children.map((cItem) => (
                <RecurseRender categoryItem={cItem} />
              ))}
          </View>
        );
      }

      return (
        <MultilevelCheckboxItem
          item={categoryItem}
          selectedCategories={selectedCategories}
          onPress={onCheckBoxPress}
        />
      );
    };

    const renderItem = ({ item }: { item: SelectCategoryItem }) => {
      return (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRd16,
            globalStyles.pH16,
          ]}
        >
          <Text
            style={[
              globalStyles.mV12,
              globalStyles.ttHovesDemiBold10,
              {
                color: colors['lightTheme'].primaryTextBlack,
                letterSpacing: 1.2,
              },
            ]}
          >
            {item.name}
          </Text>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            horizontal
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              globalStyles.borderWidth1,
              {
                backgroundColor: colors['lightTheme'].white,
                borderColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
            contentContainerStyle={[
              globalStyles.flexColumn,
              globalStyles.gap28,
              globalStyles.pH12,
              globalStyles.pV12,
              globalStyles.borderWidth1,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
                borderColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
          >
            {item.children.map((cItem) => (
              <RecurseRender categoryItem={cItem} />
            ))}
          </ScrollView>
        </View>
      );
    };

    React.useEffect(() => {
      getData();
    }, []);
    React.useEffect(() => {
      if (categoriesResponse) {
        const modifiedCategoryData = modifyCategory(
          // @ts-ignore
          categoriesResponse?.data?.categories.filter(
            // @ts-ignore
            (item) => !!item?.children?.length
          ) || []
        );
        setCategoryData(modifiedCategoryData);
      }
    }, [categoriesResponse]);

    React.useEffect(() => {
      if (searchKey) {
        const tempSearchData = categoryData.filter((categoryItem) => {
          return checkIfCategoryPresent(categoryItem, searchKey);
        });
        setSearchCategoryData(tempSearchData);
      } else {
        setSearchCategoryData(categoryData);
      }
    }, [searchKey]);

    React.useEffect(() => {
      setSearchCategoryData(categoryData);
    }, [categoryData]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <View
          style={[
            globalStyles.flex1,
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
            <BottomSheetModalHeader
              isContainerFlex={false}
              onClose={onClose}
              headerText={Strings.SELECT_CATEGORY}
              headerStyle={{ minWidth: ACTUAL_WIDTH * 0.4 }}
              containerStyle={[
                {
                  borderBottomWidth: 0,
                  paddingBottom: 0,
                },
              ]}
            />
            <AnimatedSearchBar
              onPress={() => {
                dispatch(updateSearchKey(''));
                onClose();
              }}
              placeholder={Strings.SEARCH_CATEGORY}
              hideCancel={true}
            />
          </View>
          <FlashList
            data={searchCategoryData}
            renderItem={renderItem}
            estimatedItemSize={20}
            extraData={selectedCategories}
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps={'handled'}
            ListEmptyComponent={() => {
              return categoriesResponse.isLoading ||
                categoriesResponse.isUninitialized ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].secondaryBlack}
                  style={[globalStyles.mT5]}
                />
              ) : (
                <EmptyStateView headerText="No Category Found" />
              );
            }}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
