import * as React from 'react';
import { CreditsMetrics } from './CreditsMetrics/CreditsMetrics';
import { CreditsTable } from './CreditsTable/CreditsTable';
import { getWorkspaceId, useAppSelector, useLazyGetBillingSummaryQuery } from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import moment from 'moment';
interface ICreditsProps {
  setIsTopUpModalOpen: (val: boolean) => void;
}

export const Credits: React.FunctionComponent<ICreditsProps> = (props) => {
  const {setIsTopUpModalOpen} = props;
  const [getBillingSummary, billingSummary] = useLazyGetBillingSummaryQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    getBillingSummary({
      params: {
        sellerWorkspaceId: sellerWorkspaceId,
      },
      body: {
        filters: {
          "startDate": moment().subtract(1, 'month').format('YYYY-MM-DD'),
        "endDate": moment().format('YYYY-MM-DD')
        },
      },
    });
  }, []);
  return <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%'}}>
  <CreditsMetrics setIsTopUpModalOpen={setIsTopUpModalOpen} billingSummary={billingSummary?.data} />
  <CreditsTable billingSummary={billingSummary?.data} />
   </div> ;
};

