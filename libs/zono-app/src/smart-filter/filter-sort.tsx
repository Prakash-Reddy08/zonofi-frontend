import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, Strings } from '../constants';

interface FilterSortProps {
  toggleSort: (sortDirection: SortDirection) => void;
  sortDirection: SortDirection;
}
export const FilterSort: React.FC<FilterSortProps> = ({
  sortDirection,
  toggleSort,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.poppinMedium14,
          globalStyles.mT20,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.BY_PTS}
      </Text>
      <RadioButtonItem
        isSelected={sortDirection === SortDirection.ASCENDING}
        onPress={() => {
          toggleSort(SortDirection.ASCENDING);
        }}
        text={Strings.LW_TO_HGH}
      />
      <RadioButtonItem
        isSelected={sortDirection === SortDirection.DESCENDING}
        onPress={() => {
          toggleSort(SortDirection.DESCENDING);
        }}
        text={Strings.HGH_TO_LW}
      />
    </View>
  );
};
