import React from 'react';
import { TouchableOpacity } from 'react-native';
import DownloadButton from '../download-button/download-button';
import { downloadReturnOrder } from './download-return-order';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const ReturnOrderDownLoadComponent = ({
  returnOrderId,
  customerId,
  fileName,
}: {
  returnOrderId: string;
  customerId: string;
  fileName: string;
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  return (
    <TouchableOpacity>
      <DownloadButton
        summaryText={'Return Summary'}
        invoices={[]}
        fromTable={true}
        onSubmit={() => {
          downloadReturnOrder({
            workspaceId: selectedPrincipal?.sellerId,
            returnOrderId: returnOrderId,
            customerId: selectedPrincipal.inviteId || customerId,
            fileName,
          });
        }}
        id={0}
      />
    </TouchableOpacity>
  );
};
