import {
  getSearchKey,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyGetTurnoverInvoicesQuery } from '@zonofi/graph-ql-store';

export type TurnOverPendingInvoiceStatus =
  | 'Product Not Found'
  | 'Parsing Failed'
  | 'Duplicate Invoice'
  | 'Buyer Not Found'
  | 'Distributor/CFA Not Found';

export type TurnOverPendingInvoiceListItem = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  submittedByName: string;
  submittedOn: string;
  status: TurnOverPendingInvoiceStatus;
  distributorName: string;
  distributorContactName: string;
  buyerName: string;
  invoiceSkus: number;
  invoiceAmount: number;
};

const DUMMY_TURNOVER_PENDING_INVOICES: TurnOverPendingInvoiceListItem[] = [
  {
    id: 'inv-001-agra',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Agra Chemicals Pvt Ltd',
    submittedOn: '19/08/25',
    status: 'Product Not Found',
    distributorName: 'Agra Chemicals Pvt Ltd',
    distributorContactName: 'Nisha Patel',
    buyerName: 'Reyansh Patel',
    invoiceSkus: 26,
    invoiceAmount: 83800,
  },
  {
    id: 'inv-001-rehan',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Rehan Singh',
    submittedOn: '19/08/25',
    status: 'Parsing Failed',
    distributorName: 'Haldirams Foods Ltd',
    distributorContactName: 'Saanvi Sharma',
    buyerName: 'Pari Khan',
    invoiceSkus: 9,
    invoiceAmount: 82900,
  },
];

export const useTurnoverPendingInvoices = () => {
  // CustomHeader uses a shared search key; we “apply” it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getTurnoverInvoices, getTurnoverInvoicesResponse] =
    useLazyGetTurnoverInvoicesQuery();

  const invoices = getTurnoverInvoicesResponse?.data;

  console.log('invoices', invoices);

  const fetchPendingInvoices = (searchText?: string) => {
    getTurnoverInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          id: true,
          turnoverinvoice_lines: {
            id: true,
            invoice_number: true,
          },
          ...(searchText
            ? {
                __args: {
                  where: {
                    invoice_number: {
                      _ilike: `%${searchText}%`,
                    },
                    submittedby: { _ilike: `%${searchText}%` },
                  },
                },
              }
            : {}),
          __args: {
            limit: pageSize,
            offset: pageNo,
          },
        },
      },
    });
  };

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  const handleKeyEnter = () => {
    fetchPendingInvoices(searchText.trim());
    setAppliedSearch(searchText.trim());
    setPageNo(1);
  };

  const onClearSearch = () => {
    setAppliedSearch('');
    setPageNo(1);
  };

  useEffect(() => {
    fetchPendingInvoices();
  }, [pageNo, pageSize]);

  const filteredList = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return DUMMY_TURNOVER_PENDING_INVOICES;

    return DUMMY_TURNOVER_PENDING_INVOICES.filter((x) => {
      return (
        x.invoiceNumber.toLowerCase().includes(q) ||
        x.submittedByName.toLowerCase().includes(q) ||
        x.status.toLowerCase().includes(q) ||
        x.distributorName.toLowerCase().includes(q) ||
        x.distributorContactName.toLowerCase().includes(q) ||
        x.buyerName.toLowerCase().includes(q)
      );
    });
  }, [appliedSearch]);

  const totalCount = filteredList.length;

  const startRecord = 0;
  const endRecord = 10;

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  return {
    // table list (no JSX)
    invoices: DUMMY_TURNOVER_PENDING_INVOICES,
    // search + pagination (for CustomHeader)
    handleKeyEnter,
    onClearSearch,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    navigate,
    isSearchEntered: Boolean(appliedSearch),
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
  };
};
