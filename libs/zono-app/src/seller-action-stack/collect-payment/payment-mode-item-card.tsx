import React from 'react';
import { PaymentModeType } from '../../types';
import { Divider, Text } from '../../common';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';

interface PaymentModeItem {
  key: number;
  label: string;
  value: PaymentModeType;
}

interface PaymentModeItemCard {
  item: PaymentModeItem;
  isLast?: boolean;
}

export const PaymentModeItemCard: React.FC<PaymentModeItemCard> = (props) => {
  const { item, isLast } = props;
  return (
    <View>
      <TouchableOpacity style={[globalStyles.pV12]}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].jetBlack },
          ]}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
      {!isLast && (
        <Divider
          style={[
            globalStyles.alignSelfCenter,
            {
              width: ACTUAL_WIDTH,
              backgroundColor: colors['lightTheme'].mistGray,
              height: 1,
            },
          ]}
        />
      )}
    </View>
  );
};
