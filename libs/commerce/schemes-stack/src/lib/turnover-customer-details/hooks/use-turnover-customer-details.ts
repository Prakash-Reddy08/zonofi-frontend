import { useMemo, useState } from 'react';

export type TurnOverCustomerDetailsSummary = {
  customerName: string;
  contactName: string;
  customerCode: string;
  kpis: {
    totalSchemes: number;
    totalInvoices: number;
    totalInvoicesAmount: number;
    ourProductsAmount: number;
    contributionSKUs: number;
    contributionAmount: number;
  };
};

export type TurnOverCustomerSchemeStatus = 'Active' | 'Expired' | 'Upcoming';

export type TurnOverCustomerScheme = {
  id: string;
  schemeName: string;
  schemeCode: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  status: TurnOverCustomerSchemeStatus;
  totalInvoices: number;
  totalInvoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  slab: {
    slabName: 'Slab 1' | 'Slab 2' | 'Slab 3';
    slabTargetAmount: number;
  };
  actionLabel: 'View';
};

export type TurnOverCustomerInvoiceStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'Duplicate';

export type TurnOverCustomerInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  status: TurnOverCustomerInvoiceStatus;
  appliedScheme: {
    schemeName: string;
    schemeCode: string;
    status: TurnOverCustomerSchemeStatus;
  };
  invoiceSKUs: number;
  invoiceAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  submittedBy: {
    name: string;
    date: string;
  };
};

export type TurnoverCustomerDetailsTab = 'schemes' | 'invoices';
export type TurnoverCustomerInvoiceFilter =
  | 'all'
  | 'pending'
  | 'approved'
  | 'rejected';

const SCHEMES: Array<
  Pick<
    TurnOverCustomerScheme,
    | 'schemeName'
    | 'schemeCode'
    | 'startDate'
    | 'endDate'
    | 'durationLabel'
    | 'status'
    | 'totalInvoices'
    | 'totalInvoicesAmount'
    | 'contributionSKUs'
    | 'contributionAmount'
    | 'slab'
  >
> = [
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Expired',
    totalInvoices: 1,
    totalInvoicesAmount: 97875,
    contributionSKUs: 13,
    contributionAmount: 10890,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Expired',
    totalInvoices: 2,
    totalInvoicesAmount: 26089,
    contributionSKUs: 7,
    contributionAmount: 13101,
    slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Expired',
    totalInvoices: 10,
    totalInvoicesAmount: 79627,
    contributionSKUs: 2,
    contributionAmount: 38976,
    slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 10,
    totalInvoicesAmount: 41500,
    contributionSKUs: 12,
    contributionAmount: 8852,
    slab: { slabName: 'Slab 3', slabTargetAmount: 100000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 10,
    totalInvoicesAmount: 52501,
    contributionSKUs: 8,
    contributionAmount: 21285,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 28197,
    contributionSKUs: 4,
    contributionAmount: 6547,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 53941,
    contributionSKUs: 27,
    contributionAmount: 34421,
    slab: { slabName: 'Slab 3', slabTargetAmount: 100000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 34785,
    contributionSKUs: 18,
    contributionAmount: 15433,
    slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 29678,
    contributionSKUs: 9,
    contributionAmount: 9102,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 61264,
    contributionSKUs: 4,
    contributionAmount: 31211,
    slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 3,
    totalInvoicesAmount: 55020,
    contributionSKUs: 15,
    contributionAmount: 7754,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Expired',
    totalInvoices: 5,
    totalInvoicesAmount: 43110,
    contributionSKUs: 6,
    contributionAmount: 12004,
    slab: { slabName: 'Slab 3', slabTargetAmount: 100000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 6,
    totalInvoicesAmount: 38211,
    contributionSKUs: 10,
    contributionAmount: 15692,
    slab: { slabName: 'Slab 2', slabTargetAmount: 60000 },
  },
  {
    schemeName: 'SUMMER 20',
    schemeCode: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    durationLabel: '(30 days)',
    status: 'Active',
    totalInvoices: 4,
    totalInvoicesAmount: 29841,
    contributionSKUs: 9,
    contributionAmount: 12554,
    slab: { slabName: 'Slab 1', slabTargetAmount: 40000 },
  },
];

const SUBMITTERS = [
  { name: 'ABC Suppliers', date: '19/08/25' },
  { name: 'Rehan Singh', date: '19/08/25' },
  { name: 'Amrit Pal', date: '19/08/25' },
  { name: 'Sai Kiran', date: '19/08/25' },
  { name: 'Santosh K', date: '19/08/25' },
  { name: 'Chaitanya', date: '19/08/25' },
  { name: 'Charan Singh', date: '19/08/25' },
];

export const useTurnoverCustomerDetails = () => {
  const customerSummaryDetails: TurnOverCustomerDetailsSummary = {
    customerName: 'Agra Chemicals Pvt Ltd',
    contactName: 'Nisha Patel',
    customerCode: 'CUS001',
    kpis: {
      totalSchemes: 14,
      totalInvoices: 138,
      totalInvoicesAmount: 200000,
      ourProductsAmount: 139000,
      contributionSKUs: 384,
      contributionAmount: 103342,
    },
  };

  const customerSchemes: TurnOverCustomerScheme[] = SCHEMES.map((x, idx) => ({
    id: `scheme-${idx + 1}`,
    ...x,
    actionLabel: 'View',
  }));

  // Create a bigger list so pagination in header looks real (like the screenshot).
  const customerInvoices: TurnOverCustomerInvoice[] = Array.from(
    { length: 100 },
    (_, idx) => {
      const base = customerSchemes[idx % customerSchemes.length];
      const statusPool: TurnOverCustomerInvoiceStatus[] = [
        'Pending',
        'Rejected',
        'Approved',
        'Approved',
        'Approved',
        'Duplicate',
      ];
      const status = statusPool[idx % statusPool.length];
      const submitter = SUBMITTERS[idx % SUBMITTERS.length];

      const invoiceAmount = 8000 + ((idx * 1379) % 98000);
      const invoiceSKUs = 2 + ((idx * 3) % 29);
      const contributionSKUs = 1 + ((idx * 5) % 15);
      const contributionAmount = 1500 + ((idx * 911) % 40000);

      return {
        id: `inv-${idx + 1}`,
        invoiceNumber: 'INV001',
        invoiceDate: '10/11/2025',
        status,
        appliedScheme: {
          schemeName:
            idx % 7 === 0
              ? 'SUMMER 20'
              : idx % 7 === 1
                ? 'CHRISTMAS 90'
                : 'PONGAL 25',
          schemeCode: base.schemeCode,
          status: idx % 5 === 0 ? 'Expired' : 'Active',
        },
        invoiceSKUs,
        invoiceAmount,
        contributionSKUs,
        contributionAmount,
        submittedBy: submitter,
      };
    }
  );

  const [selectedTab, setSelectedTab] =
    useState<TurnoverCustomerDetailsTab>('schemes');
  const [invoiceFilter, setInvoiceFilter] =
    useState<TurnoverCustomerInvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const filteredInvoices = useMemo(() => {
    if (selectedTab !== 'invoices') return customerInvoices;
    switch (invoiceFilter) {
      case 'pending':
        return customerInvoices.filter(
          (x) => x.status === 'Pending' || x.status === 'Duplicate'
        );
      case 'approved':
        return customerInvoices.filter((x) => x.status === 'Approved');
      case 'rejected':
        return customerInvoices.filter((x) => x.status === 'Rejected');
      case 'all':
      default:
        return customerInvoices;
    }
  }, [customerInvoices, invoiceFilter, selectedTab]);

  const activeList =
    selectedTab === 'schemes' ? customerSchemes : filteredInvoices;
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

  const handleTabChange = (tab: TurnoverCustomerDetailsTab) => {
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
  };

  const handleKeyEnter = () => {};

  const onClearSearch = () => {};

  return {
    customerSummaryDetails,
    customerSchemes,
    customerInvoices,
    // UI state (moved from component)
    selectedTab,
    handleTabChange,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    // pagination + data derived
    pageNo: safePageNo,
    setPageNo,
    pageSize,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    handleKeyEnter,
    onClearSearch,
  };
};
