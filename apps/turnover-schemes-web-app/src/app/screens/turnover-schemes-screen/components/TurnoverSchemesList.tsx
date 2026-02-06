import React, {
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  ThemeContext,
  Tooltip,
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
import {
  SequenceSortOrderModal,
  TurnoverChipFilters,
  TurnoverSchemeSettingsDrawer,
} from '@zonofi/commerce-schemes-stack';
import { ConfigSettingsDrawer } from '@zonofi/commerce-sales-settings-stack';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { KebabMenu } from '@zonofi/zo-components';
import { PRINCIPAL_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';
import {
  useLazyGetTurnoverSchemesQuery,
  TurnoverSchemeData,
  useDeleteTurnoverSchemeMutation,
  useUpdateTurnoverSchemeMutation,
} from '@zonofi/graph-ql-store';
import {
  useAppSelector,
  getWorkspaceId,
  getAppliedFilters,
  getSearchKey,
  ListInputItemOptions,
  getSelectedFilterIds,
  SiftScreenEnum,
  dispatch,
  updateActionToastData,
  updateActionToastDataVisibility,
  getActionToastData,
  MultiToastType,
  clearSearch,
  Hierarchy,
  getSchemeType,
} from '@zonofi/seller-rtk-store';
import { Dialog, Button } from '@mui/material';
import { MultiToast } from '@zonofi/seller-design-system';
import _ from 'lodash';
import './turnoverSchemesList.scss';

type ChipFilterType = 'pending-invoices' | 'schemes' | 'customers';

interface TurnoverSchemesListProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
  setZoToast: (val: { toastMessage: string; displayToast: boolean }) => void;
}

interface TurnoverScheme {
  id: string;
  schemeCode: string;
  schemeName: string;
  startDate: string;
  endDate: string;
  status: string;
  validityDays: number | null;
  customers: number;
  totalInvoices: number;
  invoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  is_disabled?: boolean;
}

// Helper to determine scheme status based on dates
const getSchemeStatus = (
  startDate: string,
  endDate?: string | null
): string => {
  const now = moment().startOf('day');
  const start = moment(startDate).startOf('day');
  const end = endDate ? moment(endDate).endOf('day') : null;

  if (start.isAfter(now)) return 'Upcoming';
  // Only mark as expired if the end date has completely passed (after end of day)
  if (end && end.isBefore(moment())) return 'Expired';
  return 'Active';
};

// Helper to calculate days between two dates
const calculateValidityDays = (
  startDate: string,
  endDate?: string | null
): number | null => {
  if (!endDate) return null;
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  return end.diff(start, 'days') + 1; // Include both start and end days
};

// Transform API data to component format
const transformSchemeData = (
  schemes: TurnoverSchemeData[]
): TurnoverScheme[] => {
  return schemes.map((scheme) => {
    // Get aggregated data from customer_scheme_contributions
    const schemeWithAggregates = scheme as any;
    const contributionsAggregate =
      schemeWithAggregates.customer_scheme_contributions_aggregate?.aggregate;
    // Total invoices: count from contribution aggregate (each contribution = 1 invoice)
    // This matches the scheme details page logic
    const totalInvoices = contributionsAggregate?.count || 0;
    const contributionAmount =
      Number(contributionsAggregate?.sum?.contribution) || 0;
    const contributionSKUs =
      Number(contributionsAggregate?.sum?.contribution_sku) || 0;

    // Get distinct customer count
    const distinctCustomers =
      schemeWithAggregates.customer_scheme_contributions?.length || 0;

    // Get invoice data from turnoverinvoice_lines
    // Get distinct invoices and sum their invoice_amount (matching scheme details logic)
    const distinctInvoiceLines =
      schemeWithAggregates.turnoverinvoice_lines || [];
    // Sum invoice_amount from distinct invoices
    const invoicesAmount =
      distinctInvoiceLines.reduce((sum: number, line: any) => {
        const invoiceAmount = Number(line.turnoverinvoice?.invoice_amount) || 0;
        return sum + invoiceAmount;
      }, 0) || 0;

    return {
      id: scheme.id,
      schemeCode: scheme.code,
      schemeName: scheme.name,
      startDate: moment(scheme.start_date).format('DD MMM YYYY').toLowerCase(),
      endDate: scheme.end_date
        ? moment(scheme.end_date).format('DD MMM YYYY').toLowerCase()
        : '-',
      status: getSchemeStatus(scheme.start_date, scheme.end_date),
      validityDays: calculateValidityDays(scheme.start_date, scheme.end_date),
      customers: distinctCustomers,
      totalInvoices: totalInvoices,
      invoicesAmount: invoicesAmount,
      contributionSKUs: contributionSKUs,
      contributionAmount: contributionAmount,
      is_disabled: scheme.is_disabled,
    };
  });
};

// Transform scheme data for sort order modal
type SchemeStatusForModal = 'Active' | 'Coming Soon' | 'Upcoming' | 'Expired';

interface SortOrderScheme {
  id: string;
  name: string;
  validity: string;
  status: SchemeStatusForModal;
  schemeCode?: string;
  startDate?: string;
  endDate?: string;
  sortOrder?: number | null;
  createdAt?: string | null;
}

const transformSchemeForSortOrder = (
  schemes: TurnoverSchemeData[]
): SortOrderScheme[] => {
  // Don't sort here - let the modal handle sorting based on sort_order
  return schemes.map((scheme) => {
    const startDate = moment(scheme.start_date).format('DD/MM/YYYY');
    const endDate = scheme.end_date
      ? moment(scheme.end_date).format('DD/MM/YYYY')
      : null;
    const validity = endDate ? `${startDate} - ${endDate}` : startDate;
    const statusValue = getSchemeStatus(scheme.start_date, scheme.end_date);
    // Map status values to match modal's expected types
    const status: SchemeStatusForModal =
      statusValue === 'Upcoming'
        ? 'Upcoming'
        : statusValue === 'Expired'
          ? 'Expired'
          : statusValue === 'Active'
            ? 'Active'
            : 'Coming Soon';

    return {
      id: scheme.id,
      name: scheme.name,
      validity,
      status,
      schemeCode: scheme.code,
      startDate: scheme.start_date,
      endDate: scheme.end_date || undefined,
      sortOrder: scheme.sort_order ?? null,
      createdAt: scheme.created_at ?? null,
      is_disabled: scheme.is_disabled,
    };
  });
};

const getColumnConfig = (schemeType: 'POINTS' | 'VALUE') => ({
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
    name: schemeType === 'POINTS' ? 'Contribution' : 'Contribution Amount',
    sortField: 'contributionAmount',
  },
  actions: {
    name: 'Actions',
  },
});

export const TurnoverSchemesList: React.FC<TurnoverSchemesListProps> = ({
  selectedFilter,
  onFilterChange,
  setZoToast,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const actionToastData = useAppSelector(getActionToastData);
  const schemeType = useAppSelector(getSchemeType);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [popup, setPopup] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [schemeToDelete, setSchemeToDelete] = useState<TurnoverScheme | null>(
    null
  );
  const [openSortOrderModal, setOpenSortOrderModal] = useState(false);
  const [openSettingsDrawer, setOpenSettingsDrawer] = useState(false);
  const [configDrawerOpen, setConfigDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);
  const [isSortOrderActive, setIsSortOrderActive] = useState(false);
  const [isSortOrderHovered, setIsSortOrderHovered] = useState(false);
  const isInitialMount = React.useRef(true);

  // GraphQL API hooks
  const [fetchSchemes, { data: schemesResponse, isLoading, isFetching }] =
    useLazyGetTurnoverSchemesQuery();
  const [updateTurnoverScheme] = useUpdateTurnoverSchemeMutation();
  const [
    fetchAllSchemesForSort,
    { data: allSchemesResponse, isLoading: isLoadingAllSchemes },
  ] = useLazyGetTurnoverSchemesQuery();
  const [deleteTurnoverScheme, { isLoading: isDeleting }] =
    useDeleteTurnoverSchemeMutation();

  // Get selected status filter
  const getSelectedStatusFilter = useCallback(() => {
    const selectedIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.schemeActiveStatus
    );
    return selectedIds;
  }, [appliedFilters]);

  console.log(schemeType, 'schemeType ============================>');
  // Build GraphQL where clause based on filters
  const buildWhereClause = useCallback(() => {
    const where: Record<string, any> = {
      workspace_id: { _eq: workspaceId },
    };

    // Add search filter
    if (searchKey && searchKey.trim()) {
      where._or = [
        { name: { _ilike: `%${searchKey.trim()}%` } },
        { code: { _ilike: `%${searchKey.trim()}%` } },
      ];
    }

    // Add status filter based on date logic
    const selectedStatus = getSelectedStatusFilter();
    if (selectedStatus.length > 0) {
      const now = moment().format('YYYY-MM-DD');
      const statusConditions: any[] = [];

      selectedStatus.forEach((status) => {
        if (status === 'ACTIVE') {
          // Active: start_date <= now AND (end_date >= now OR end_date is null)
          statusConditions.push({
            _and: [
              { start_date: { _lte: now } },
              {
                _or: [
                  { end_date: { _gte: now } },
                  { end_date: { _is_null: true } },
                ],
              },
            ],
          });
        } else if (status === 'EXPIRED') {
          // Expired: end_date < now
          statusConditions.push({
            end_date: { _lt: now },
          });
        } else if (status === 'COMING_SOON' || status === 'UPCOMING') {
          // Upcoming: start_date > now
          statusConditions.push({
            start_date: { _gt: now },
          });
        } else if (status === 'DISABLED') {
          // Disabled: is_disabled = true
          statusConditions.push({
            is_disabled: { _eq: true },
          });
        }
      });

      if (statusConditions.length > 0) {
        if (where._or) {
          // If search is applied, combine with _and
          where._and = [{ _or: where._or }, { _or: statusConditions }];
          delete where._or;
        } else {
          where._or = statusConditions;
        }
      }
    }

    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
      : [];

    // Check if calendarInputItem has valid (non-empty) values
    // When calendar is cleared, calendarInputItem values are set to empty strings
    // selectedDateFilters will be the key (date string) or empty string when cleared
    const hasValidDateFilter =
      !_.isEmpty(selectedDateFilters) &&
      typeof selectedDateFilters === 'string' &&
      selectedDateFilters.trim() !== '';

    // Only apply date filter if user has explicitly selected dates from calendar
    // When cleared, show all records (no date filter)
    // Use dateSelectionRange for the actual date values
    if (hasValidDateFilter && dateSelectionRange) {
      let startDate: string;
      let endDate: string;

      // Use dates from dateSelectionRange state (the actual date range)
      startDate = moment(dateSelectionRange.startDate).format('YYYY-MM-DD');
      endDate = moment(dateSelectionRange.endDate).format('YYYY-MM-DD');

      // Filter by created_at (submitted date) instead of invoice_date
      // Add one day to endDate and use _lt to include the entire end date
      const endDateExclusive = moment(endDate)
        .add(1, 'day')
        .format('YYYY-MM-DD');
      const dateCondition = {
        created_at: {
          _gte: startDate,
          _lt: endDateExclusive,
        },
      };

      if (where._and) {
        where._and.push(dateCondition);
      } else if (where._or) {
        where._and = [{ _or: where._or }, dateCondition];
        delete where._or;
      } else {
        Object.assign(where, dateCondition);
      }
    }

    return where;
  }, [workspaceId, searchKey, getSelectedStatusFilter]);

  // Build GraphQL order_by from current sort column and direction
  const getOrderBy = useCallback(() => {
    const dir = sortDirection === 'ASC' ? ('asc' as const) : ('desc' as const);
    switch (sortBy) {
      case 'schemeValidity':
        return [{ start_date: dir }];
      case 'status':
        return [{ end_date: dir }];
      case 'customers':
        return [
          {
            customer_scheme_contributions_aggregate: { count: dir },
          },
        ];
      case 'totalInvoices':
        return [
          {
            customer_scheme_contributions_aggregate: { count: dir },
          },
        ];
      case 'invoicesAmount':
        // No direct aggregate for invoice amount sum; fallback to created_at
        return [{ created_at: dir }];
      case 'contributionSKUs':
        return [
          {
            customer_scheme_contributions_aggregate: {
              sum: { contribution_sku: dir },
            },
          },
        ];
      case 'contributionAmount':
        return [
          {
            customer_scheme_contributions_aggregate: {
              sum: { contribution: dir },
            },
          },
        ];
      default:
        return [{ created_at: 'desc' as const }];
    }
  }, [sortBy, sortDirection]);

  // Fetch schemes with pagination, search, and filters
  const fetchSchemesData = useCallback(
    (resetPage = false) => {
      if (!workspaceId) return;

      const currentPage = resetPage ? 1 : pageNo;
      if (resetPage) {
        setPageNo(1);
      }

      const offset = (currentPage - 1) * pageSize;
      const whereClause = buildWhereClause();
      const orderBy = getOrderBy();

      fetchSchemes({
        sellerWorkspaceId: workspaceId,
        query: {
          turnover_scheme: {
            __args: {
              where: whereClause,
              order_by: orderBy,
              limit: pageSize,
              offset: offset,
            },
            id: true,
            code: true,
            name: true,
            description: true,
            start_date: true,
            end_date: true,
            workspace_id: true,
            scheme_rule: true,
            sort_order: true,
            created_at: true,
            updated_at: true,
            is_disabled: true,

            customer_scheme_contributions_aggregate: {
              aggregate: {
                count: true,
                sum: {
                  contribution: true,
                  contribution_sku: true,
                },
              },
            },
            customer_scheme_contributions: {
              __args: {
                distinct_on: ['customer_id'],
              },
              customer_id: true,
            },
            turnoverinvoice_lines: {
              __args: {
                distinct_on: ['invoice_id'],
              },
              invoice_id: true,
              turnoverinvoice: {
                invoice_amount: true,
              },
            },
          },
          turnover_scheme_aggregate: {
            __args: {
              where: whereClause,
            },
            aggregate: {
              count: true,
            },
          },
        },
      });
    },
    [workspaceId, pageNo, pageSize, buildWhereClause, fetchSchemes, getOrderBy]
  );

  // Fetch schemes on mount and when pagination/search change
  useEffect(() => {
    if (searchKey) return;
    fetchSchemesData();
  }, [workspaceId, pageNo, pageSize, searchKey]);

  // Re-fetch when filters change
  useEffect(() => {
    fetchSchemesData(true);
  }, [appliedFilters]);

  // Re-fetch when sort column/direction changes (reset to page 1)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (!workspaceId || searchKey) return;
    fetchSchemesData(true);
  }, [sortBy, sortDirection]);

  // Fetch all schemes for sort order modal (without pagination)
  const fetchAllSchemesForSortOrder = useCallback(() => {
    if (!workspaceId) return;

    const whereClause = buildWhereClause();

    fetchAllSchemesForSort({
      sellerWorkspaceId: workspaceId,
      query: {
        turnover_scheme: {
          __args: {
            where: whereClause,
            // Don't apply GraphQL ordering - let the modal handle sorting
            // to match the list's JavaScript sorting logic
            order_by: [{ created_at: 'desc' as const }],
            // Fetch all schemes without pagination for sort order
          },
          id: true,
          code: true,
          name: true,
          description: true,
          start_date: true,
          end_date: true,
          workspace_id: true,
          scheme_rule: true,
          sort_order: true,
          created_at: true,
          updated_at: true,
          is_disabled: true,
        },
      },
    });
  }, [workspaceId, buildWhereClause, fetchAllSchemesForSort]);

  // Fetch all schemes when opening sort order modal
  useEffect(() => {
    if (openSortOrderModal) {
      fetchAllSchemesForSortOrder();
    }
  }, [openSortOrderModal, fetchAllSchemesForSortOrder]);

  // Transform API data to display format
  const schemes = useMemo(() => {
    if (!schemesResponse?.turnover_scheme) return [];
    const transformed = transformSchemeData(
      schemesResponse.turnover_scheme as TurnoverSchemeData[]
    );
    // When user has selected a column sort, API already returned the correct order
    if (sortBy) {
      return transformed;
    }
    // Default view: sort by sort_order (manual sequence) then created_at desc
    return transformed.sort((a, b) => {
      const schemeA = (
        schemesResponse.turnover_scheme as TurnoverSchemeData[]
      ).find((s) => s.id === a.id);
      const schemeB = (
        schemesResponse.turnover_scheme as TurnoverSchemeData[]
      ).find((s) => s.id === b.id);

      const sortOrderA = schemeA?.sort_order ?? 0;
      const sortOrderB = schemeB?.sort_order ?? 0;

      // Items with sort_order > 0 come first, sorted ascending
      if (sortOrderA > 0 && sortOrderB > 0) {
        return sortOrderA - sortOrderB;
      }
      // Items with sort_order > 0 come before items with 0/null
      if (sortOrderA > 0 && sortOrderB <= 0) {
        return -1;
      }
      if (sortOrderA <= 0 && sortOrderB > 0) {
        return 1;
      }
      return 0;
    });
  }, [schemesResponse, sortBy]);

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
    getColumnConfig(schemeType),
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  // Handle delete scheme
  const handleDeleteClick = (scheme: TurnoverScheme) => {
    setSchemeToDelete(scheme);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!schemeToDelete || !workspaceId) return;

    try {
      await deleteTurnoverScheme({
        sellerWorkspaceId: workspaceId,
        schemeId: schemeToDelete.id,
      }).unwrap();

      dispatch(
        updateActionToastData({
          visibility: true,
          type: 'success' as MultiToastType,
          title: 'Success',
          description: 'Scheme deleted successfully',
        })
      );

      setDeleteDialogOpen(false);
      setSchemeToDelete(null);
      // Refresh the list
      fetchSchemesData(true);
    } catch (error: any) {
      dispatch(
        updateActionToastData({
          visibility: true,
          type: 'error' as MultiToastType,
          title: 'Error',
          description: error?.data?.message || 'Failed to delete scheme',
        })
      );
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSchemeToDelete(null);
  };

  // Handle clone scheme
  const handleCloneClick = (scheme: TurnoverScheme) => {
    // Navigate to create screen with clone parameter
    // The create screen will fetch the scheme details automatically
    navigate(
      `${CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME}?clone=${scheme.id}`
    );
  };

  const handleDisableToggle = async (scheme: TurnoverScheme) => {
    try {
      await updateTurnoverScheme({
        sellerWorkspaceId: workspaceId,
        input: {
          id: scheme.id,
          is_disabled: !scheme.is_disabled,
        },
      }).unwrap();

      fetchSchemesData();
    } catch (error) {
      // TODO: Implement something on update failing
    }
  };

  const getRowCellDataMap = (data: TurnoverScheme[]) => {
    return data.map((item) => {
      return {
        schemes: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              navigate(
                PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_DETAILS(
                  item.id
                )
              );
              dispatch(clearSearch());
            }}
          >
            <div
              style={{
                fontSize: 14,
                color: '#32A7E8',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {item.schemeName}
            </div>
            <div
              style={{
                fontSize: 12,
                color: '#8C8C8C',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item.schemeCode}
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
              to {item.endDate}
              {item.validityDays !== null && ` (${item.validityDays} days)`}
            </div>
          </div>
        ),
        status: (
          <div
            style={{
              backgroundColor: item?.is_disabled
                ? '#f0f0f0'
                : item.status === 'Active'
                  ? '#CCEFE0'
                  : item.status === 'Upcoming'
                    ? '#FFF3E0'
                    : '#FFE8E5',
              paddingLeft: 8,
              paddingRight: 8,
              paddingTop: 4,
              paddingBottom: 4,
              borderRadius: 4,
              alignSelf: 'flex-start',
              width: 'fit-content',
              lineHeight: '16px',
            }}
          >
            <span
              style={{
                fontSize: 12,
                color: item?.is_disabled
                  ? '#8c8c8c'
                  : item.status === 'Active'
                    ? '#135439'
                    : item.status === 'Upcoming'
                      ? '#F57C00'
                      : '#DD360C',
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontWeight: 500,
              }}
            >
              {item?.is_disabled ? 'Disabled' : item.status}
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
            {schemeType === 'POINTS'
              ? item.contributionAmount?.toString() || '0'
              : getFormattedAmount(item.contributionAmount)}
          </span>
        ),
        actions: (
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8 }}>
            <KebabMenu
              options={[
                {
                  text: 'View Details',
                  icon: SHARED_SVGS.blackEyeSvg,
                  onClick: () =>
                    navigate(
                      PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_DETAILS(
                        item.id
                      )
                    ),
                },
                {
                  text: 'Edit Scheme',
                  icon: SHARED_SVGS.EditIconNew,
                  onClick: () =>
                    navigate(
                      `${CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME}?edit=${item.id}`
                    ),
                },
                {
                  text: 'Clone Scheme',
                  icon: SHARED_SVGS.CloneIcon,
                  onClick: () => handleCloneClick(item),
                },
                {
                  text: item?.is_disabled ? 'Enable Scheme' : 'Disable Scheme',
                  icon: item?.is_disabled
                    ? SHARED_SVGS.ToggleOnActive
                    : SHARED_SVGS.ToggleOffDeActive,
                  onClick: () => {
                    handleDisableToggle(item);
                  },
                  fontColor: item?.is_disabled ? '#000000' : '#DD360C',
                },
                { isDivider: true },
                {
                  text: 'Delete Scheme',
                  icon: SHARED_SVGS.DeleteIconNew,
                  onClick: () => handleDeleteClick(item),
                  fontColor: '#DD360C',
                },
              ]}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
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
    'settings',
    'customComponent',
    'break',
    'pagination',
  ];

  const addSchemeButtonJsx = (
    <Pressable
      key="add-scheme"
      onHoverIn={() => setIsHovered(true)}
      onHoverOut={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 5,
        paddingHorizontal: 15,
        height: 38,
        cursor: 'pointer',
        borderRadius: '4px',
        backgroundColor: '#EBF6FD',
        borderWidth: 1,
        borderColor: isHovered ? 'rgb(51, 167, 232)' : 'transparent',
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

  const headerPipeJsx = (
    <span
      key="divider"
      style={{
        margin: '0 8px',
        backgroundColor: '#D9D9D9',
        color: '#D9D9D9',
        width: '2px',
        height: '20px',
        display: 'inline-block',
      }}
    >
      |
    </span>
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
          settings={{
            onSettingsOpen: () => setOpenSettingsDrawer(true),
          }}
          customComponents={[
            <Tooltip key="sequence-change" title="Sequence Change" arrow>
              <span
                onMouseEnter={() => setIsSortOrderHovered(true)}
                onMouseLeave={() => setIsSortOrderHovered(false)}
                onClick={() => setOpenSortOrderModal(true)}
                style={{
                  display: 'inline-flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  cursor: 'pointer',
                  height: 32,
                  marginRight: 2,
                  width: 32,
                  minWidth: 32,
                  minHeight: 32,
                  borderRadius: 5,
                  flexShrink: 0,
                  border: '1.2px solid transparent',
                  backgroundColor:
                    isSortOrderActive || isSortOrderHovered
                      ? '#e8f4fb'
                      : 'transparent',
                  borderColor:
                    isSortOrderActive || isSortOrderHovered
                      ? '#78c4ef'
                      : 'transparent',
                  transition:
                    'background-color 0.15s ease-in-out, border-color 0.15s ease-in-out',
                  boxSizing: 'border-box',
                }}
              >
                <CustomSvg
                  svg={SHARED_SVGS.SequenceChangeIconNewComponent}
                  width={21}
                  height={21}
                  // onClick={() => {
                  //   setOpenSortOrderModal(true);
                  // }}
                  colors={{
                    fill:
                      isSortOrderActive || isSortOrderHovered
                        ? '#33A7E8'
                        : '#000',
                  }}
                />
              </span>
            </Tooltip>,
            headerPipeJsx,
            addSchemeButtonJsx,
          ]}
          extraJSXElements={[
            <TurnoverChipFilters
              key="chip-filters"
              selectedFilter={selectedFilter}
              onFilterChange={onFilterChange}
            />,
          ]}
          SiftScreenType={SiftScreenEnum.TURNOVER_SCHEMES}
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
            listInputItemOptions: [ListInputItemOptions.schemeActiveStatus],
          }}
          columnsFilter={{
            columns: [],
            setColumns: () => {},
          }}
          search={{
            handleKeyEnter: () => fetchSchemesData(true),
            renderSearchCard: () => null,
            searchData: schemes,
            showSearchCard: false,
            isLoading: isLoading || isFetching,
            showEnterIcon: true,
            placeholderText: 'Search by Scheme Name, Scheme Code',
            onCancelSearch: () => fetchSchemesData(true),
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
      <div style={{ display: 'flex', flex: 1, overflow: 'auto' }}>
        {isLoading || isFetching ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '200px',
              flex: 1,
            }}
          >
            <span>Loading schemes...</span>
          </div>
        ) : schemes.length === 0 ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSchemesImage}
            text={'No Schemes Available to Show'}
          />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(schemes)}
            wrapperClassName="turnover-schemes-table turnover-schemes-list-table"
          />
        )}
      </div>
      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            padding: '24px',
            minWidth: '400px',
          },
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img src={SHARED_PNGS.DeleteSchemeIcon} width={80} />
          </div>
          <div
            style={{
              fontSize: '18px',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
            }}
          >
            Delete Scheme
          </div>
          <div
            style={{
              fontSize: '14px',
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.secondary,
            }}
          >
            Are you sure you want to delete{' '}
            <span style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
              {schemeToDelete?.schemeName}
            </span>
            ? This action cannot be undone.
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            <Button
              onClick={handleDeleteCancel}
              disabled={isDeleting}
              variant="outlined"
              sx={{
                textTransform: 'none',
                color: theme.text.secondary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              variant="contained"
              sx={{
                textTransform: 'none',
                backgroundColor: '#DD360C',
                '&:hover': {
                  backgroundColor: '#C02E0A',
                },
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Dialog>
      {openSortOrderModal && (
        <SequenceSortOrderModal
          onCloseDrawer={() => setOpenSortOrderModal(false)}
          schemes={
            allSchemesResponse?.turnover_scheme
              ? transformSchemeForSortOrder(
                  allSchemesResponse.turnover_scheme as TurnoverSchemeData[]
                )
              : []
          }
          isLoading={isLoadingAllSchemes}
          onSaveSuccess={() => {
            // Refetch both the main schemes list and the modal's schemes after successful save
            fetchSchemesData(true);
            // Also refetch the schemes for the modal to show updated sort order
            fetchAllSchemesForSortOrder();
            setZoToast({
              toastMessage: 'Scheme updated successfully',
              displayToast: true,
            });
          }}
          onOpenConfigSettings={() => {
            setOpenSortOrderModal(false);
            setConfigDrawerOpen(true);
          }}
        />
      )}
      {openSettingsDrawer && (
        <TurnoverSchemeSettingsDrawer
          onCloseDrawer={() => setOpenSettingsDrawer(false)}
          isLoading={isLoadingAllSchemes}
          onSaveSuccess={() => {
            // Refetch the main schemes list after successful save
            fetchSchemesData(true);
            setZoToast({
              toastMessage: 'Scheme settings updated successfully',
              displayToast: true,
            });
          }}
          onOpenConfigSettings={() => {
            setOpenSettingsDrawer(false);
            setConfigDrawerOpen(true);
          }}
        />
      )}
      {configDrawerOpen && (
        <ConfigSettingsDrawer
          open={configDrawerOpen}
          onClose={() => setConfigDrawerOpen(false)}
          selectedId="turnover"
          details={{ id: 'turnover', title: 'Turnover' }}
          hierarchy={Hierarchy.WORKSPACE}
        />
      )}
    </div>
  );
};
