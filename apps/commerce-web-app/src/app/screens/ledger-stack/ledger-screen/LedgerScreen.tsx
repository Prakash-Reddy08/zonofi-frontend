import { LinearGradientCard } from '@zonofi/shared';
import React, { useState } from 'react';
import {
  LedgerEmptyElement,
  LedgerHeader,
  LedgerList,
} from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';

export const LedgerScreen: React.FC = () => {
  const customers = [
    {
      name: 'Sri Karilali Amman Agency',
      code: 'FFIE4523',
    },
    {
      name: 'Laxmi Balaji Traders Company',
      code: 'FOEF5923',
    },
    {
      name: 'M/s Mahesh & Co',
      code: 'VDGE5981',
    },
    {
      name: 'Prabhakar Ace',
      code: 'JR20153689',
    },
  ];

  const [customerList, setCustomerList] =
    useState<{ name: string; code: string }[]>(customers);

  const onAddCustomers = (ids: string[]) => {
    setCustomerList(customers.filter((x) => ids.includes(x.code)));
  };

  return (
    <LinearGradientCard
      cardStyle={{ flex: 1, justifyContent: 'space-between' }}
    >
      {!_.isEmpty(customerList) ? (
        <>
          <LedgerHeader customerList={customerList} />
          <LedgerList />
        </>
      ) : (
        <LedgerEmptyElement
          customersList={customers}
          onAddCustomers={onAddCustomers}
        />
      )}
    </LinearGradientCard>
  );
};
