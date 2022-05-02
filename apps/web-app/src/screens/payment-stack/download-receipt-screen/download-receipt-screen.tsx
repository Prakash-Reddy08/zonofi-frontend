import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { Receipt } from '@zonofi/vendor-stack';
import React from 'react';
import { ScrollView } from 'react-native';

export const DownloadReceiptScreen: React.FC = () => {
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt paymentId={'03121b73-567e-4eae-ad68-948c140e7bb1'} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
