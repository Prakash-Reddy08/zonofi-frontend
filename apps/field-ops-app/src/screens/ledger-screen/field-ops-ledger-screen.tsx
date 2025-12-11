import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { LedgerView } from '@zonofi/mobile-web-common';
import { useLedgerList } from './use-ledger-list';
import {
  BottomModal,
  DateRangeSelector,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import moment from 'moment';
import { ReactComponent as CalendarIcon } from '@zonofi/svg-icons/calendar-icon.svg';

export const FieldOpsLedgerScreen = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const { resetRange } = useUrlDateRange();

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
    showCalendar,
    setShowCalendar,
    dateRangeSelection,
    setSelectedDateRange,
    handleSelect,
    applyNewDateRange,
  } = useLedgerList();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Ledger',
        subtitle: customerDetails?.customerName ?? '',
        rightIcons: [
          {
            icon: <CalendarIcon color="#ffffff" />,
            onPress: () => setShowCalendar(true),
          },
        ],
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
      <BottomModal
        isVisible={showCalendar}
        title="Date Selection"
        leftText="Close"
        onLeftAction={() => setShowCalendar(false)}
        rightText="Reset"
        onRightAction={() => {
          resetRange();
          setSelectedDateRange(null);
          setShowCalendar(false);
        }}
        children={
          <DateRangeSelector
            dateState={[
              {
                key: 'selection',
                startDate: moment(dateRangeSelection.startDate).toDate(),
                endDate: moment(dateRangeSelection.endDate).toDate(),
              },
            ]}
            onDateChange={handleSelect}
          />
        }
        showDivider
        bottomButton="Apply"
        onBottomAction={applyNewDateRange}
      />
    </ScreenWrapper>
  );
};
