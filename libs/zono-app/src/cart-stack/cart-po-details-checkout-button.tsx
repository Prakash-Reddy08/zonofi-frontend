import {
  getActivePoOrderFiles,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import React from 'react';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { colors, globalStyles } from '../styles';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { GradientButton } from '../common';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount } from '@zonofi/common';

interface CartPoDetailsCheckoutButtonProps {
  onPress: () => void;
  total?: number | string;
}

export const CartPoDetailsCheckoutButton: React.FC<
  CartPoDetailsCheckoutButtonProps
> = ({ onPress, total = 0 }) => {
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
      colors={['rgba(0, 0, 0, 0.9)', 'transparent']}
      start={{ x: 0, y: 2 }}
      end={{ x: 0, y: 0 }}
      style={[
        {
          position: 'absolute',
          bottom: 0,
          width: ACTUAL_WIDTH,
          height: ACTUAL_HEIGHT * 0.135,
        },
        globalStyles.alignSelfCenter,
        globalStyles.p12,
        globalStyles.pL16,
        globalStyles.pV14,
      ]}
    >
      <LinearGradient
        colors={[colors['lightTheme'].white, colors['lightTheme'].white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[
          {
            position: 'absolute',
            bottom: 0,
            width: ACTUAL_WIDTH,
            height: ACTUAL_HEIGHT * 0.12,
          },
          globalStyles.alignSelfCenter,
          globalStyles.p12,
          globalStyles.pL16,
          globalStyles.pV14,
          globalStyles.pT10,
          globalStyles.borderRdTop15,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.pB10]}>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].black },
            ]}
          >{`${Strings.NET_ORD_VAL} : `}</Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].black },
            ]}
          >{`${total ? getFormattedAmount(Number(total)) : '₹0'}  ·  `}</Text>
          <Text
            style={[
              { color: colors['lightTheme'].textFour },
              globalStyles.ttHovesMedium10,
            ]}
          >
            {Strings.VIEW_BREAKUP}
          </Text>
          <Icon
            name={'down'}
            type="antdesign"
            color={colors['lightTheme'].textFour}
            size={14}
            style={{ ...globalStyles.pL4, ...globalStyles.mT3 }}
          />
        </View>
        <GradientButton
          disabled={disableCheckout}
          onPress={onPress}
          text={Strings.CHECK_OUT}
          gradientColor={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
          containerStyle={[
            globalStyles.alignItemsCenter,
            globalStyles.borderRd10,
            globalStyles.pV16,
          ]}
        />
      </LinearGradient>
    </LinearGradient>
  );
};
