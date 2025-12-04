import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { LedgerView } from '@zonofi/mobile-web-common';

export const FieldOpsLedgerScreen = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Ledger',
        subtitle: customerDetails?.customerName ?? '',
      }}
      disableScroll
    >
      <LedgerView />
    </ScreenWrapper>
  );
};
