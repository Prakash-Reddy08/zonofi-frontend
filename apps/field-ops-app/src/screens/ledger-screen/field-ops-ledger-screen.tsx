import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { LedgerView } from '@zonofi/mobile-web-common';
import { useLedgerList } from './use-ledger-list';
import {
  BottomModal,
  ChipFilters,
  ChipFilterSection,
  DateRangeSelector,
  handleShareV2,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import moment from 'moment';
import { ReactComponent as CalendarIcon } from '@zonofi/svg-icons/calendar-icon.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';
import './field-ops-ledger-screen.scss';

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
    trialBalanceSummary,
    creditLimit,
    showCalendar,
    setShowCalendar,
    dateRangeSelection,
    setSelectedDateRange,
    handleSelect,
    applyNewDateRange,
    onDownloadLedger,
    chips,
    pdfFile,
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
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {
              onDownloadLedger();
            },
          },
          {
            icon: <ShareIcon color="#ffffff" />,
            onPress: () => {
              if (pdfFile) {
                handleShareV2(pdfFile, () => {
                  console.log('Post-share callbacks...');
                });
              }
            },
          },
        ],
      }}
      disableScroll
    >
      <div className="ledger-screen">
        {chips && (
          <ChipFilters
            sections={chips as ChipFilterSection[]}
            chipFilterStyles={{
              alignSelf: 'flex-start',
              width: '100%',
              position: 'sticky',
              top: '0',
              left: '0',
            }}
          />
        )}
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
      </div>
    </ScreenWrapper>
  );
};
