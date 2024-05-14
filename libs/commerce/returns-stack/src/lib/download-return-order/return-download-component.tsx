import React from 'react';
import { TouchableOpacity } from 'react-native';
import DownloadButton from '../../../../common/src/lib/download-button/download-button';
import { downloadReturnOrder } from './download-return-order';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

export const ReturnOrderDownLoadComponent = ({
  returnOrderId,
  customerId,
  fileName,
  status,
  batchCount,
}: {
  returnOrderId: string;
  customerId: string;
  fileName: string;
  status: string;
  batchCount: number;
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const userType = useGetLoggedInUserType();

  const disableDownload =
    (userType === 'principal' && status === 'SUBMITTED') ||
    (userType === 'distributor' && status === 'DRAFT') ||
    !batchCount;

  return (
    <TouchableOpacity
      style={{ opacity: disableDownload ? 0.3 : 1 }}
      disabled={disableDownload}
    >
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
