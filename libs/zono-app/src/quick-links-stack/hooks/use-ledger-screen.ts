import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import {
  dispatch,
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  updateSelectedTransactionType,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';

import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { getSelectedFilterIds } from '../../smart-filter';
import { usePagination } from '../../helpers';
import {
  ScreenHeaderModalGroupRefObject,
  FilterSelectionItemOptions,
} from '@zonofi/zono-app';

interface UseLedgerScreenParams {
  screen?: 'thread';
  onLedgerListUpdate?: (list: PartyAccountBook[]) => void;

  /** Overrides for reuse (thread / send ledger) */
  externalDateRange?: {
    startDate: string;
    endDate: string;
  };
  inviteIdOverride?: string;
}

export const useLedgerScreen = ({
  screen,
  onLedgerListUpdate,
  externalDateRange,
  inviteIdOverride,
}: UseLedgerScreenParams = {}) => {
  /* ─────────────────── refs ─────────────────── */
  const headerModalRef = useRef<ScreenHeaderModalGroupRefObject>(null);
  const paymentModalRef = useRef<BottomSheetModal>(null);

  /* ─────────────────── UI state ─────────────────── */
  const [menuOptions, setMenuOptions] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  /* ─────────────────── global state ─────────────────── */
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER)
  );

  /* ─────────────────── effective inputs ─────────────────── */
  const effectiveDateRange = externalDateRange ?? appliedFilters?.dateRange;

  const effectiveInviteId = inviteIdOverride ?? selectedPrincipal?.inviteId;

  /* ─────────────────── pagination ─────────────────── */
  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();

  const [lastPageNo, setLastPageNo] = useState<number>();
  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  /* ─────────────────── APIs ─────────────────── */
  const [fetchLedger, ledgerResponse] = useGetCustomerLedgerMutation();

  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();

  const [fetchSummary, summaryResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  /* ─────────────────── derived values ─────────────────── */
  const sortField = appliedFilters?.sortFilter;

  /* ─────────────────── lifecycle cleanup ─────────────────── */
  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateSelectedTransactionType({ id: '', value: 'All' }));
      };
    }, [])
  );

  /* ─────────────────── header modal controls ─────────────────── */
  const headerModals = {
    showSearch: () => headerModalRef.current?.showSearchModal(),
    showFilter: () => headerModalRef.current?.showFilterModal(),
    showAppliedFilter: (f: FilterSelectionItemOptions) =>
      headerModalRef.current?.showAppliedFilterModal(f),
    showDownload: () => headerModalRef.current?.showDownloadModal(),
  };

  /* ─────────────────── summary fetch ─────────────────── */
  useEffect(() => {
    if (!effectiveDateRange || !effectiveInviteId) return;

    fetchSummary({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? workspaceId,
      inviteId: effectiveInviteId,
      startDate: moment(effectiveDateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(effectiveDateRange.endDate).format('YYYY-MM-DD'),
    });
  }, [effectiveDateRange, effectiveInviteId]);

  /* ─────────────────── ledger fetch ─────────────────── */
  useEffect(() => {
    if (!effectiveInviteId || !effectiveDateRange) return;

    const transactionTypeIds = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.LedgerTransaction
    );

    fetchLedger({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? workspaceId,
      inviteId: effectiveInviteId,
      startDate: moment(effectiveDateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(effectiveDateRange.endDate).format('YYYY-MM-DD'),
      filter: !isEmpty(transactionTypeIds)
        ? JSON.stringify({ transactionType: transactionTypeIds })
        : '',
      pageNo,
      pageSize: 20,
      sortBy: '',
      sortDirection: 'DESC',
    });
  }, [effectiveDateRange, effectiveInviteId, pageNo]);

  /* ─────────────────── month divider logic ─────────────────── */
  const addMonthDividers = (
    list: PartyAccountBook[],
    previous: PartyAccountBook[]
  ) => {
    let result = [...previous];
    let currentMonth = '';

    if (previous.length > 0) {
      const last = previous[previous.length - 1];
      currentMonth = moment(last?.transactionDate).format('MMMM YYYY');
    }

    list.forEach((item) => {
      const itemMonth = moment(item.transactionDate).format('MMMM YYYY');
      if (itemMonth !== currentMonth) {
        currentMonth = itemMonth;
        result.push({ type: 'month', month: currentMonth } as any);
      }
      result.push(item);
    });

    return result;
  };

  /* ─────────────────── ledger list processing ─────────────────── */
  useEffect(() => {
    if (
      config.loading ||
      config.paginatedLoading ||
      !ledgerResponse.data?.partyAccountBook
    )
      return;

    const currentPage = ledgerResponse.originalArgs?.pageNo;
    const incoming = ledgerResponse.data.partyAccountBook;

    setLedgerList((prev) => {
      if (currentPage === 1) {
        return screen === 'thread' ? addMonthDividers(incoming, []) : incoming;
      }

      if (currentPage !== lastPageNo) {
        return screen === 'thread'
          ? addMonthDividers(incoming, prev)
          : [...prev, ...incoming];
      }

      return prev;
    });

    setLastPageNo(Number(currentPage));
  }, [ledgerResponse, config]);

  /* ─────────────────── sorting ─────────────────── */
  useEffect(() => {
    if (!sortField?.field) return;

    const sorted = [...ledgerList];
    const sortMap: any = {
      date: (a: any, b: any) =>
        new Date(a.transactionDate).getTime() -
        new Date(b.transactionDate).getTime(),
      credited: (a: any, b: any) => b.creditAmount - a.creditAmount,
      debited: (a: any, b: any) => b.debitAmount - a.debitAmount,
      balance: (a: any, b: any) => a.balance - b.balance,
    };

    sorted.sort(sortMap[sortField.field]);
    if (sortField.direction === 'DESC') sorted.reverse();
    setLedgerList(sorted);
  }, [sortField]);

  /* ─────────────────── pagination helper ─────────────────── */
  useEffect(() => {
    paginate(ledgerResponse, ledgerResponse?.data?.partyAccountBook, () => {});
  }, [ledgerResponse]);

  /* reset pagination on any driving input change */
  useEffect(() => {
    resetPageNo();
  }, [appliedFilters, externalDateRange, inviteIdOverride]);

  /* ─────────────────── external callback ─────────────────── */
  useEffect(() => {
    onLedgerListUpdate?.(ledgerList);
  }, [ledgerList]);

  /* ─────────────────── pull to refresh ─────────────────── */
  const onRefresh = () => {
    setRefreshing(true);
    resetPageNo();
    setTimeout(() => setRefreshing(false), 2000);
  };

  /* ─────────────────── payment details ─────────────────── */
  const openPaymentDetails = (paymentId: string) => {
    if (!paymentId) return;
    paymentModalRef.current?.present();
    fetchPaymentDetails({
      paymentId,
      includeSettlement: true,
      workspaceId: selectedPrincipal?.workspaceId ?? '',
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
    });
  };

  /* ─────────────────── summary view-model ─────────────────── */
  const summaryVM = useMemo(() => {
    const d = summaryResponse.data;
    if (!d) return null;

    return {
      creditLimit: ledgerResponse?.data?.creditLimit ?? 0,
      openingBalance: d.openingBalance,
      closingBalance: d.closingBalance,
    };
  }, [summaryResponse.data, ledgerResponse?.data]);

  /* ─────────────────── exposed API ─────────────────── */
  return {
    /* refs */
    headerModalRef,
    paymentModalRef,

    /* header */
    headerModals,

    /* menu */
    menuOptions,
    setMenuOptions,

    /* summary */
    summaryVM,
    summaryLoading: summaryResponse.isLoading,

    /* ledger list */
    ledgerList,
    config,

    /* pagination */
    nextPage,

    /* refresh */
    refreshing,
    onRefresh,

    /* payments */
    openPaymentDetails,
    paymentDetailsResponse,

    /* misc */
    selectedPrincipal,
  };
};
