import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';
import {
  FilterSideViewTextSelectedDot,
  FilterSelectionDot,
} from './filter-side-view-text-selected-dot';
import { Text } from '../common';
import { FilterSelectionOptionProps } from './interface';

interface FilterSelectionItemProps {
  onPress: () => void;
  selectedFilter: number;
  index: number;
  hideSort: boolean;
  item: ListInputItemOptions | StringInputItemOptions;
  stringInputItemOptions: StringInputItemOptions[];
}

export const FilterSelectionItem: React.FC<FilterSelectionItemProps> = ({
  onPress,
  selectedFilter,
  index,
  hideSort,
  item,
  stringInputItemOptions,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV12,
        globalStyles.pL16,
        globalStyles.pR4,
        {
          backgroundColor:
            selectedFilter === (hideSort ? index : index + 1)
              ? colors['lightTheme'].selectedFilterGrey
              : 'transparent',
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          globalStyles.flex90Percent,
          {
            color:
              selectedFilter === (hideSort ? index : index + 1)
                ? colors['lightTheme'].black
                : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {item}
      </Text>
      <FilterSideViewTextSelectedDot
        item={item}
        stringInputItemOptions={stringInputItemOptions}
      />
    </TouchableOpacity>
  );
};

interface SelectFilterItemProps extends FilterSelectionOptionProps {
  onPress: () => void;
  selectedFilter: number;
  index: number;
}

export const SelectFilterItem: React.FC<SelectFilterItemProps> = ({
  screen,
  onPress,
  item,
  selectedFilter,
  index,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV12,
        globalStyles.pL16,
        globalStyles.pR4,
        {
          backgroundColor:
            selectedFilter === index
              ? colors['lightTheme'].selectedFilterGrey
              : 'transparent',
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          globalStyles.flex90Percent,
          {
            color:
              selectedFilter === index
                ? colors['lightTheme'].black
                : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {item}
      </Text>
      <FilterSelectionDot screen={screen} item={item} />
    </TouchableOpacity>
  );
};
