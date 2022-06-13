import { LinearBackgroundWrapper, ToastComponent } from '@zonofi/design-system';
import { ErrorVariants } from '@zonofi/helpers';
import { downloadRecieptOnWeb, Toast } from '@zonofi/store';
import { Receipt } from '@zonofi/vendor-stack';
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
