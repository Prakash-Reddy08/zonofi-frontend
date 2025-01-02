import React from 'react';
import { AddToCartVariant, PoFileTemplateStatus } from '../types';
import { AddToCart, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';

interface CartActionButtonProps {
  status: string;
  selectedOrder: string;
  freshDeskTicketId?: number;
}

export const CartActionButton: React.FC<CartActionButtonProps> = ({
  status,
  selectedOrder,
  freshDeskTicketId,
}) => {
  return (
    [
      PoFileTemplateStatus.MAPPED,
      PoFileTemplateStatus.ORDER_CREATED,
    ] as string[]
  ).includes(status) ? (
    <AddToCart
      selectedOrder={selectedOrder}
      variant={AddToCartVariant.CART}
      isShowTotalAmount={false}
    />
  ) : freshDeskTicketId ? (
    <View style={[globalStyles.flexRowAlCenter]}>
      <Text
        style={[
          globalStyles.ttHovesBold10,
          { color: colors['lightTheme'].cashyGreen },
        ]}
      >
        {Strings.TICKET_CREATED}
      </Text>
      <Icon
        type="antdesign"
        name="checkcircle"
        size={14}
        color={colors['lightTheme'].cashyGreen}
        style={[globalStyles.mL4]}
      />
    </View>
  ) : (
    <View style={[globalStyles.flexRowAlCenter]}>
      {/* TO DO FIND PRODUCT */}
    </View>
  );
};
