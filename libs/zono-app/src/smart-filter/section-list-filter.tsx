import {
  InputItem,
  SectionFilterInputItem,
  SectionFilterKeys,
  SectionInputItem,
} from '@zonofi/seller-rtk-store';
import { memo, useCallback } from 'react';
import { globalStyles } from '../styles';
import { BottomSheetSectionList } from '@gorhom/bottom-sheet';
import { FilterViewTitle } from './filter-section-title';
import { FilterItem } from './filter-item';

interface SectionListFilterViewProps extends SectionFilterInputItem {
  filterKey: SectionFilterKeys;
  onItemPress: (
    filterId: SectionFilterKeys,
    state: SectionFilterInputItem
  ) => void;
}

const SectionListFilterView: React.FC<SectionListFilterViewProps> = ({
  multiSelect,
  value: sectionData,
  filterKey,
  onItemPress,
}) => {
  const onPress = useCallback(
    (dataId: string) => {
      let updatedData = sectionData;
      if (multiSelect) {
        updatedData = sectionData.map((section) => ({
          ...section,
          data: section.data.map((x) => ({
            ...x,
            selected: x.id === dataId ? !x.selected : x.selected,
          })),
        }));
      } else {
        updatedData = sectionData.map((section) => ({
          ...section,
          data: section.data.map((x) => ({
            ...x,
            selected: x.id === dataId ? !x.selected : false,
          })),
        }));
      }
      onItemPress(filterKey, { multiSelect, value: updatedData });
    },
    [sectionData, filterKey, multiSelect, onItemPress]
  );

  const renderItem = useCallback(
    ({ item }: { item: InputItem }) => {
      return (
        <FilterItem multiSelect={multiSelect} item={item} onPress={onPress} />
      );
    },
    [multiSelect, onPress]
  );

  const renderTitle = useCallback(
    ({ section: { title } }: { section: SectionInputItem }) => {
      return <FilterViewTitle title={title} />;
    },
    []
  );

  return (
    <>
      <FilterViewTitle title={filterKey} />
      <BottomSheetSectionList
        sections={sectionData}
        renderItem={renderItem}
        renderSectionHeader={renderTitle}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const SectionListFilter = memo(SectionListFilterView);
