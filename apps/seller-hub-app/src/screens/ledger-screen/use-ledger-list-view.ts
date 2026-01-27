import {
  getTextFromRange,
  handleDownload,
  SELLER_WEBAPP_ROUTES,
  SortDirection,
  usePaginatedList,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  useLazyGetCustomerLedgerQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
  getWorkspaceId,
  PartyAccountBook,
  DateRangeState,
  useLazyDownloadLedgerQuery,
  getExtraDetails,
  TransactionTypes,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export const useLedgerList = () => {
  const navigate = useNavigate();

  const { customerId } = useParams();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerDetails = useAppSelector(getExtraDetails);

  const [getLedgerListApi, getLedgerListResponse] =
    useLazyGetCustomerLedgerQuery();

  const [getTrialBalanceApi, getTrialBalanceRes] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  const [downloadLedgerApi, downloadLedgerResponse] =
    useLazyDownloadLedgerQuery();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateRange, setSelectedDateRange] =
    useState<DateRangeState | null>(null);
  const [ledgerPdfUrl, setLedgerPdfUrl] = useState<string>('');
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [appliedStatus, setAppliedStatus] = useState<
    keyof typeof TransactionTypes | 'all'
  >('all');

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setSelectedDateRange(newRange);
  };

  const fetchCustomerLedgerList = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      if (
        appliedDateRange?.startDate &&
        appliedDateRange?.endDate &&
        customerId
      )
        getLedgerListApi({
          sellerWorkspaceId: workspaceId,
          inviteId: customerId!,
          pageNo,
          pageSize,
          startDate: `${moment(
            appliedDateRange?.startDate,
            'DD/MM/YYYY'
          ).format('YYYY-MM-DD')}`,
          endDate: `${moment(appliedDateRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )}`,
          sortBy: 'createdDate',
          sortDirection: SortDirection.DESCENDING,
          ...(appliedStatus &&
            appliedStatus?.length > 0 &&
            appliedStatus !== 'all' && {
              filter: JSON.stringify({ erpTransactionType: [appliedStatus] }),
            }),
        });
    },
    [appliedDateRange, customerId, workspaceId, appliedStatus]
  );

  const {
    data: ledgerListData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
    resetAll,
  } = usePaginatedList<PartyAccountBook>({
    fetchDataApiCall: fetchCustomerLedgerList,
    apiResponseData:
      getLedgerListResponse?.data?.partyAccountBook ??
      ([] as PartyAccountBook[]),
    isLoading: getLedgerListResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      appliedStatus,
    ],
    isError: getLedgerListResponse.isError,
    paginationMeta: {
      startRecord: getLedgerListResponse?.data?.startRecord || 0,
      endRecord: getLedgerListResponse?.data?.endRecord || 0,
      totalCount: getLedgerListResponse?.data?.totalPartyAccountBook || 0,
    },
  });

  const applyNewDateRange = () => {
    if (selectedDateRange) {
      updateRange(selectedDateRange);
      setShowCalendar(false);
      resetAll();
    }
  };

  const onDownloadLedger = useCallback(() => {
    if (
      customerId &&
      pdfBlob &&
      pdfBlob.size > 0 &&
      ledgerPdfUrl &&
      ledgerPdfUrl.length > 0
    ) {
      handleDownload(
        pdfBlob,
        `${customerDetails?.customerName ?? 'customer'}_ledger_${moment(appliedDateRange.startDate).format('YYYY-MM-DD')}-${moment(appliedDateRange.endDate).format('YYYY-MM-DD')}.pdf`
      );
      navigate(
        SELLER_WEBAPP_ROUTES.PREVIEW_LEDGER_PDF.replace(
          ':customerId',
          customerId
        ),
        {
          state: {
            pdfUrl: ledgerPdfUrl,
            fileName: `${customerDetails?.customerName ?? 'customer'}_ledger_${moment(appliedDateRange.startDate).format('YYYY-MM-DD')}-${moment(appliedDateRange.endDate).format('YYYY-MM-DD')}.pdf`,
          },
        }
      );
    }
  }, [
    appliedDateRange?.startDate?.toString(),
    appliedDateRange?.endDate?.toString(),
    customerId,
    workspaceId,
    pdfBlob,
    ledgerPdfUrl,
  ]);

  const chips = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
      {
        items: [
          { id: 'all', value: 'All', selected: appliedStatus === 'all' },
          ...(getLedgerListResponse?.data?.erpTransactionTypes?.map(
            (ledgerFilters) => ({
              id: ledgerFilters.type,
              value: ledgerFilters.name ?? TransactionTypes[ledgerFilters.type],
              selected: appliedStatus === ledgerFilters.type,
            })
          ) ?? []),
        ],
        onItemPress: ({ id }: { id: keyof typeof TransactionTypes | 'all' }) =>
          setAppliedStatus(id),
      },
    ],
    [appliedDateRange, getLedgerListResponse, appliedStatus]
  );

  useEffect(() => {
    if (
      appliedDateRange?.startDate &&
      appliedDateRange?.endDate &&
      customerId
    ) {
      getTrialBalanceApi({
        sellerWorkspaceId: workspaceId,
        inviteId: customerId,
        startDate: `${moment(appliedDateRange?.startDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(appliedDateRange?.endDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
      });
    }
  }, [
    customerId,
    workspaceId,
    appliedDateRange?.startDate.toString(),
    appliedDateRange?.endDate.toString(),
  ]);

  useEffect(() => {
    if (customerId) {
      downloadLedgerApi({
        sellerWorkspaceId: workspaceId,
        inviteId: customerId,
        startDate: `${moment(appliedDateRange?.startDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(appliedDateRange?.endDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
        filter: '',
        pageNo: 1,
        pageSize: 20,
        searchKey: '',
        downloadContentType: 'pdf',
      })?.then((pdfBlob) => {
        if (pdfBlob?.data) {
          const blob = new Blob([pdfBlob?.data], {
            type: 'application/pdf',
          });
          setPdfBlob(blob);
          const file = new File(
            [blob],
            `ledger_${customerDetails?.customerName?.replace(/\s+/g, '_')}_${moment().format('YYYY-MM-DD')}.pdf`,
            {
              type: 'application/pdf',
              lastModified: Date.now(),
            }
          );
          setPdfFile(file);
          const url = URL.createObjectURL(blob);
          setLedgerPdfUrl(url);
        }
      });
    }
  }, [customerId]);

  return {
    trialBalanceSummary: getTrialBalanceRes.data,
    isTrialBalanceSummaryLoading: getTrialBalanceRes.isLoading,
    ledgerListData,
    onScroll,
    lastItemRef,
    isEndOfList,
    isLedgerListLoading: isPageLoading,
    pageNo,
    creditLimit: getLedgerListResponse?.data?.creditLimit || 0,
    dateRangeSelection: selectedDateRange ?? appliedDateRange,
    showCalendar,
    setShowCalendar,
    setSelectedDateRange,
    handleSelect,
    applyNewDateRange,
    onDownloadLedger,
    pdfUrl: ledgerPdfUrl,
    downloadLedgerResponse,
    pdfBlob,
    pdfFile,
    chips,
  };
};
