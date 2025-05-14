import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import {
  getCartSummary,
  TrackEventType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { MessageCounter } from '../threads-stack';
import { TouchableEvent } from '../common';

interface Props {
  onCartPress: () => void;
}

export const CartCountButton: React.FC<Props> = ({ onCartPress }) => {
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;
  return (
    <TouchableEvent
      eventType={TrackEventType.CLICKS_ON_CART}
      onPress={() => {
        onCartPress();
      }}
      hitSlop={globalStyles.hitSlopStyle}
    >
      <View style={[globalStyles.alignSelfCenter, globalStyles.mR2]}>
        <SVGS.CartIconBlack />
      </View>
      {cartCount > 0 && (
        <View style={style.countContainer}>
          <MessageCounter
            number={cartCount}
            containerStyle={[
              cartCount > 99 ? globalStyles.WH20 : globalStyles.WH16,
            ]}
            textStyle={[globalStyles.ttHovesDemiBold10]}
          />
        </View>
      )}
    </TouchableEvent>
  );
};

const style = StyleSheet.create({
  countContainer: {
    minWidth: 20,
    paddingHorizontal: 1,
    borderRadius: 10,
    position: 'absolute',
    right: 0,
    top: -4,
    flexWrap: 'nowrap',
    backgroundColor: colors['lightTheme'].cherryRed,
  },
});
