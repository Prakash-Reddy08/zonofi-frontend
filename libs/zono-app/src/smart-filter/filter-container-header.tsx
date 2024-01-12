import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { SortField, Strings } from '../constants';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';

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
          dispatch(clearAppliedFilter(initialSortField));
        }}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].filter.clearAll },
          ]}
        >
          {Strings.CLEAR_ALL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
