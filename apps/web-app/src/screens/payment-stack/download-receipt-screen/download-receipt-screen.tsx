import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { downloadRecieptOnWeb } from '@zonofi/zono-money-store';
import { Receipt } from '@zonofi/zono-money-vendor-stack';
import React from 'react';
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
