import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { AnimatedSearchBar } from './animated-search-bar';

interface ReorderHeaderProps {
  handleCloseModalPress: () => void;
}

export const ReorderHeader: React.FC<ReorderHeaderProps> = ({
  handleCloseModalPress,
}) => {
  return (
    <View
      style={[globalStyles.flexColumn, globalStyles.p20, globalStyles.pT10]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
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
            globalStyles.mL22,
          ]}
        >
          {Strings.REORDER}
        </Text>
        <TouchableOpacity
        // onPress={() => {
        //   dispatch(clearAppliedFilter(initialSortField));
        // }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].filter.clearAll },
            ]}
          >
            {Strings.SELECT_ALL}
          </Text>
        </TouchableOpacity>
      </View>
      <AnimatedSearchBar
        onPress={() => null}
        hideCancel={true}
        placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
      />
    </View>
  );
};
