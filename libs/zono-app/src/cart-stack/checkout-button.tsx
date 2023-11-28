import {
  getActivePoOrderFiles,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import React from 'react';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';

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
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.pV20,
        globalStyles.mL4,
        globalStyles.borderRd8,
        globalStyles.alignItemsCenter,
        {
          backgroundColor: disableCheckout
            ? colors['lightTheme'].grey25Opacity
            : colors['lightTheme'].crayolaBlue,
          width: ACTUAL_WIDTH / 2.5,
        },
      ]}
      disabled={disableCheckout}
    >
      <Text
        style={[
          globalStyles.poppinBold16,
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
  );
};
