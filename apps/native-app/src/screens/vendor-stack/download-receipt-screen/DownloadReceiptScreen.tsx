import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { LinearBackgroundWrapper, ToastComponent } from '@zonofi/design-system';
import { Receipt } from '@zonofi/vendor-stack';
import { ErrorVariants } from '@zonofi/helpers';
import { Toast } from '@zonofi/store';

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
