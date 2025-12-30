import React, { useContext, useState, useEffect, useMemo } from 'react';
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
import {
  useLazyGetTurnoverSchemesQuery,
  TurnoverSchemeData,
} from '@zonofi/graph-ql-store';
import { useAppSelector, getWorkspaceId } from '@zonofi/seller-rtk-store';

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

// Helper to determine scheme status based on dates
const getSchemeStatus = (
  startDate: string,
  endDate?: string | null
): string => {
  const now = moment();
  const start = moment(startDate);
  const end = endDate ? moment(endDate) : null;

  if (start.isAfter(now)) return 'Upcoming';
  if (end && end.isBefore(now)) return 'Expired';
  return 'Active';
};

// Transform API data to component format
const transformSchemeData = (
  schemes: TurnoverSchemeData[]
): TurnoverScheme[] => {
  return schemes.map((scheme) => ({
    id: scheme.id,
    schemeCode: scheme.code,
    schemeName: scheme.name,
    startDate: moment(scheme.start_date).format('DD/MM/YYYY'),
    endDate: scheme.end_date
      ? moment(scheme.end_date).format('DD/MM/YYYY')
      : '-',
    status: getSchemeStatus(scheme.start_date, scheme.end_date),
    // These fields need to come from aggregated data or related tables
    customers: 0,
    totalInvoices: 0,
    invoicesAmount: 0,
    contributionSKUs: scheme.turnover_scheme_slabs?.length || 0,
    contributionAmount:
      scheme.turnover_scheme_slabs?.reduce(
        (acc, slab) => acc + (slab.value || 0),
        0
      ) || 0,
  }));
};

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
  const workspaceId = useAppSelector(getWorkspaceId);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [popup, setPopup] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  // GraphQL API hook
  const [fetchSchemes, { data: schemesResponse, isLoading, isFetching }] =
    useLazyGetTurnoverSchemesQuery();

  // Fetch schemes on mount and when workspace changes
  useEffect(() => {
    if (workspaceId) {
      fetchSchemes({
        sellerWorkspaceId: workspaceId,
        query: {
          turnover_scheme: {
            __args: {
              where: {
                workspace_id: { _eq: workspaceId },
              },
              order_by: [{ created_at: 'desc' }],
            },
            id: true,
            code: true,
            name: true,
            description: true,
            start_date: true,
            end_date: true,
            group_operator: true,
            workspace_id: true,
            scheme_rule: true,
            created_at: true,
            updated_at: true,
            turnover_scheme_slabs: {
              id: true,
              value: true,
              reward: true,
            },
          },
          turnover_scheme_aggregate: {
            __args: {
              where: {
                workspace_id: { _eq: workspaceId },
              },
            },
            aggregate: {
              count: true,
            },
          },
        },
      });
    }
  }, [workspaceId, fetchSchemes]);

  // Transform API data to display format
  const schemes = useMemo(() => {
    if (!schemesResponse?.turnover_scheme) return [];
    return transformSchemeData(
      schemesResponse.turnover_scheme as TurnoverSchemeData[]
    );
  }, [schemesResponse]);

  // Calculate pagination
  const totalCount =
    schemesResponse?.turnover_scheme_aggregate?.aggregate?.count ||
    schemes.length;
  const startRecord = totalCount === 0 ? 0 : (pageNo - 1) * pageSize + 1;
  const endRecord = Math.min(totalCount, pageNo * pageSize);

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
        {isLoading || isFetching ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '200px',
            }}
          >
            <span>Loading schemes...</span>
          </div>
        ) : schemes.length === 0 ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '200px',
            }}
          >
            <span>No schemes found</span>
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(schemes)}
            wrapperClassName="turnover-schemes-table"
          />
        )}
      </div>
    </div>
  );
};
