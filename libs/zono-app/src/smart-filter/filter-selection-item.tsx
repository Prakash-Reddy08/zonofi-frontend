import { colors, globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';
import { SelectedFilterDot } from './selected-filter-dot';
import { Text } from '../common';
import { FilterSelectionOptionProps } from './interface';

interface FilterSelectionItemProps extends FilterSelectionOptionProps {
  onPress: () => void;
  selectedFilter: number;
  index: number;
}

export const FilterSelectionItem: React.FC<FilterSelectionItemProps> = ({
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
              : colors['lightTheme'].transparent,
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
      <SelectedFilterDot screen={screen} item={item} />
    </TouchableOpacity>
  );
};
