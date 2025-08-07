import React, { useMemo } from 'react';
import './payment-method-list.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { PaymentAccountsMethodType } from '@zonofi/zono-money-store';
import { upperCase } from 'lodash';
import { SVGS } from '../../assets';
import { Divider } from '../../components';

interface PaymentMethodsCardProps {
  item: PaymentAccountsMethodType;
  onPress: (item: PaymentAccountsMethodType) => void;
  isLast?: boolean;
  isSelected?: boolean;
}
export const PaymentMethodsCard: React.FC<PaymentMethodsCardProps> = ({
  item,
  isLast,
  onPress,
  isSelected,
}) => {
  const paymentConfig = useMemo(() => {
    if (item.type === 'upi') {
      return {
        icon: SVGS.UpiIcon,
        title: 'UPI',
        name: item.upiAccountHolderName || '—',
        subText: item.upiId || '—',
      };
    } else {
      return {
        icon: SVGS.BankIcon,
        title: upperCase(item.bankName || 'BANK'),
        name: item.accountHolderName || '—',
        subText: [
          item.accountNumber
            ? `**********${item.accountNumber.slice(-4)}`
            : null,
          item.ifscCode,
        ]
          .filter(Boolean)
          .join(' • '),
      };
    }
  }, [item]);

  const { icon, title, name, subText } = paymentConfig;

  return (
    <>
      <TouchableOpacity
        className="payment-method-card-container"
        onPress={() => onPress(item)}
      >
        <img
          src={isSelected ? SVGS.CircleSelected : SVGS.CircleUnselected}
          width={28}
          height={28}
          alt="checkbox"
        />

        <View className="payment-method-card-view">
          <img src={icon} width={40} height={40} />
        </View>

        <View className="payment-method-card-info">
          <Text className="payment-method-card-info--title font-regular">
            {title}
          </Text>
          <Text className="payment-method-card-info--name font-semibold">
            {name}
          </Text>
          <Text className="payment-method-card-info--subtext font-regular">
            {subText}
          </Text>
        </View>
      </TouchableOpacity>
      {!isLast && <Divider className="payment-method-card-divider" />}
    </>
  );
};
