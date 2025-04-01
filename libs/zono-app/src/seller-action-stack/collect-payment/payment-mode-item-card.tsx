import React from 'react';
import { PaymentModeType } from '../../types';
import { Divider, Text } from '../../common';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { SVGS } from '../../assets';
import {
  dispatch,
  getPaymentModeData,
  updatePaymentModeData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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
  const paymentMode = useAppSelector(getPaymentModeData);

  const { item, isLast } = props;
  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[globalStyles.pV14, globalStyles.flexRowAlCenterJcSpaceBetn]}
        onPress={() => dispatch(updatePaymentModeData(item.label))}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].jetBlack },
          ]}
        >
          {item.label}
        </Text>
        {paymentMode === item?.label && (
          <SVGS.BlueTick width={20} height={18} />
        )}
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
