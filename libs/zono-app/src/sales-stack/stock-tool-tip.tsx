import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { dispatch, updateShowStockToolTip } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../constants';
import { Strings } from '../locales';

export const StockToolTip: React.FC = () => {
  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.zIndex9999,
        {
          top: 74,
          right: 10,
        },
      ]}
    >
      <View
        style={[
          globalStyles.borderRd2,
          globalStyles.posAbsolute,
          globalStyles.rotate45deg,
          {
            width: 16,
            height: 16,
            top: -7,
            right: 30,
            backgroundColor: colors['lightTheme'].teal,
          },
        ]}
      />

      <View
        style={[
          globalStyles.p12,
          globalStyles.borderRd10,
          {
            backgroundColor: colors['lightTheme'].teal,
            width: ACTUAL_WIDTH * 0.55,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.ENTER_STOCK_QUANTITY}
        </Text>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[globalStyles.mT10]}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={() => dispatch(updateShowStockToolTip(false))}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.OKAY}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
