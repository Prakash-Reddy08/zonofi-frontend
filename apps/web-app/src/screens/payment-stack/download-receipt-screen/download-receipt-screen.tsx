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

  const [toast, setToast] = useState<Toast>({
    message: '',
    type: ErrorVariants.SUCCESS,
    canDisplay: false,
    responseStatus: '',
  });

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt paymentId={paymentId ? paymentId : ''} setToast={setToast} />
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
