import {
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useGrowCustomerDetailsLedger = ({
  customerData,
}: {
  customerData: CustomerSearchResponse;
}) => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchLedgerSummaryAPI, fetchLedgerSummaryAPIResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  const isLoadingLedger = useMemo(
    () =>
      fetchLedgerSummaryAPIResponse?.isLoading ||
      fetchLedgerSummaryAPIResponse?.isFetching,
    [fetchLedgerSummaryAPIResponse]
  );

  const infoMap = useMemo(
    () => [
      {
        name: 'name',
        label: 'Contact Name',
        value: customerData?.name || '-',
        disable: false,
      },
      {
        name: 'phone',
        label: 'Phone No.',
        value:
          (customerData?.invite?.phone &&
            `+91 ${customerData?.invite?.phone?.slice(3)}`) ||
          '-',
        disable: true,
      },
      {
        name: 'email',
        label: 'Email ID',
        value: customerData?.email || '-',
        disable: false,
      },
    ],
    [customerData]
  );

  const ledgerMap = useMemo(() => {
    return {
      credit: customerData?.grossCreditLimit,
      openingBal: fetchLedgerSummaryAPIResponse?.data?.openingBalance,
      outStandingBalance: fetchLedgerSummaryAPIResponse?.data?.netBalance,
    };
  }, []);

  useEffect(() => {
    fetchLedgerSummaryAPI({
      inviteId: customerId || '',
      startDate: '',
      endDate: '',
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  return { ledgerMap, infoMap, isLoadingLedger };
};
