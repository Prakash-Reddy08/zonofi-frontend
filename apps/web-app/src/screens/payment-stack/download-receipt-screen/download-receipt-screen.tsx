import {
  LinearBackgroundWrapper,
  ToastComponent,
} from '@zonofi/zono-money-design-system';
import { ErrorVariants } from '@zonofi/zono-money-helpers';
import { downloadRecieptOnWeb, Toast } from '@zonofi/zono-money-store';
import { Receipt } from '@zonofi/zono-money-vendor-stack';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { useParams } from 'react-router-dom';

export const DownloadReceiptScreen: React.FC = () => {
  const params = useParams();
  const { paymentId } = params;

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt
          paymentId={paymentId ? paymentId : ''}
          downloadReciept={downloadRecieptOnWeb}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
