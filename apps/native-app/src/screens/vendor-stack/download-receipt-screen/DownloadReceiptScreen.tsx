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

  const [toast, setToast] = useState<Toast>({
    message: '',
    type: ErrorVariants.SUCCESS,
    canDisplay: false,
    responseStatus: '',
  });
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt paymentId={route.params.paymentId} setToast ={setToast} />
      </ScrollView>
      {
        <ToastComponent
          bodyText={toast?.message}
          headerText={toast.responseStatus}
          dismiss={() => {
            setToast((toast) => ({
              ...toast,
              canDisplay: false,
            }));
          }}
          trigger={toast.canDisplay}
          variant={toast.type}
        />
      }
    </LinearBackgroundWrapper>
  );
};
