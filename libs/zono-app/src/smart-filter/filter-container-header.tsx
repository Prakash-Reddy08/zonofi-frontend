import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, Strings } from '../constants';
import {
  clearAppliedFilter,
  dispatch,
  updateFiltersActive,
} from '@zonofi/seller-rtk-store';

interface FilterContainerHeaderProps {
  handleCloseModalPress: () => void;
  hideSort: boolean;
  initialSortField?: SortField;
}

export const FilterContainerHeader: React.FC<FilterContainerHeaderProps> = ({
  handleCloseModalPress,
  hideSort,
  initialSortField,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p12,
        globalStyles.pB20,
      ]}
    >
      <TouchableOpacity onPress={handleCloseModalPress}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].filter.clearAll },
          ]}
        >
          {Strings.CLOSE}
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          {
            color: colors['lightTheme'].textPrimary,
          },
          hideSort ? globalStyles.mL22 : globalStyles.mL16,
        ]}
      >
        {hideSort ? Strings.FILTER : Strings.FILTERS_SORT}
      </Text>
      <TouchableOpacity
        onPress={() => {
          dispatch(
            clearAppliedFilter({
              defaultSortfield: initialSortField,
              resetAllFilters: true,
            })
          );
          dispatch(updateFiltersActive(false));
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].filter.clearAll },
          ]}
        >
          {Strings.CLEAR_ALL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
