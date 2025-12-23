import React, { useContext, useState } from 'react';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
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
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { ZoButton } from '@zonofi/zo-components';
import { PRINCIPAL_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';

type ChipFilterType = 'pending-invoices' | 'schemes' | 'customers';

interface TurnoverSchemesListProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

interface TurnoverScheme {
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

const dummyData: TurnoverScheme[] = [
  {
    id: '1',
    schemeCode: 'WINTER 30',
    schemeName: '288394032',
    startDate: '15/12/2024',
    endDate: '15/01/2025',
    status: 'Active',
    customers: 42,
    totalInvoices: 68,
    invoicesAmount: 85430,
    contributionSKUs: 19,
    contributionAmount: 61250,
  },
  {
    id: '2',
    schemeCode: 'SPRING 15',
    schemeName: '288394033',
    startDate: '01/03/2025',
    endDate: '31/03/2025',
    status: 'Active',
    customers: 35,
    totalInvoices: 52,
    invoicesAmount: 45820,
    contributionSKUs: 12,
    contributionAmount: 32150,
  },
  {
    id: '3',
    schemeCode: 'MONSOON 25',
    schemeName: '288394034',
    startDate: '10/06/2025',
    endDate: '10/08/2025',
    status: 'Expired',
    customers: 56,
    totalInvoices: 89,
    invoicesAmount: 72350,
    contributionSKUs: 21,
    contributionAmount: 48920,
  },
  {
    id: '4',
    schemeCode: 'FESTIVAL 50',
    schemeName: '288394035',
    startDate: '20/09/2025',
    endDate: '20/10/2025',
    status: 'Active',
    customers: 63,
    totalInvoices: 95,
    invoicesAmount: 98760,
    contributionSKUs: 25,
    contributionAmount: 67840,
  },
  {
    id: '5',
    schemeCode: 'NEWYEAR 40',
    schemeName: '288394036',
    startDate: '15/12/2024',
    endDate: '05/01/2025',
    status: 'Active',
    customers: 28,
    totalInvoices: 44,
    invoicesAmount: 52140,
    contributionSKUs: 15,
    contributionAmount: 38670,
  },
  {
    id: '6',
    schemeCode: 'HARVEST 35',
    schemeName: '288394037',
    startDate: '01/11/2024',
    endDate: '30/11/2024',
    status: 'Expired',
    customers: 41,
    totalInvoices: 65,
    invoicesAmount: 68250,
    contributionSKUs: 18,
    contributionAmount: 45320,
  },
  {
    id: '7',
    schemeCode: 'MEGA 60',
    schemeName: '288394038',
    startDate: '10/02/2025',
    endDate: '10/03/2025',
    status: 'Active',
    customers: 72,
    totalInvoices: 105,
    invoicesAmount: 112450,
    contributionSKUs: 28,
    contributionAmount: 78920,
  },
  {
    id: '8',
    schemeCode: 'CLEARANCE 55',
    schemeName: '288394039',
    startDate: '05/04/2025',
    endDate: '25/04/2025',
    status: 'Active',
    customers: 33,
    totalInvoices: 48,
    invoicesAmount: 41280,
    contributionSKUs: 11,
    contributionAmount: 28450,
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

export const TurnoverSchemesList: React.FC<TurnoverSchemesListProps> = ({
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
  const navigate = useNavigate();

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellDataMap = (data: TurnoverScheme[]) => {
    return data.map((item) => {
      return {
        schemes: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() =>
              navigate(
                PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_DETAILS(
                  item.id
                )
              )
            }
          >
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
    'calendar',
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
        backgroundColor: '#EBF6FD',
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
        onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME)}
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
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
        />
        <AppliedSmartFilterView />
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(dummyData)}
          wrapperClassName="turnover-schemes-table"
        />
      </div>
    </div>
  );
};
