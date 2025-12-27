import React, { useContext, useState } from 'react';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';
import {
  CustomHeader,
  AppliedSmartFilterView,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TurnoverChipFilters } from '@zonofi/commerce-schemes-stack';

type ChipFilterType = 'pending-invoices' | 'schemes' | 'customers';

interface PendingInvoicesListProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

interface PendingInvoice {
  id: string;
  schemeCode: string;
  schemeName: string;
  startDate: string;
  endDate: string;
  status: string;
  customers: number;
  totalInvoices: number;
  invoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
}

const dummyData: PendingInvoice[] = [
  {
    id: '1',
    schemeCode: 'SUMMER 20',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 31,
    totalInvoices: 58,
    invoicesAmount: 77740,
    contributionSKUs: 17,
    contributionAmount: 52069,
  },
  {
    id: '2',
    schemeCode: 'TEST 45',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Expired',
    customers: 44,
    totalInvoices: 76,
    invoicesAmount: 31187,
    contributionSKUs: 16,
    contributionAmount: 24080,
  },
  {
    id: '3',
    schemeCode: 'DIWALI 70',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Expired',
    customers: 85,
    totalInvoices: 97,
    invoicesAmount: 63140,
    contributionSKUs: 18,
    contributionAmount: 39393,
  },
  {
    id: '4',
    schemeCode: 'CHRISTMAS 90',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 38,
    totalInvoices: 67,
    invoicesAmount: 92267,
    contributionSKUs: 14,
    contributionAmount: 50584,
  },
  {
    id: '5',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 46,
    totalInvoices: 71,
    invoicesAmount: 58212,
    contributionSKUs: 17,
    contributionAmount: 31841,
  },
  {
    id: '6',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 48,
    totalInvoices: 71,
    invoicesAmount: 65930,
    contributionSKUs: 18,
    contributionAmount: 47336,
  },
  {
    id: '7',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 66,
    totalInvoices: 82,
    invoicesAmount: 12383,
    contributionSKUs: 3,
    contributionAmount: 4465,
  },
  {
    id: '8',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 21,
    totalInvoices: 61,
    invoicesAmount: 12578,
    contributionSKUs: 3,
    contributionAmount: 7988,
  },
  {
    id: '9',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 84,
    totalInvoices: 90,
    invoicesAmount: 47217,
    contributionSKUs: 6,
    contributionAmount: 23451,
  },
  {
    id: '10',
    schemeCode: 'PONGAL 25',
    schemeName: '277293932',
    startDate: '19/01/2025',
    endDate: '20/02/2025',
    status: 'Active',
    customers: 40,
    totalInvoices: 83,
    invoicesAmount: 43577,
    contributionSKUs: 13,
    contributionAmount: 27545,
  },
];

const columnConfig: any = {
  schemes: {
    name: 'Schemes',
  },
  schemeValidity: {
    name: 'Scheme Validity',
    sortField: 'schemeValidity',
  },
  status: {
    name: 'Status',
    sortField: 'status',
  },
  customers: {
    name: 'Customers',
    sortField: 'customers',
  },
  totalInvoices: {
    name: 'Total Invoices',
    sortField: 'totalInvoices',
  },
  invoicesAmount: {
    name: 'Invoices Amount',
    sortField: 'invoicesAmount',
  },
  contributionSKUs: {
    name: 'Contribution SKUs',
    sortField: 'contributionSKUs',
  },
  contributionAmount: {
    name: 'Contribution Amount',
    sortField: 'contributionAmount',
  },
  actions: {
    name: 'Actions',
  },
};

export const PendingInvoicesList: React.FC<PendingInvoicesListProps> = ({
  selectedFilter,
  onFilterChange,
}) => {
  const { theme } = useContext(ThemeContext);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [popup, setPopup] = useState(false);

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellDataMap = (data: PendingInvoice[]) => {
    return data.map((item) => {
      return {
        schemes: (
          <div>
            <div
              style={{
                fontSize: 14,
                color: '#32A7E8',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {item.schemeCode}
            </div>
            <div
              style={{
                fontSize: 12,
                color: '#8C8C8C',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item.schemeName}
            </div>
          </div>
        ),
        schemeValidity: (
          <div>
            <div
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item.startDate}
            </div>
            <div
              style={{
                fontSize: 12,
                color: '#8C8C8C',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              to {item.endDate} (30 days)
            </div>
          </div>
        ),
        status: (
          <div
            style={{
              backgroundColor: item.status === 'Active' ? '#D6F5E8' : '#FFE8E5',
              paddingLeft: 8,
              paddingRight: 8,
              paddingTop: 4,
              paddingBottom: 4,
              borderRadius: 4,
              alignSelf: 'flex-start',
              width: 'fit-content',
            }}
          >
            <span
              style={{
                fontSize: 14,
                color: item.status === 'Active' ? '#2ABB7F' : '#DD360C',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item.status}
            </span>
          </div>
        ),
        customers: (
          <span
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {item.customers}
          </span>
        ),
        totalInvoices: (
          <span
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {item.totalInvoices}
          </span>
        ),
        invoicesAmount: (
          <span
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {getFormattedAmount(item.invoicesAmount)}
          </span>
        ),
        contributionSKUs: (
          <span
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {item.contributionSKUs}
          </span>
        ),
        contributionAmount: (
          <span
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {getFormattedAmount(item.contributionAmount)}
          </span>
        ),
        actions: (
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8 }}>
            <img
              src={SHARED_SVGS.DotmenuIcon}
              alt="actions"
              style={{ cursor: 'pointer', width: 20, height: 20 }}
            />
          </div>
        ),
      };
    });
  };

  const customHeaderRightOptions: HeaderFeatures[] = [
    'search',
    'filter',
    'columns',
    'customComponent',
    'break',
    'pagination',
  ];

  const AddSchemeButton = () => (
    <Pressable
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 10,
        marginHorizontal: 2,
        marginVertical: 4,
        cursor: 'pointer',
        borderRadius: 4,
      }}
      onPress={() => setPopup(!popup)}
    >
      <Icon type={'feather'} name={'plus-circle'} color="#33a7e8" size={18} />
      <span
        style={{
          color: '#33A7E8',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 16,
        }}
      >
        Add Scheme
      </span>
    </Pressable>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div
        style={{
          paddingRight: '12px',
          paddingLeft: '12px',
          boxSizing: 'border-box',
        }}
      >
        <CustomHeader
          left={['other']}
          right={customHeaderRightOptions}
          customComponents={[<AddSchemeButton key="add-scheme" />]}
          extraJSXElements={[
            <TurnoverChipFilters
              key="chip-filters"
              selectedFilter={selectedFilter}
              onFilterChange={onFilterChange}
            />,
          ]}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          filter={{
            listInputItemOptions: [],
            stringInputItemOptions: [],
          }}
          columnsFilter={{
            columns: [],
            setColumns: () => {},
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => null,
            searchData: [],
            showSearchCard: false,
            isLoading: false,
            showEnterIcon: true,
            placeholderText: 'Search by Scheme Name, Scheme Code',
          }}
        />
        <AppliedSmartFilterView />
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(dummyData)}
          wrapperClassName="pending-invoices-table"
        />
      </div>
    </div>
  );
};
