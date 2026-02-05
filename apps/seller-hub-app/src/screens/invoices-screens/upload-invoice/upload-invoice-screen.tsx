import React from 'react';
import { ScreenWrapper } from '../../layout';
import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import './upload-invoice-screen.scss';

export const UplaodInvoiceScreen: React.FC = () => {
  const { customerId = '' } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Upload Invoice',
        subtitle: customerDetails?.customerName || '',
      }}
    >
      <></>
    </ScreenWrapper>
  );
};
