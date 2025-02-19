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
        {
          top: 74,
          right: 10,
          zIndex: 9999,
        },
      ]}
    >
      <View
        style={[
          globalStyles.borderRd2,
          globalStyles.posAbsolute,
          {
            width: 16,
            height: 16,
            top: -7,
            right: 30,
            backgroundColor: '#589981',
            transform: [{ rotate: '45deg' }],
          },
        ]}
      />

      <View
        style={[
          globalStyles.p12,
          globalStyles.borderRd10,
          {
            backgroundColor: '#589981',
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
          <Text style={[globalStyles.ttHovesRegular14, { color: 'black' }]}>
            {Strings.OKAY}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
