import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { CFA_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export type TurnOverCustomerListItem = {
  id: string;
  customerName: string;
  contactName: string;
  totalInvoices: number;
  totalInvoicesAmount: number;
  schemeSKUs: number;
  contributionAmount: number;
  appliedSchemes: number;
};

const DUMMY_TURNOVER_CUSTOMERS: TurnOverCustomerListItem[] = [
  {
    id: 'agra-chemicals',
    customerName: 'Agra Chemicals Pvt Ltd',
    contactName: 'Nisha Patel',
    totalInvoices: 1,
    totalInvoicesAmount: 97875,
    schemeSKUs: 13,
    contributionAmount: 10890,
    appliedSchemes: 2,
  },
  {
    id: 'haldirams-foods',
    customerName: 'Haldirams Foods Ltd',
    contactName: 'Saanvi Sharma',
    totalInvoices: 2,
    totalInvoicesAmount: 26089,
    schemeSKUs: 7,
    contributionAmount: 13101,
    appliedSchemes: 14,
  },
  {
    id: 'durables-india',
    customerName: 'Durables India Pvt Ltd',
    contactName: 'Atharv Reddy',
    totalInvoices: 10,
    totalInvoicesAmount: 79627,
    schemeSKUs: 2,
    contributionAmount: 38976,
    appliedSchemes: 14,
  },
  {
    id: 'federal-mogul-goetze',
    customerName: 'Federal Mogul Goetze India Ltd',
    contactName: 'Phone',
    totalInvoices: 10,
    totalInvoicesAmount: 41500,
    schemeSKUs: 12,
    contributionAmount: 8852,
    appliedSchemes: 17,
  },
  {
    id: 'emami-agrotech',
    customerName: 'Emami Agrotech Ltd',
    contactName: 'Diya Singh',
    totalInvoices: 10,
    totalInvoicesAmount: 52501,
    schemeSKUs: 8,
    contributionAmount: 21285,
    appliedSchemes: 9,
  },
  {
    id: 'kwality-limited',
    customerName: 'Kwality Limited',
    contactName: 'Meera Verma',
    totalInvoices: 3,
    totalInvoicesAmount: 28197,
    schemeSKUs: 4,
    contributionAmount: 6547,
    appliedSchemes: 9,
  },
  {
    id: 'jindal-stainless',
    customerName: 'Jindal Stainless Ltd',
    contactName: 'Aditi Nair',
    totalInvoices: 3,
    totalInvoicesAmount: 53941,
    schemeSKUs: 27,
    contributionAmount: 34421,
    appliedSchemes: 4,
  },
  {
    id: 'orchid-pharma',
    customerName: 'Orchid Pharma Ltd',
    contactName: 'Atharv Singh',
    totalInvoices: 3,
    totalInvoicesAmount: 34785,
    schemeSKUs: 18,
    contributionAmount: 15433,
    appliedSchemes: 7,
  },
  {
    id: 'alkem-labs',
    customerName: 'Alkem Laboratories Ltd',
    contactName: 'Vihaan Singh',
    totalInvoices: 3,
    totalInvoicesAmount: 29678,
    schemeSKUs: 9,
    contributionAmount: 9102,
    appliedSchemes: 6,
  },
  {
    id: 'itc-limited',
    customerName: 'ITC Limited',
    contactName: 'Tara Patel',
    totalInvoices: 3,
    totalInvoicesAmount: 61264,
    schemeSKUs: 4,
    contributionAmount: 31211,
    appliedSchemes: 12,
  },
  {
    id: 'britannia-industries',
    customerName: 'Britannia Industries',
    contactName: 'Vivaan Nair',
    totalInvoices: 3,
    totalInvoicesAmount: 55020,
    schemeSKUs: 15,
    contributionAmount: 7754,
    appliedSchemes: 9,
  },
];

export const useTurnoverCustomers = () => {
  // CustomHeader uses a shared search key; we “apply” it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const [appliedSearch, setAppliedSearch] = useState('');

  const navigate = useNavigate();

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
    if (!q) return DUMMY_TURNOVER_CUSTOMERS;

    return DUMMY_TURNOVER_CUSTOMERS.filter((x) => {
      return (
        x.customerName.toLowerCase().includes(q) ||
        x.contactName.toLowerCase().includes(q)
      );
    });
  }, [appliedSearch]);

  const totalCount = filteredList.length;
  const startRecord = 1;
  const endRecord = 10;

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const onViewCustomer = (_customerId: string) => {
    navigate(
      CFA_COMMERCE_ROUTES_VARIABLES.TURNOVER_CUSTOMERS_DETAILS(_customerId)
    );
  };

  return {
    // raw list (no JSX)
    customers: DUMMY_TURNOVER_CUSTOMERS,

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
    isSearchEntered: Boolean(appliedSearch),
    onViewCustomer,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
  };
};
