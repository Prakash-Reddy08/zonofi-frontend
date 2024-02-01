import {
  AppName,
  ListInputItemOptions,
  StringInputItemOptions,
} from '../types';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity } from 'react-native';
import { FilterSideViewTextSelectedDot } from './filter-side-view-text-selected-dot';
import UltimateConfig from 'react-native-ultimate-config';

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
        {
          backgroundColor:
            selectedFilter === (hideSort ? index : index + 1)
              ? UltimateConfig.APP === AppName.PHARMCONNECT
                ? colors['lightTheme'].crayolaBlueOpacity10
                : colors['lightTheme'].lightseaBlue
              : 'transparent',
        },
      ]}
    >
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          {
            color:
              selectedFilter === (hideSort ? index : index + 1)
                ? colors['lightTheme'].filter.selected
                : colors['lightTheme'].grey,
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
