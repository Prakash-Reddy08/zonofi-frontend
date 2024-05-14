import { ScrollView, View } from 'react-native';
import CategoryChip from './category-chip';
import {
  ListInputItemOptions,
  dispatch,
  getFilters,
  updateListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const CategoriesComponent = () => {
  const CategoryList =
    useAppSelector(getFilters)?.listInputItem?.['Categories'];

  const handleChipPress = (item) => {
    const newCategories = [];
    CategoryList?.map((i) => {
      if (i?.id === item?.id) {
        newCategories.push({
          ...i,
          selected: true,
        });
      } else {
        newCategories.push({ ...i, selected: false });
      }
    });
    dispatch(
      updateListInputItem({
        value: newCategories,
        key: ListInputItemOptions.categories,
      })
    );
  };

  console.log('CategoryList', CategoryList);

  return (
    <View style={{ height: 'auto' }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {/* {selectedCategories && selectedCategories?.[0] ? (
          <SubCategoriesChips
            handleRightChipClick={() => null}
            leftChips={[]}
            rightChips={[]}
            handleLeftChipRemove={() => null}
          />
        ) : ( */}
        {CategoryList?.map((i) => (
          <CategoryChip
            filterText={i?.value}
            handleChipPress={() => handleChipPress(i)}
            isSelected={i?.selected}
          />
        ))}
        {/* )} */}
      </ScrollView>
    </View>
  );
};
