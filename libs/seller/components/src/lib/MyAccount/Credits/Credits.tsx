import * as React from 'react';
import { CreditsMetrics } from './CreditsMetrics/CreditsMetrics';
import { CreditsTable } from './CreditsTable/CreditsTable';
import { getWorkspaceId, useAppSelector, useLazyGetBillingSummaryQuery } from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
interface ICreditsProps {
}

export const Credits: React.FunctionComponent<ICreditsProps> = (props) => {
  const [getBillingSummary, billingSummary] = useLazyGetBillingSummaryQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    getBillingSummary({
      params: {
        sellerWorkspaceId: sellerWorkspaceId,
      },
      body: {
        filters: {
          "startDate":"2025-04-01",
        "endDate":"2025-05-08"
        },
      },
    });
  }, []);
  return <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%'}}>
  <CreditsMetrics billingSummary={billingSummary?.data} />
  <CreditsTable billingSummary={billingSummary?.data} />
   </div> ;
};

