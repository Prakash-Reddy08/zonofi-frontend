import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { LedgerView } from '@zonofi/mobile-web-common';
import { useLedgerList } from './use-ledger-list';

export const FieldOpsLedgerScreen = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const {
    isEndOfList,
    isLedgerListLoading,
    isTrialBalanceSummaryLoading,
    lastItemRef,
    ledgerListData,
    onScroll,
    pageNo,
    trialBalanceSummary,
    creditLimit,
  } = useLedgerList();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Ledger',
        subtitle: customerDetails?.customerName ?? '',
      }}
      disableScroll
    >
      <LedgerView
        ledgerListData={ledgerListData}
        trialBalanceSummary={trialBalanceSummary}
        onScroll={onScroll}
        isEndOfList={isEndOfList}
        isLedgerListLoading={isLedgerListLoading}
        isTrialBalanceSummaryLoading={isTrialBalanceSummaryLoading}
        lastItemRef={lastItemRef}
        creditLimit={creditLimit}
      />
    </ScreenWrapper>
  );
};
