import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import {
  SortDirection,
  clearAppliedFilter,
  dispatch,
  updateSortField,
} from '@zonofi/seller-rtk-store';

interface FilterContainerHeaderProps {
  handleCloseModalPress: () => void;
  hideSort: boolean;
}

export const FilterContainerHeader: React.FC<FilterContainerHeaderProps> = ({
  handleCloseModalPress,
  hideSort,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH16]}>
      <TouchableOpacity onPress={handleCloseModalPress}>
        <Icon
          type="feather"
          name="x"
          color={colors['lightTheme'].grey}
          size={30}
        />
      </TouchableOpacity>

      <Text
        style={[
          globalStyles.poppinSemiBold18,
          {
            color: colors['lightTheme'].textPrimary,
            marginLeft: hideSort ? 28 : 0,
          },
        ]}
      >
        {hideSort ? Strings.FILTER : Strings.FILTERS_SORT}
      </Text>
      <TouchableOpacity
        onPress={() => {
          const clearedSortField = {
            field: '',
            direction: SortDirection.ASCENDING,
          };
          dispatch(clearAppliedFilter());
          dispatch(updateSortField(clearedSortField));
        }}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CLEAR_ALL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
