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
  AddProductCategory,
  AnimatedSearchBar,
  BottomSheetModalHeader,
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
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { CategoryCheckboxItem } from './category-checkbox';
import { SelectCategoryItem } from './type';
import { cloneDeep, upperCase } from 'lodash';

interface Props {}
export const CategorySelectionModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['90%'], []);
    const [categoryData, setCategoryData] = React.useState<
      SelectCategoryItem[]
    >([]);
    const {
      product: { category },
      setProduct,
    } = useAddProductContext();
    const [selectedCategories, setSelectedCategories] =
      React.useState<AddProductCategory[]>(category);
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
      setSelectedCategories(category);
      ref?.current?.dismiss();
    };

    const onSubmit = React.useCallback(() => {
      setProduct((prev) => ({
        ...prev,
        category: selectedCategories,
      }));
      onClose();
    }, [selectedCategories]);

    const onCheckBoxPress = (currentItem: SelectCategoryItem) => {
      setSelectedCategories((prevCategories) => {
        if (
          prevCategories.find(
            (currentCategory) => currentCategory.id === currentItem.id
          )
        ) {
          const filteredCategories = prevCategories.filter(
            (currentCategory) => currentCategory.id !== currentItem.id
          );
          return filteredCategories;
        }

        return [
          ...prevCategories,
          {
            id: currentItem.id,
            categoryHeirarchy: currentItem.categoryHeirarchy,
          },
        ];
      });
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
            style={[
              globalStyles.flex1,
              globalStyles.mL16,
              globalStyles.gap16,
            ]}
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
        <CategoryCheckboxItem
          item={categoryItem}
          selectedCategories={selectedCategories}
          onPress={onCheckBoxPress}
        />
      );
    };

    const renderItem = ({ item }: { item: SelectCategoryItem }) => {
      if (!item.children.length)
        return (
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              globalStyles.borderWidth1,
              globalStyles.p12,
              globalStyles.mH16,
              globalStyles.mT10,
              {
                backgroundColor: colors['lightTheme'].white,
                borderColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
          >
            <RecurseRender categoryItem={item} />
          </View>
        );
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
            {upperCase(item.name)}
          </Text>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            horizontal
            keyboardShouldPersistTaps="handled"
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
      setSelectedCategories(category);
    }, [category]);

    React.useEffect(() => {
      if (categoriesResponse.isSuccess && categoriesResponse.data) {
        const modifiedCategoryData = modifyCategory(
          categoriesResponse?.data?.categories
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
        onBackdropPress={onClose}
        enablePanDownToClose={false}
        onBackAction={onClose}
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
                  paddingBottom: 5,
                },
              ]}
              onPressRightBtn={onSubmit}
              isRightBtn={true}
              rightBtnText={Strings.DONE}
            />
            <AnimatedSearchBar
              onPress={() => {
                dispatch(updateSearchKey(''));
                onClose();
              }}
              placeholder={Strings.SEARCH_CATEGORY}
              hideCancel={true}
              showSearchIcon={true}
              placeHolderStyle={[
                globalStyles.height47,
                globalStyles.pV0,
                globalStyles.ttHovesMedium15,
              ]}
            />
          </View>
          <FlashList
            data={searchCategoryData}
            renderItem={renderItem}
            estimatedItemSize={20}
            extraData={selectedCategories}
            keyboardShouldPersistTaps={'handled'}
            ListEmptyComponent={() => {
              return categoriesResponse.isLoading ||
                categoriesResponse.isUninitialized ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].secondaryBlack}
                  style={[globalStyles.mT5]}
                />
              ) : (
                <EmptyStateView headerText="No Category Found" />
              );
            }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ ...globalStyles.pB50 }}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
