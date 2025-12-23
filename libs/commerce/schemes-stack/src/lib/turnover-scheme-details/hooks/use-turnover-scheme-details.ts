import { useMemo, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';

import { turnoverSchemeCustomerConfig } from '../configs/turnover-scheme-customers';
import { turnoverSchemeInvoicesConfig } from '../configs/turnover-scheme-invoices';

export type TurnOverSchemeSlab = {
  slabId: 'slab-1' | 'slab-2' | 'slab-3';
  slabName: string;
  reachAmount: number;
  rewardTitle: string;
};

export type TurnOverSchemeSummaryDetails = {
  schemeName: string;
  status: 'Active' | 'Expired' | 'Upcoming';
  schemeCode: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  kpis: {
    totalCustomers: number;
    totalInvoices: number;
    totalInvoicesAmount: number;
    ourProductsAmount: number;
    contributionSKUs: number;
    totalContributionAmount: number;
  };
  slabs: TurnOverSchemeSlab[];
};

export type TurnOverSchemeCustomer = {
  id: string;
  customerName: string;
  contactName: string;
  totalInvoices: number;
  invoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  slab: {
    slabName: string;
    slabTargetAmount: number;
  };
  actionLabel: 'View';
};

export type TurnOverSchemeInvoiceStatus =
  | 'Pending'
  | 'Pending (Duplicate)'
  | 'Approved'
  | 'Rejected';

export type TurnOverSchemeInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  status: TurnOverSchemeInvoiceStatus;
  seller: {
    name: string;
    contactName: string;
  };
  buyerName: string;
  invoicesAmount: number;
  orderedSKUs: number;
  contributionSKUs: number;
};

export type TurnoverSchemeDetailsTab = 'customers' | 'invoices';
export type TurnoverSchemeInvoiceFilter =
  | 'all'
  | 'pending'
  | 'approved'
  | 'rejected';

export const useTurnoverSchemeDetails = () => {
  const turnOverSchemeSummaryDetails: TurnOverSchemeSummaryDetails = {
    schemeName: 'Summer 20',
    status: 'Active',
    schemeCode: 'Scmo1',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    kpis: {
      totalCustomers: 16,
      totalInvoices: 12,
      totalInvoicesAmount: 200000,
      ourProductsAmount: 103343,
      contributionSKUs: 12,
      totalContributionAmount: 40000,
    },
    slabs: [
      {
        slabId: 'slab-1',
        slabName: 'Slab 1',
        reachAmount: 40000,
        rewardTitle: 'Apple TV',
      },
      {
        slabId: 'slab-2',
        slabName: 'Slab 2',
        reachAmount: 60000,
        rewardTitle: 'Samsung Washing Machine',
      },
      {
        slabId: 'slab-3',
        slabName: 'Slab 3',
        reachAmount: 100000,
        rewardTitle: 'Trip to Malaysia',
      },
    ],
  };

  const turnOverSchemeCustomers: TurnOverSchemeCustomer[] = [
    {
      id: 'cust-agra-chemicals',
      customerName: 'Agra Chemicals Pvt Ltd',
      contactName: 'Nisha Patel',
      totalInvoices: 4,
      invoicesAmount: 20000,
      contributionSKUs: 12,
      contributionAmount: 10000,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-haldirams-foods',
      customerName: 'Haldirams Foods Ltd',
      contactName: 'Saanvi Sharma',
      totalInvoices: 7,
      invoicesAmount: 70000,
      contributionSKUs: 5,
      contributionAmount: 25000,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-durables-india',
      customerName: 'Durables India Pvt Ltd',
      contactName: 'Atharv Reddy',
      totalInvoices: 11,
      invoicesAmount: 53415,
      contributionSKUs: 10,
      contributionAmount: 35183,
      slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-federal-mogul',
      customerName: 'Federal Mogul Goetze India Ltd',
      contactName: 'Phone',
      totalInvoices: 10,
      invoicesAmount: 32394,
      contributionSKUs: 7,
      contributionAmount: 13641,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-emami-agrotech',
      customerName: 'Emami Agrotech Ltd',
      contactName: 'Diya Singh',
      totalInvoices: 14,
      invoicesAmount: 50377,
      contributionSKUs: 20,
      contributionAmount: 21804,
      slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-kwality-limited',
      customerName: 'Kwality Limited',
      contactName: 'Meera Verma',
      totalInvoices: 16,
      invoicesAmount: 82562,
      contributionSKUs: 14,
      contributionAmount: 48265,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-jindal-stainless',
      customerName: 'Jindal Stainless Ltd',
      contactName: 'Aditi Nair',
      totalInvoices: 3,
      invoicesAmount: 80618,
      contributionSKUs: 15,
      contributionAmount: 60555,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
    {
      id: 'cust-orchid-pharma',
      customerName: 'Orchid Pharma Ltd',
      contactName: 'Sandeep Kumar',
      totalInvoices: 2,
      invoicesAmount: 17762,
      contributionSKUs: 3,
      contributionAmount: 9027,
      slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
      actionLabel: 'View',
    },
  ];

  const turnOverSchemeInvoices: TurnOverSchemeInvoice[] = [
    {
      id: 'inv-1',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Pending',
      seller: { name: 'Agra Chemicals Pvt Ltd', contactName: 'Nisha Patel' },
      buyerName: 'Vihaan Bhat',
      invoicesAmount: 20000,
      orderedSKUs: 25,
      contributionSKUs: 6,
    },
    {
      id: 'inv-2',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Rejected',
      seller: { name: 'Haldirams Foods Ltd', contactName: 'Saanvi Sharma' },
      buyerName: 'Aditya Iyer',
      invoicesAmount: 70000,
      orderedSKUs: 15,
      contributionSKUs: 1,
    },
    {
      id: 'inv-3',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Approved',
      seller: { name: 'Durables India Pvt Ltd', contactName: 'Atharv Reddy' },
      buyerName: 'Nisha Saxena',
      invoicesAmount: 53415,
      orderedSKUs: 7,
      contributionSKUs: 2,
    },
    {
      id: 'inv-4',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Approved',
      seller: { name: 'Federal Mogul Goetze India Ltd', contactName: 'Phone' },
      buyerName: 'Navya Sharma',
      invoicesAmount: 32394,
      orderedSKUs: 15,
      contributionSKUs: 1,
    },
    {
      id: 'inv-5',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Approved',
      seller: { name: 'Emami Agrotech Ltd', contactName: 'Diya Singh' },
      buyerName: 'Diya Menon',
      invoicesAmount: 50377,
      orderedSKUs: 9,
      contributionSKUs: 4,
    },
    {
      id: 'inv-6',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Pending (Duplicate)',
      seller: { name: 'Kwality Limited', contactName: 'Meera Verma' },
      buyerName: 'Tara Gupta',
      invoicesAmount: 82562,
      orderedSKUs: 16,
      contributionSKUs: 4,
    },
    {
      id: 'inv-7',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Approved',
      seller: { name: 'Jindal Stainless Ltd', contactName: 'Aditi Nair' },
      buyerName: 'Pari Nair',
      invoicesAmount: 80618,
      orderedSKUs: 8,
      contributionSKUs: 2,
    },
  ];

  const [selectedTab, setSelectedTab] =
    useState<TurnoverSchemeDetailsTab>('customers');
  const [invoiceFilter, setInvoiceFilter] =
    useState<TurnoverSchemeInvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const filteredInvoices = useMemo(() => {
    if (selectedTab !== 'invoices') return turnOverSchemeInvoices;
    switch (invoiceFilter) {
      case 'pending':
        return turnOverSchemeInvoices.filter((x) =>
          x.status.startsWith('Pending')
        );
      case 'approved':
        return turnOverSchemeInvoices.filter((x) => x.status === 'Approved');
      case 'rejected':
        return turnOverSchemeInvoices.filter((x) => x.status === 'Rejected');
      case 'all':
      default:
        return turnOverSchemeInvoices;
    }
  }, [invoiceFilter, selectedTab, turnOverSchemeInvoices]);

  const activeList =
    selectedTab === 'customers' ? turnOverSchemeCustomers : filteredInvoices;
  const totalCount = activeList.length;
  const lastPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageNo = Math.min(pageNo, lastPage);
  const startRecord = totalCount === 0 ? 0 : (safePageNo - 1) * pageSize + 1;
  const endRecord = Math.min(totalCount, safePageNo * pageSize);

  const paginatedList = useMemo(() => {
    const start = (safePageNo - 1) * pageSize;
    return activeList.slice(start, start + pageSize);
  }, [activeList, pageSize, safePageNo]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const handleTabChange = (tab: TurnoverSchemeDetailsTab) => {
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
  };

  const activeColumnConfig =
    selectedTab === 'customers'
      ? (turnoverSchemeCustomerConfig as any)
      : (turnoverSchemeInvoicesConfig as any);
  const columns = useReactTableCell(activeColumnConfig);

  const handleKeyEnter = () => {};

  const onClearSearch = () => {};

  return {
    turnOverSchemeSummaryDetails,
    turnOverSchemeCustomers,
    turnOverSchemeInvoices,
    // UI state + derived values (moved from component)
    selectedTab,
    handleTabChange,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    pageNo: safePageNo,
    setPageNo,
    pageSize,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    columns,
    handleKeyEnter,
    onClearSearch,
  };
};
