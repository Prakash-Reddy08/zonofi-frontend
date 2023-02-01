import { SVGS } from '@zonofi/commerce-design-system';
import { Button, colors, fontConfig } from '@zonofi/shared';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import SearchCustomerModal from '../search-customer-modal/search-customer-modal';

/* eslint-disable-next-line */
export interface LedgerEmptyElementProps {
  customersList: { name: string; code: string }[];
  onAddCustomers: (ids: string[]) => void;
}

export const LedgerEmptyElement: React.FC<LedgerEmptyElementProps> = ({
  customersList,
  onAddCustomers,
}) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <View
      style={{
        height: '80%',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          height: '20%',
          justifyContent: 'space-between',
        }}
      >
        <img src={SVGS.Customer} height={60} style={{ alignSelf: 'center' }} />
        <Text
          style={{
            ...fontConfig.default.regular,
            color: colors.manatee.color,
            fontSize: 20,
            lineHeight: 24,
          }}
        >
          Please select the customer
        </Text>
        <Button
          text="Select"
          variant="plain"
          style={{
            backgroundColor: colors.emerald.color,
            borderRadius: 4,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: '4%',
            width: '50%',
            alignSelf: 'center',
          }}
          textStyle={{
            ...fontConfig.default.semiBold,
            fontSize: 12,
            color: colors.white.color,
          }}
          onPress={() => setOpenModal(true)}
        />
      </View>
      <SearchCustomerModal
        openModal={openModal}
        onClose={() => setOpenModal(false)}
        customerList={customersList}
        onAddCustomers={onAddCustomers}
      />
    </View>
  );
};

export default LedgerEmptyElement;
