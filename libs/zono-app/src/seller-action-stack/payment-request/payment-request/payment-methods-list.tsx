import React, { useCallback } from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { EmptyStateView, Text } from '../../../common';
import { Strings } from '../../../locales';
import { SVGS } from '../../../assets';
import { PaymentMethodType } from '@zonofi/seller-rtk-store';
import { PaymentMethodCard } from './payment-method-card';
import { PaymentMethodsLoader } from './payment-methods-loader';
import Icon from 'react-native-easy-icon';

interface PaymentMethodsListProps {
  paymentMethods: PaymentMethodType[];
  onPaymentMethodPress: (item: PaymentMethodType) => void;
  selectedMethods: Record<string, string | null>;
  isLoading?: boolean;
}

export const PaymentMethodsList: React.FC<PaymentMethodsListProps> = ({
  paymentMethods,
  onPaymentMethodPress,
  selectedMethods,
  isLoading = false,
}) => {
  const isItemSelected = useCallback(
    (item: PaymentMethodType) => selectedMethods[item.type] === item.id,
    [selectedMethods],
  );

  return (
    <View
      style={[
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.pH16, globalStyles.pT16]}>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.UPI_AND_BANK}
        </Text>
        <View
          style={[
            globalStyles.p8,
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].lightIceBlue },
          ]}
        >
          <Icon
            type={'feather'}
            name={'info'}
            color={colors['lightTheme'].black}
            size={14}
          />
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mL5,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.SELECT_ONLY_ONE_UPI_BANK}
          </Text>
        </View>
      </View>
      {isLoading ? (
        <PaymentMethodsLoader />
      ) : paymentMethods?.length === 0 ? (
        <EmptyStateView
          headerText={Strings.NO_UPI_OR_BANK}
          icon={<SVGS.NoProduct />}
          containerStyle={[globalStyles.mH16, globalStyles.mB10]}
        />
      ) : (
        paymentMethods.map((item, index) => (
          <PaymentMethodCard
            key={`${item.type}-${item.id}`}
            item={item}
            isLast={index === paymentMethods.length - 1}
            onPress={() => onPaymentMethodPress(item)}
            isSelected={isItemSelected(item)}
          />
        ))
      )}
    </View>
  );
};
