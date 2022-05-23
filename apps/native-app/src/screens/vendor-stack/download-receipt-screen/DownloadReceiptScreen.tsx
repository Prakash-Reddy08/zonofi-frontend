import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { Receipt } from '@zonofi/vendor-stack';

export const DownloadReceiptScreen: React.FC<
  VendorStackNavProps<'DownloadReceiptScreen'>
> = ({ navigation, route }) => {
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt paymentId={route.params.paymentId} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
