import { TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { getCartSummary, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

interface Props {
  onCartPress: () => void;
}

export const CartCountButton: React.FC<Props> = ({ onCartPress }) => {
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;
  return (
    <TouchableOpacity
      onPress={() => {
        onCartPress();
      }}
      style={[
        globalStyles.p7,
        globalStyles.borderRd20,
        globalStyles.shadowGrey90Effect,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 0.5,
          borderColor: colors['lightTheme'].davysGrey50Opacity,
        },
      ]}
    >
      <View style={[globalStyles.alignSelfCenter, globalStyles.mR2]}>
        <SVGS.DarkBlueCartIcon />
      </View>
      {cartCount > 0 && (
        <View
          style={[
            {
              minWidth: 20,
              paddingHorizontal: 1,
              borderRadius: 10,
              position: 'absolute',
              left: 25,
              top: -5,
              flexWrap: 'nowrap',
            },
            { backgroundColor: colors['lightTheme'].darkRed },
          ]}
        >
          <Text
            style={[
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold10,
              {
                color: colors['lightTheme'].white,
              },
            ]}
          >
            {cartCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
