import React from 'react';
import { PoFileTemplateStatus } from '../types';
import { AddToCart } from '../common';
import { colors, globalStyles } from '../styles';
import { View, Text } from 'react-native';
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
    <AddToCart selectedOrder={selectedOrder} fromCart={true} />
  ) : freshDeskTicketId ? (
    <View style={[globalStyles.flexRowAlCenter]}>
      <Text
        style={[
          globalStyles.poppinBold10,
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
