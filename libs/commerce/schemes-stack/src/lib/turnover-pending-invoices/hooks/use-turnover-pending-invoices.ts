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
  | 'Pending'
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

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  const handleKeyEnter = () => {
    setAppliedSearch(searchText.trim());
    setPageNo(1);
  };

  const onClearSearch = () => {
    setAppliedSearch('');
    setPageNo(1);
  };

  useEffect(() => {
    getTurnoverInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          turnoverinvoice_lines_aggregate: {
            aggregate: {
              count: true,
            },
          },
          status: true,
          sellername: true,
          invoice_number: true,
          id: true,
          invoice_amount: true,
          invoice_date: true,
          submittedby: true,
          // cfa: true,
          buyername: true,
          created_at: true,
          customerId: true,
          updated_at: true,
          __args: {
            where: {
              status: { _eq: 'Pending' },
              ...(searchText
                ? {
                    invoice_number: {
                      _ilike: `%${searchText}%`,
                    },
                    submittedby: {
                      _ilike: `%${searchText}%`,
                    },
                    buyername: {
                      _ilike: `%${searchText}%`,
                    },
                  }
                : {}),
            },
            order_by: [{ created_at: 'desc' }],
            limit: pageSize,
            offset: (pageNo - 1) * pageSize,
          },
        },
        turnoverinvoice_aggregate: {
          aggregate: {
            count: true,
          },
        },
      },
    });
  }, [pageNo, pageSize]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const invoices: TurnOverPendingInvoiceListItem[] = useMemo(() => {
    return (getTurnoverInvoicesResponse?.data?.data?.turnoverinvoice || []).map(
      (inv) => {
        const skuCount =
          inv.turnoverinvoice_lines_aggregate?.aggregate?.count ?? 0;
        const invoiceAmount =
          typeof inv.invoice_amount === 'number'
            ? inv.invoice_amount
            : Number(inv.invoice_amount);

        return {
          id: inv.id,
          invoiceNumber: inv.invoice_number,
          invoiceDate: inv.invoice_date
            ? moment(inv.invoice_date).format('DD/MM/YYYY')
            : '-',
          submittedByName: inv.sellername || inv.submittedby,
          submittedOn: inv.created_at
            ? moment(inv.created_at).format('DD/MM/YY')
            : '-',
          status: (inv.status as TurnOverPendingInvoiceStatus) || 'Pending',
          distributorName: inv.sellername,
          distributorContactName: inv.submittedby,
          buyerName: inv.buyername,
          invoiceSkus: skuCount,
          invoiceAmount: Number.isFinite(invoiceAmount) ? invoiceAmount : 0,
        };
      }
    );
  }, [getTurnoverInvoicesResponse]);

  const totalCount =
    getTurnoverInvoicesResponse?.data?.data?.turnoverinvoice_aggregate
      ?.aggregate?.count ?? invoices.length;

  const startRecord = totalCount === 0 ? 0 : (pageNo - 1) * pageSize + 1;
  const endRecord =
    totalCount === 0
      ? 0
      : Math.min(startRecord + invoices.length - 1, totalCount);

  console.log('invoices', invoices);

  return {
    // table list (no JSX)
    invoices,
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
    isLoading: Boolean(getTurnoverInvoicesResponse?.isLoading),
    isError: Boolean(getTurnoverInvoicesResponse?.isError),
  };
};
