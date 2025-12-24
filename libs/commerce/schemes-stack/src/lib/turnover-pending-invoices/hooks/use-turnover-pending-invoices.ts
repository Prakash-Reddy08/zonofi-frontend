import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
  {
    id: 'inv-001-amrit',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Amrit Pal',
    submittedOn: '19/08/25',
    status: 'Duplicate Invoice',
    distributorName: 'Durables India Pvt Ltd',
    distributorContactName: 'Atharv Reddy',
    buyerName: 'Meera Bhat',
    invoiceSkus: 8,
    invoiceAmount: 92100,
  },
  {
    id: 'inv-001-federal',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Federal Mogul Goetze India Ltd',
    submittedOn: '19/08/25',
    status: 'Parsing Failed',
    distributorName: 'Federal Mogul Goetze India Ltd',
    distributorContactName: 'Phone',
    buyerName: 'Saanvi Chopra',
    invoiceSkus: 14,
    invoiceAmount: 88500,
  },
  {
    id: 'inv-001-santosh',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Santosh K',
    submittedOn: '19/08/25',
    status: 'Buyer Not Found',
    distributorName: 'Emami Agrotech Ltd',
    distributorContactName: 'Diya Singh',
    buyerName: 'Pari Malhotra',
    invoiceSkus: 28,
    invoiceAmount: 90300,
  },
  {
    id: 'inv-001-chaitanya',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Chaitanya',
    submittedOn: '19/08/25',
    status: 'Duplicate Invoice',
    distributorName: 'Kwality Limited',
    distributorContactName: 'Meera Verma',
    buyerName: 'Om Nair',
    invoiceSkus: 13,
    invoiceAmount: 93100,
  },
  {
    id: 'inv-001-jindal',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Jindal Stainless Ltd',
    submittedOn: '19/08/25',
    status: 'Product Not Found',
    distributorName: 'Jindal Stainless Ltd',
    distributorContactName: 'Aditi Nair',
    buyerName: 'Radhika Basu',
    invoiceSkus: 15,
    invoiceAmount: 95000,
  },
  {
    id: 'inv-001-abc',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'ABC Suppliers',
    submittedOn: '19/08/25',
    status: 'Distributor/CFA Not Found',
    distributorName: 'Orchid Pharma Ltd',
    distributorContactName: 'Atharv Singh',
    buyerName: 'Navya Mehta',
    invoiceSkus: 7,
    invoiceAmount: 95800,
  },
  {
    id: 'inv-001-alkem',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Alkem Laboratories Ltd',
    submittedOn: '19/08/25',
    status: 'Duplicate Invoice',
    distributorName: 'Alkem Laboratories Ltd',
    distributorContactName: 'Vihaan Singh',
    buyerName: 'Ishaan Reddy',
    invoiceSkus: 12,
    invoiceAmount: 56000,
  },
  {
    id: 'inv-001-rehan-2',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Rehan Singh',
    submittedOn: '19/08/25',
    status: 'Product Not Found',
    distributorName: 'ITC Limited',
    distributorContactName: 'Tara Patel',
    buyerName: 'Ira Khan',
    invoiceSkus: 19,
    invoiceAmount: 49500,
  },
  {
    id: 'inv-001-britannia',
    invoiceNumber: 'INV001',
    invoiceDate: '10/11/2025',
    submittedByName: 'Britannia Industries',
    submittedOn: '19/08/25',
    status: 'Duplicate Invoice',
    distributorName: 'Britannia Industries',
    distributorContactName: 'Vivaan Nair',
    buyerName: 'Kabir Patel',
    invoiceSkus: 27,
    invoiceAmount: 39700,
  },
];

export const useTurnoverPendingInvoices = () => {
  // CustomHeader uses a shared search key; we “apply” it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const navigate = useNavigate();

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
    // If user clears the input, also clear applied search.
    if (!searchText?.trim()) {
      setAppliedSearch('');
      setPageNo(1);
    }
  }, [searchText]);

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
