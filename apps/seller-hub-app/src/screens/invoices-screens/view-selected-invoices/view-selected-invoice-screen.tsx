import React from 'react';
import { ScreenWrapper } from '../../../layout';
import { ViewSelectedInvoices } from '@zonofi/seller-hub';
import {
  dispatch,
  clearSelectedItemsMap,
  clearSelectedItemIds,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

export const ViewSelectedInvoicesScreen: React.FC = () => {
  const navigate = useNavigate();
  const onContinuePress = () => {};
  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Selected Invoices',
          onLeftPress: () => {
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            navigate(-1);
          },
        }}
      >
        <ViewSelectedInvoices
          onButtonPress={onContinuePress}
          bottonText={'Continue'}
        />
      </ScreenWrapper>
    </>
  );
};
