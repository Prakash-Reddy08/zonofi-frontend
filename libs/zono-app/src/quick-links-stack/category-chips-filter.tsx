import { ScrollView, View } from 'react-native';
import {
  CategoryChildren,
  dispatch,
  getCategoriesList,
  getDefaultCategory,
  getSelectedChipCategory,
  getSubCategoryChipList,
  updateSelectedChipCategory,
  updateSubCategoriesChipList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import CategoryChip from './category-chip';
import { useEffect, useRef } from 'react';
import SubCategoryChips from './sub-category-chip';
import { colors, globalStyles } from '../styles';

export const CategoriesComponent = () => {
  const CategoryList = useAppSelector(getCategoriesList);
  const getSelectedCategory = useAppSelector(getSelectedChipCategory);
  const subCategoriesList = useAppSelector(getSubCategoryChipList);
  const defaultAllCategory = useAppSelector(getDefaultCategory);

  const scrollRef = useRef(null);

  const handleChipPress = (item: CategoryChildren) => {
    if (item?.children?.length > 0) {
      dispatch(updateSubCategoriesChipList([...subCategoriesList, item]));
    }

    if (item?.name === 'All' && subCategoriesList?.length > 0) {
      dispatch(
        updateSelectedChipCategory(
          subCategoriesList?.[subCategoriesList?.length - 1]
        )
      );
    } else {
      dispatch(updateSelectedChipCategory(item));
    }
  };

  useEffect(() => {
    if (scrollRef?.current && subCategoriesList?.length === 1) {
      scrollRef.current.scrollTo(0, 0);
    }
  }, [subCategoriesList]);

  const rightChips = () => {
    const childrenData =
      subCategoriesList?.[subCategoriesList?.length - 1]?.children ?? [];

    return [
      {
        ...defaultAllCategory,
      },
      ...childrenData,
    ];
  };

  const handleLeftChipRemove = (index) => {
    if (index === 0) {
      dispatch(updateSubCategoriesChipList([]));
      dispatch(
        updateSelectedChipCategory({
          ...defaultAllCategory,
        })
      );
    } else {
      const list = [...subCategoriesList].slice(0, index);
      dispatch(updateSubCategoriesChipList(list));
      dispatch(updateSelectedChipCategory(list[list.length - 1]));
    }
  };

  return (
    <View
      style={[
        { height: 'auto', backgroundColor: colors['lightTheme'].background },
        globalStyles.pH12,
        globalStyles.pT4,
      ]}
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flexRow]}
      >
        {subCategoriesList && subCategoriesList?.length > 0 ? (
          <SubCategoryChips
            handleRightChipClick={handleChipPress}
            leftChips={subCategoriesList}
            rightChips={rightChips()}
            handleLeftChipRemove={handleLeftChipRemove}
          />
        ) : (
          CategoryList?.filter((i) => i?.name?.length > 0)?.map((i) => (
            <CategoryChip
              filterText={i?.name}
              handleChipPress={() => handleChipPress(i)}
              isSelected={getSelectedCategory?.id === i?.id}
              hasSubCategories={i?.children?.length > 0}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};
