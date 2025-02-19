import {
  getActivePoOrderFiles,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import React from 'react';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from '../common';
import { Strings } from '../locales';
interface CheckoutButtonProps {
  onPress: () => void;
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({ onPress }) => {
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
  const selectedPos = useAppSelector(getSelectedPos);
  const cartData = useAppSelector(getActivePoOrderFiles);

  const disableCheckout = React.useMemo(() => {
    const isManualOrdersEmpty = _.isEmpty(
      cartData
        ?.filter((x) => x.importSource === ImportSourceEnum.MANUAL)
        ?.flatMap((x) => x.lines)
    );
    return currentTabIndex === 0 ? isManualOrdersEmpty : _.isEmpty(selectedPos);
  }, [cartData, selectedPos, currentTabIndex]);

  return (
    <LinearGradient
      colors={
        disableCheckout
          ? [
              colors['lightTheme'].grey25Opacity,
              colors['lightTheme'].grey25Opacity,
            ]
          : Object.values(colors['lightTheme'].shadowGreenGradient)
      }
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
      style={[globalStyles.mV8, globalStyles.mH4, globalStyles.borderRd8]}
    >
      <TouchableOpacity
        onPress={onPress}
        disabled={disableCheckout}
        style={[
          globalStyles.alignSelfStretch,
          globalStyles.alignItemsCenter,
          globalStyles.pV20,
          globalStyles.borderRd8,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesBold16,
            {
              color: disableCheckout
                ? colors['lightTheme'].grey
                : colors['lightTheme'].textTertiary,
            },
          ]}
        >
          {Strings.CHECK_OUT}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};
