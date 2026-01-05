import { useEffect, useMemo, useState } from 'react';
import {
  useLazyGetTurnoverSchemeByIdQuery,
  TurnoverSchemeData,
} from '@zonofi/graph-ql-store';
import {
  useAppSelector,
  getWorkspaceId,
  useGetCategoriesMutation,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export type TurnoverSchemeDetailsDrawerStatus =
  | 'Active'
  | 'Expired'
  | 'Upcoming';

export type TurnoverSchemeDetailsDrawerProduct = {
  id: string;
  name: string;
  sku: string;
  imageUrl?: string;
};

export type TurnoverSchemeRuleLogic = 'ALL' | 'ANY';

export type TurnoverSchemeDetailsDrawerRuleRowLabel =
  | 'Categories'
  | 'Product/SKU'
  | 'Customer Segments'
  | string;

export type TurnoverSchemeDetailsDrawerRuleRow = {
  id: string;
  label: TurnoverSchemeDetailsDrawerRuleRowLabel;
  values: string[];
};

export type TurnoverSchemeDetailsDrawerRuleGroup = {
  id: string;
  title: string;
  logic: TurnoverSchemeRuleLogic;
  rows: TurnoverSchemeDetailsDrawerRuleRow[];
  draggable?: boolean;
  subGroups?: TurnoverSchemeDetailsDrawerRuleGroup[];
};

export type TurnoverSchemeDetailsDrawerRules = {
  headerLogic: TurnoverSchemeRuleLogic;
  groups: TurnoverSchemeDetailsDrawerRuleGroup[];
};

export type TurnoverSchemeDetailsDrawerSlab = {
  slabId: 'slab-1' | 'slab-2' | 'slab-3';
  slabName: string;
  reachAmount: number;
  rewardTitle: string;
};

export type TurnoverSchemeDetailsDrawerSummary = {
  schemeName: string;
  status: TurnoverSchemeDetailsDrawerStatus;
  schemeCode: string;
  description: string;
  validityLabel: string;
};

export type TurnoverSchemeDetailsDrawerData = {
  summary: TurnoverSchemeDetailsDrawerSummary;
  rules: TurnoverSchemeDetailsDrawerRules;
  slabs: TurnoverSchemeDetailsDrawerSlab[];
  fileNames?: string[];
  isLoading?: boolean;
};

// Helper to determine scheme status based on dates
const getSchemeStatus = (
  startDate: string,
  endDate?: string | null
): TurnoverSchemeDetailsDrawerStatus => {
  const now = moment().startOf('day');
  const start = moment(startDate).startOf('day');
  const end = endDate ? moment(endDate).endOf('day') : null;

  if (start.isAfter(now)) return 'Upcoming';
  // Only mark as expired if the end date has completely passed (after end of day)
  if (end && end.isBefore(moment())) return 'Expired';
  return 'Active';
};

// Helper to calculate duration between dates
const getValidityLabel = (
  startDate: string,
  endDate?: string | null
): string => {
  const start = moment(startDate).format('DD/MM/YYYY');
  if (!endDate) return `${start} - Ongoing`;

  const end = moment(endDate).format('DD/MM/YYYY');
  const startMoment = moment(startDate).startOf('day');
  const endMoment = moment(endDate).startOf('day');
  const days = endMoment.diff(startMoment, 'days') + 1; // Include both start and end days
  return `${start} - ${end} (${days} days)`;
};

// Helper to get category name by ID
const getCategoryName = (
  categoryId: string | number,
  categories: Array<{ id: number; name: string }>
): string => {
  const category = categories.find(
    (cat) => String(cat.id) === String(categoryId)
  );
  return category?.name || String(categoryId);
};

// Helper to get segment name by ID (recursively search in folders and groups)
const getSegmentName = (
  segmentId: string,
  folders?: any[],
  groups?: any[]
): string => {
  // Search in root groups first
  if (groups) {
    const group = groups.find((g) => g.id === segmentId);
    if (group) return group.name;
  }

  // Recursively search in folders
  const searchInFolders = (folderList: any[]): string | null => {
    for (const folder of folderList) {
      // Check customerGroups in this folder
      if (folder.customerGroups) {
        const group = folder.customerGroups.find(
          (g: any) => g.id === segmentId
        );
        if (group) return group.name;
      }

      // Recursively search in subFolders
      if (folder.subFolders && folder.subFolders.length > 0) {
        const found = searchInFolders(folder.subFolders);
        if (found) return found;
      }
    }
    return null;
  };

  if (folders) {
    const found = searchInFolders(folders);
    if (found) return found;
  }

  return segmentId;
};

// Transform scheme_rule to rules format with ID resolution
const transformSchemeRule = (
  schemeRule: any,
  categories: Array<{ id: number; name: string }> = [],
  segmentFolders: any[] = [],
  segmentGroups: any[] = []
): TurnoverSchemeDetailsDrawerRules => {
  if (!schemeRule) {
    return { headerLogic: 'ALL', groups: [] };
  }

  // Check if data is in JSON Rules Engine format (has 'any' or 'all' key)
  const isJsonRulesEngineFormat = schemeRule.any || schemeRule.all;

  if (isJsonRulesEngineFormat) {
    // Parse JSON Rules Engine format: { "any": [...] } or { "all": [...] }
    const operatorKey = schemeRule.any ? 'any' : 'all';
    const rules = schemeRule[operatorKey] || [];
    const headerLogic: TurnoverSchemeRuleLogic =
      operatorKey === 'all' ? 'ALL' : 'ANY';

    // Map fact names to labels
    const factToLabel: Record<string, TurnoverSchemeDetailsDrawerRuleRowLabel> =
      {
        categories: 'Categories',
        customerSegmentIds: 'Customer Segments',
        sku: 'Product/SKU',
        repeatFrequency: 'Repeat Frequency',
      };

    const rows: TurnoverSchemeDetailsDrawerRuleRow[] = rules.map(
      (rule: any, ruleIndex: number) => {
        const label = factToLabel[rule.fact] || rule.fact || 'Unknown';
        let values: string[] = [];

        // Get values array
        const ruleValues = Array.isArray(rule.value)
          ? rule.value
          : [rule.value];

        if (rule.fact === 'categories') {
          // Resolve category IDs to names
          values = ruleValues.map((id: string | number) =>
            getCategoryName(id, categories)
          );
        } else if (rule.fact === 'customerSegmentIds') {
          // Resolve segment IDs to names
          values = ruleValues.map((id: string) =>
            getSegmentName(id, segmentFolders, segmentGroups)
          );
        } else if (rule.fact === 'sku') {
          // For SKUs, show the IDs for now
          values = ruleValues.map((id: string | number) => String(id));
        } else if (rule.fact === 'repeatFrequency') {
          // Show the repeat frequency value
          values = [String(rule.value)];
        } else {
          values = ruleValues.map(String);
        }

        return {
          id: `group-0-rule-${ruleIndex}`,
          label,
          values,
        };
      }
    );

    return {
      headerLogic,
      groups: [
        {
          id: 'group-0',
          title: 'Group 1',
          logic: headerLogic,
          rows,
        },
      ],
    };
  }

  // Legacy format with ruleGroups (for backward compatibility)
  if (!schemeRule.ruleGroups) {
    return { headerLogic: 'ALL', groups: [] };
  }

  const groups: TurnoverSchemeDetailsDrawerRuleGroup[] =
    schemeRule.ruleGroups.map((group: any, groupIndex: number) => {
      const rows: TurnoverSchemeDetailsDrawerRuleRow[] =
        group.rules?.map((rule: any, ruleIndex: number) => {
          let values: string[] = [];
          let label: TurnoverSchemeDetailsDrawerRuleRowLabel =
            rule.ruleType || 'Unknown';

          // Check ruleType first to handle Repeat Frequency correctly
          if (rule.ruleType === 'Repeat Frequency' && rule.repeatFrequency) {
            // Handle Repeat Frequency rule
            values = [rule.repeatFrequency];
          } else if (rule.categoryIds && rule.categoryIds.length > 0) {
            // Resolve category IDs to names
            values = rule.categoryIds.map((id: string | number) =>
              getCategoryName(id, categories)
            );
          } else if (rule.segmentIds && rule.segmentIds.length > 0) {
            // Resolve segment IDs to names
            values = rule.segmentIds.map((id: string) =>
              getSegmentName(id, segmentFolders, segmentGroups)
            );
          } else if (
            rule.productVariantIds &&
            rule.productVariantIds.length > 0
          ) {
            // For product variants, we'll show IDs for now (can be enhanced later with product API)
            values = rule.productVariantIds.map((id: string | number) =>
              String(id)
            );
          }

          return {
            id: `group-${groupIndex}-rule-${ruleIndex}`,
            label,
            values,
          };
        }) || [];

      return {
        id: `group-${groupIndex}`,
        title: group.name || `Group ${groupIndex + 1}`,
        logic: (group.groupOperator?.toUpperCase() ||
          'ALL') as TurnoverSchemeRuleLogic,
        rows,
      };
    });

  return {
    headerLogic: (schemeRule.groupOperators?.[0]?.toUpperCase() ||
      'ALL') as TurnoverSchemeRuleLogic,
    groups,
  };
};

// Transform API data to drawer format
const transformToDrawerData = (
  scheme: TurnoverSchemeData | null,
  categories: Array<{ id: number; name: string }> = [],
  segmentFolders: any[] = [],
  segmentGroups: any[] = []
): TurnoverSchemeDetailsDrawerData => {
  if (!scheme) {
    return {
      summary: {
        schemeName: '-',
        status: 'Active',
        schemeCode: '-',
        description: '-',
        validityLabel: '-',
      },
      rules: { headerLogic: 'ALL', groups: [] },
      slabs: [],
    };
  }

  const slabs: TurnoverSchemeDetailsDrawerSlab[] =
    scheme.turnover_scheme_slabs?.map((slab, index) => ({
      slabId: `slab-${index + 1}` as 'slab-1' | 'slab-2' | 'slab-3',
      slabName: `Slab ${index + 1}`,
      reachAmount: slab.value || 0,
      rewardTitle: `Reward: ${slab.reward || ''}`,
    })) || [];

  // Parse fileName - it can be a comma-separated string of file names
  const fileNames: string[] = scheme.fileName
    ? scheme.fileName
        .split(',')
        .map((name) => name.trim())
        .filter((name) => name.length > 0)
    : [];

  return {
    summary: {
      schemeName: scheme.name,
      status: getSchemeStatus(scheme.start_date, scheme.end_date),
      schemeCode: scheme.code,
      description: scheme.description || '-',
      validityLabel: getValidityLabel(scheme.start_date, scheme.end_date),
    },
    rules: transformSchemeRule(
      scheme.scheme_rule,
      categories,
      segmentFolders,
      segmentGroups
    ),
    slabs,
    fileNames,
  };
};

export interface UseTurnoverSchemeDetailsDrawerProps {
  schemeId?: string | number;
}

export const useTurnoverSchemeDetailsDrawer = (
  props?: UseTurnoverSchemeDetailsDrawerProps
): TurnoverSchemeDetailsDrawerData => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const schemeId = props?.schemeId;

  // GraphQL API hook
  const [fetchSchemeDetails, { data: schemeData, isLoading }] =
    useLazyGetTurnoverSchemeByIdQuery();

  // Category fetching
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [categories, setCategories] = useState<
    Array<{ id: number; name: string }>
  >([]);

  // Customer Segments fetching
  const [getAllGroups, getAllGroupsResponse] = useLazyGetAllGroupsQuery();
  const [segmentFolders, setSegmentFolders] = useState<any[]>([]);
  const [segmentGroups, setSegmentGroups] = useState<any[]>([]);

  // Fetch scheme details when schemeId changes
  useEffect(() => {
    if (schemeId && workspaceId) {
      fetchSchemeDetails({
        sellerWorkspaceId: workspaceId,
        schemeId: String(schemeId),
      });

      // Fetch categories and segments for ID resolution
      listCategoriesAPI({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        toplevelOnly: false,
        includeProductCount: true,
      });

      getAllGroups({
        sellerWorkspaceId: workspaceId,
        customerGroupTypes: ['SEGMENT'],
      });
    }
  }, [
    schemeId,
    workspaceId,
    fetchSchemeDetails,
    listCategoriesAPI,
    getAllGroups,
  ]);

  // Update categories when response changes
  useEffect(() => {
    if (listCategoriesAPIResponse?.data?.individualCategories) {
      const formattedCategories =
        listCategoriesAPIResponse.data.individualCategories.map((cat) => ({
          id: cat.id,
          name: cat.name,
        }));
      setCategories(formattedCategories);
    }
  }, [listCategoriesAPIResponse]);

  // Update segments when response changes
  useEffect(() => {
    if (getAllGroupsResponse?.isSuccess && getAllGroupsResponse?.data) {
      const segmentData = getAllGroupsResponse.data.find(
        (x) => x?.groupType === 'SEGMENT'
      );
      if (segmentData) {
        setSegmentFolders(segmentData.folders || []);
        setSegmentGroups(segmentData.rootCustomerGroups || []);
      }
    }
  }, [getAllGroupsResponse]);

  // Transform API data to drawer format
  const drawerData = useMemo(() => {
    return transformToDrawerData(
      schemeData as TurnoverSchemeData | null,
      categories,
      segmentFolders,
      segmentGroups
    );
  }, [schemeData, categories, segmentFolders, segmentGroups]);

  return {
    ...drawerData,
    isLoading: isLoading || listCategoriesAPIResponse.isLoading,
  };
};
