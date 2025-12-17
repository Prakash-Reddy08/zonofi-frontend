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
import { TurnoverChipFilters } from './TurnoverChipFilters';

type ChipFilterType = 'pending-invoices' | 'schemes' | 'customers';

interface TurnoverCustomersListProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

interface TurnoverCustomer {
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

const dummyData: TurnoverCustomer[] = [
  {
    id: '1',
    schemeCode: 'RETAIL 100',
    schemeName: '299405143',
    startDate: '01/01/2025',
    endDate: '31/01/2025',
    status: 'Active',
    customers: 52,
    totalInvoices: 78,
    invoicesAmount: 95640,
    contributionSKUs: 22,
    contributionAmount: 69430,
  },
  {
    id: '2',
    schemeCode: 'WHOLESALE 75',
    schemeName: '299405144',
    startDate: '15/01/2025',
    endDate: '28/02/2025',
    status: 'Active',
    customers: 38,
    totalInvoices: 62,
    invoicesAmount: 54280,
    contributionSKUs: 16,
    contributionAmount: 38950,
  },
  {
    id: '3',
    schemeCode: 'PREMIUM 85',
    schemeName: '299405145',
    startDate: '10/02/2025',
    endDate: '10/04/2025',
    status: 'Expired',
    customers: 47,
    totalInvoices: 72,
    invoicesAmount: 81320,
    contributionSKUs: 19,
    contributionAmount: 56780,
  },
  {
    id: '4',
    schemeCode: 'LOYALTY 95',
    schemeName: '299405146',
    startDate: '05/03/2025',
    endDate: '05/05/2025',
    status: 'Active',
    customers: 65,
    totalInvoices: 102,
    invoicesAmount: 108540,
    contributionSKUs: 27,
    contributionAmount: 82360,
  },
  {
    id: '5',
    schemeCode: 'STARTER 45',
    schemeName: '299405147',
    startDate: '20/01/2025',
    endDate: '20/03/2025',
    status: 'Active',
    customers: 29,
    totalInvoices: 41,
    invoicesAmount: 38970,
    contributionSKUs: 13,
    contributionAmount: 26450,
  },
  {
    id: '6',
    schemeCode: 'PLATINUM 110',
    schemeName: '299405148',
    startDate: '01/12/2024',
    endDate: '31/01/2025',
    status: 'Expired',
    customers: 71,
    totalInvoices: 118,
    invoicesAmount: 125870,
    contributionSKUs: 32,
    contributionAmount: 94520,
  },
  {
    id: '7',
    schemeCode: 'GOLD 65',
    schemeName: '299405149',
    startDate: '15/02/2025',
    endDate: '15/04/2025',
    status: 'Active',
    customers: 43,
    totalInvoices: 68,
    invoicesAmount: 72140,
    contributionSKUs: 18,
    contributionAmount: 51230,
  },
  {
    id: '8',
    schemeCode: 'SILVER 55',
    schemeName: '299405150',
    startDate: '10/03/2025',
    endDate: '10/05/2025',
    status: 'Active',
    customers: 36,
    totalInvoices: 54,
    invoicesAmount: 48620,
    contributionSKUs: 14,
    contributionAmount: 34780,
  },
  {
    id: '9',
    schemeCode: 'BRONZE 40',
    schemeName: '299405151',
    startDate: '25/01/2025',
    endDate: '25/03/2025',
    status: 'Active',
    customers: 31,
    totalInvoices: 47,
    invoicesAmount: 42350,
    contributionSKUs: 12,
    contributionAmount: 29640,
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

export const TurnoverCustomersList: React.FC<TurnoverCustomersListProps> = ({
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

  const getRowCellDataMap = (data: TurnoverCustomer[]) => {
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
          wrapperClassName="turnover-customers-table"
        />
      </div>
    </div>
  );
};
