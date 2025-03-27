import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { PaymentFieldKeys } from '../../types';
import { Divider, Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { SVGS } from '../../assets';

interface PaymentDetailItemProps {
  item: [string, string];
  fields: Array<{ key: PaymentFieldKeys; label: string }>;
  isLast?: boolean;
  type?: string;
  onPaymentFieldPress: (
    item: { key: PaymentFieldKeys; label: string } | undefined,
    type: string
  ) => void;
}

export const PaymentDetailItem: React.FC<PaymentDetailItemProps> = ({
  item,
  fields,
  isLast = false,
  type = '',
  onPaymentFieldPress,
}) => {
  const [key, value] = item;
  const field = fields.find((f) => f.key === key);

  return (
    <View>
      <View
        style={[globalStyles.pV16, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            {
              color: colors['lightTheme'].jetBlack,
              maxWidth: ACTUAL_WIDTH * 0.3,
            },
          ]}
        >
          {field?.label || startCase(camelCase(key))}
        </Text>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].dimGray,
                maxWidth: ACTUAL_WIDTH * 0.4,
              },
            ]}
          >
            {value}
          </Text>
          <TouchableOpacity
            style={[globalStyles.mL12]}
            activeOpacity={0.7}
            hitSlop={globalStyles.hitSlopStyle}
            onPress={() => onPaymentFieldPress(field, type)}
          >
            {type === 'text' ? <SVGS.EditBlack /> : <SVGS.ArrowForwardBlack />}
          </TouchableOpacity>
        </View>
      </View>
      {!isLast && (
        <Divider
          style={[
            globalStyles.alignSelfFlexEnd,
            {
              width: ACTUAL_WIDTH * 0.8,
              backgroundColor: colors['lightTheme'].mistGray,
            },
          ]}
        />
      )}
    </View>
  );
};
