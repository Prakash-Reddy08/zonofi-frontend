import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Text } from './text';

interface PoDetailsBottomSheetHeaderProps {
  handleCloseModalPress: () => void;
}

export const PoDetailsBottomSheetHeader: React.FC<
  PoDetailsBottomSheetHeaderProps
> = ({ handleCloseModalPress }) => {
  return (
    <View
      style={[
        globalStyles.flexColumn,
        globalStyles.p20,
        globalStyles.pT10,
        globalStyles.pB20,
        {
          borderBottomWidth: 1,
          borderBottomColor: colors['lightTheme'].grey50Opacity,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
        <TouchableOpacity onPress={handleCloseModalPress}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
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
            globalStyles.mL80,
          ]}
        >
          {Strings.CART_PO_DETAILS}
        </Text>
      </View>
    </View>
  );
};
