import { useEffect, useMemo, useState } from 'react';
import {
  useLazyGetTurnoverSchemeByIdQuery,
  TurnoverSchemeData,
  useLazyGetTurnoverSchemeActionsBySchemeIdQuery,
  TurnoverSchemeAction,
} from '@zonofi/graph-ql-store';
import {
  useAppSelector,
  getWorkspaceId,
  useGetCategoriesMutation,
  useLazyGetAllGroupsQuery,
  useGetProductsListMutation,
  useLazyGetTurnoverConfigQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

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

export type TurnoverSchemeDetailsDrawerSchemeType = 'POINTS' | 'VALUE';

export type TurnoverSchemeDetailsDrawerAction = {
  id: string;
  purchaseQuantity: number;
  type: TurnoverSchemeDetailsDrawerSchemeType;
  // VALUE based
  evaluationRuleLabel?: string;
  amountLabel?: string;
  // POINTS based
  pointsLabel?: string;
  quantityMultiplierLabel?: string;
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
  schemeType: TurnoverSchemeDetailsDrawerSchemeType;
  actions: TurnoverSchemeDetailsDrawerAction[];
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

// Helper to get product name by ID (now accepts product ID, not variant ID)
const getProductName = (
  productId: string | number,
  products: Array<{
    productId?: number;
    id?: number;
    name?: string;
    sku?: string;
  }>
): string => {
  if (!products || products.length === 0) {
    return String(productId);
  }

  const idStr = String(productId);
  // Match by productId field (parent product ID)
  const product = products.find((p) => {
    const pId = p.productId ? String(p.productId) : p.id ? String(p.id) : null;
    return pId === idStr;
  });

  console.log(
    'product ================> imt this is the root',
    product,
    productId,
    products
  );

  // Return name, or SKU, or fallback to ID
  return product?.name || product?.sku || String(productId);
};

// Transform scheme_rule to rules format with ID resolution
const transformSchemeRule = (
  schemeRule: any,
  categories: Array<{ id: number; name: string }> = [],
  segmentFolders: any[] = [],
  segmentGroups: any[] = [],
  products: Array<{
    productId?: number;
    id?: number;
    name?: string;
    sku?: string;
  }> = []
): TurnoverSchemeDetailsDrawerRules => {
  if (!schemeRule) {
    return { headerLogic: 'ALL', groups: [] };
  }

  // Check if data is in JSON Rules Engine format (has 'any' or 'all' key)
  const isJsonRulesEngineFormat = schemeRule.any || schemeRule.all;

  if (isJsonRulesEngineFormat) {
    // Map fact names to labels
    const factToLabel: Record<string, TurnoverSchemeDetailsDrawerRuleRowLabel> =
      {
        categories: 'Categories',
        customerSegmentIds: 'Customer Segments',
        sku: 'Product/SKU',
        productId: 'Product/SKU',
        repeatFrequency: 'Repeat Frequency',
      };

    // Helper function to check if an item is a group (has 'any' or 'all' key) or a rule (has 'fact' key)
    const isGroup = (item: any): boolean => {
      return item && (item.any || item.all) && !item.fact;
    };

    // Helper function to transform a rule to a row
    const transformRuleToRow = (
      rule: any,
      groupId: string,
      ruleIndex: number
    ): TurnoverSchemeDetailsDrawerRuleRow => {
      const label = factToLabel[rule.fact] || rule.fact || 'Unknown';
      let values: string[] = [];

      // Get values array
      const ruleValues = Array.isArray(rule.value) ? rule.value : [rule.value];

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
      } else if (rule.fact === 'sku' || rule.fact === 'productId') {
        // Resolve product IDs to names
        // Note: productId fact contains product IDs, not variant IDs
        values = ruleValues.map((id: string | number) =>
          getProductName(id, products)
        );
      } else if (rule.fact === 'repeatFrequency') {
        // Show the repeat frequency value
        values = [String(rule.value)];
      } else {
        values = ruleValues.map(String);
      }

      return {
        id: `${groupId}-rule-${ruleIndex}`,
        label,
        values,
      };
    };

    // Helper function to process a group structure recursively
    const processGroup = (
      groupData: any,
      groupIndex: number,
      parentName: string = ''
    ): TurnoverSchemeDetailsDrawerRuleGroup => {
      const operatorKey = groupData.any ? 'any' : 'all';
      const items = groupData[operatorKey] || [];
      const groupLogic: TurnoverSchemeRuleLogic =
        operatorKey === 'all' ? 'ALL' : 'ANY';

      // Generate group name based on parent and index
      const groupName = parentName
        ? `${parentName}.${groupIndex}`
        : `Group ${groupIndex}`;
      const groupId = parentName
        ? `${parentName}-${groupIndex}`
        : `group-${groupIndex}`;

      // Check if items are groups or rules
      const firstItemIsGroup = items.length > 0 && isGroup(items[0]);

      if (firstItemIsGroup) {
        // This is a container group with nested sub-groups
        // Process each nested sub-group recursively
        const subGroups: TurnoverSchemeDetailsDrawerRuleGroup[] = items.map(
          (nestedGroup: any, nestedIndex: number) =>
            processGroup(nestedGroup, nestedIndex + 1, groupName)
        );

        return {
          id: groupId,
          title: groupName,
          logic: groupLogic,
          rows: [], // Groups with sub-groups have empty rows
          subGroups: subGroups,
        };
      } else {
        // This is a group with direct rules
        const rows: TurnoverSchemeDetailsDrawerRuleRow[] = items.map(
          (rule: any, ruleIndex: number) =>
            transformRuleToRow(rule, groupId, ruleIndex)
        );

        return {
          id: groupId,
          title: groupName,
          logic: groupLogic,
          rows,
        };
      }
    };

    // Parse JSON Rules Engine format: { "any": [...] } or { "all": [...] }
    const operatorKey = schemeRule.any ? 'any' : 'all';
    const items = schemeRule[operatorKey] || [];
    const headerLogic: TurnoverSchemeRuleLogic =
      operatorKey === 'all' ? 'ALL' : 'ANY';

    // Check if items are groups or rules
    const firstItemIsGroup = items.length > 0 && isGroup(items[0]);

    if (firstItemIsGroup) {
      // Multiple groups structure: { "any": [{ "all": [...] }, { "any": [...] }] }
      const groups: TurnoverSchemeDetailsDrawerRuleGroup[] = items.map(
        (groupItem: any, groupIndex: number) =>
          processGroup(groupItem, groupIndex + 1, '')
      );

      return {
        headerLogic,
        groups,
      };
    } else {
      // Single group structure: { "any": [rule1, rule2] } or { "all": [rule1, rule2] }
      const rows: TurnoverSchemeDetailsDrawerRuleRow[] = items.map(
        (rule: any, ruleIndex: number) =>
          transformRuleToRow(rule, 'group-0', ruleIndex)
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
            // Resolve product variant IDs to names
            values = rule.productVariantIds.map((id: string | number) =>
              getProductName(id, products)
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
  segmentGroups: any[] = [],
  products: Array<{
    productVariantId?: number;
    id?: number;
    name?: string;
    sku?: string;
  }> = [],
  actions: TurnoverSchemeAction[] = [],
  schemeTypeFromConfig?: TurnoverSchemeDetailsDrawerSchemeType | null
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
      schemeType: schemeTypeFromConfig || 'VALUE',
      actions: [],
    };
  }

  const schemeType: TurnoverSchemeDetailsDrawerSchemeType =
    schemeTypeFromConfig || 'VALUE';

  const formattedActions: TurnoverSchemeDetailsDrawerAction[] = (actions || [])
    // Note: GraphQL scalar mapping can return numbers as strings depending on backend;
    // coerce defensively so we don't drop rows.
    .filter((a) => a && a.quantity !== null && a.quantity !== undefined)
    .map((a) => {
      const purchaseQuantity = Number((a as any).quantity ?? 0);
      if ((a.type as TurnoverSchemeDetailsDrawerSchemeType) === 'POINTS') {
        return {
          id: a.id,
          purchaseQuantity,
          type: 'POINTS',
          pointsLabel: String(Number((a as any).points ?? 0)),
          quantityMultiplierLabel: a.quantity_multiplier ? 'Yes' : '-',
        };
      }

      // Match create/edit screen mapping:
      // - contribution present => CUSTOM_CONSIDERATION
      // - otherwise => INVOICE_LINE_ITEM_TOTAL
      const hasContribution =
        (a as any).contribution !== null &&
        (a as any).contribution !== undefined &&
        String((a as any).contribution) !== '';
      const evaluationRuleLabel = hasContribution
        ? 'Consider custom consideration'
        : 'Consider invoice line item total value';

      const amountValue = Number((a as any).points ?? 0);
      return {
        id: a.id,
        purchaseQuantity,
        type: 'VALUE',
        evaluationRuleLabel,
        amountLabel: getFormattedAmount(amountValue * 100),
      };
    });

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
      segmentGroups,
      products
    ),
    schemeType,
    actions: formattedActions,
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
  const [fetchSchemeActions, schemeActionsResponse] =
    useLazyGetTurnoverSchemeActionsBySchemeIdQuery();

  // Workspace config (scheme type) - match create-turnover-scheme-screen logic
  const [
    fetchTurnoverConfig,
    { data: turnoverConfigData, isLoading: isLoadingConfig },
  ] = useLazyGetTurnoverConfigQuery();
  const [schemeTypeFromConfig, setSchemeTypeFromConfig] =
    useState<TurnoverSchemeDetailsDrawerSchemeType | null>(null);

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

  // Products fetching
  const [getProductsList, getProductsListResponse] =
    useGetProductsListMutation();
  const [products, setProducts] = useState<
    Array<{ productId?: number; id?: number; name?: string; sku?: string }>
  >([]);

  // Helper function to check if an item is a group (has 'any' or 'all' key) or a rule (has 'fact' key)
  const isGroupItem = (item: any): boolean => {
    return item && (item.any || item.all) && !item.fact;
  };

  // Helper function to recursively extract rules from nested structure
  const extractRulesRecursively = (data: any): any[] => {
    if (!data) return [];

    // Check if data is in JSON Rules Engine format
    if (data.any || data.all) {
      const operatorKey = data.any ? 'any' : 'all';
      const items = data[operatorKey] || [];
      const rules: any[] = [];

      items.forEach((item: any) => {
        if (isGroupItem(item)) {
          // This is a nested group, recurse into it
          const nestedRules = extractRulesRecursively(item);
          rules.push(...nestedRules);
        } else {
          // This is a rule
          rules.push(item);
        }
      });

      return rules;
    }

    return [];
  };

  // Extract product IDs from scheme rule (now stores productId instead of sku/variantId)
  const extractProductIds = (schemeRule: any): number[] => {
    if (!schemeRule) return [];

    const productIds: number[] = [];
    const rules = extractRulesRecursively(schemeRule);

    rules.forEach((rule: any) => {
      // Support both 'sku' (old format with variant IDs) and 'productId' (new format with product IDs)
      if (rule.fact === 'productId' || rule.fact === 'sku') {
        const values = Array.isArray(rule.value) ? rule.value : [rule.value];
        values.forEach((id: string | number) => {
          const numId = Number(id);
          if (!isNaN(numId)) productIds.push(numId);
        });
      }
    });

    // Legacy format support
    if (schemeRule.ruleGroups) {
      schemeRule.ruleGroups.forEach((group: any) => {
        group.rules?.forEach((rule: any) => {
          if (rule.productVariantIds && Array.isArray(rule.productVariantIds)) {
            rule.productVariantIds.forEach((id: string | number) => {
              const numId = Number(id);
              if (!isNaN(numId)) productIds.push(numId);
            });
          }
        });
      });
    }

    return productIds;
  };

  // Extract category IDs from scheme rule
  const extractCategoryIds = (schemeRule: any): number[] => {
    if (!schemeRule) return [];

    const categoryIds: number[] = [];
    const rules = extractRulesRecursively(schemeRule);

    rules.forEach((rule: any) => {
      if (rule.fact === 'categories') {
        const values = Array.isArray(rule.value) ? rule.value : [rule.value];
        values.forEach((id: string | number) => {
          const numId = Number(id);
          if (!isNaN(numId)) categoryIds.push(numId);
        });
      }
    });

    // Legacy format support
    if (schemeRule.ruleGroups) {
      schemeRule.ruleGroups.forEach((group: any) => {
        group.rules?.forEach((rule: any) => {
          if (rule.categoryIds && Array.isArray(rule.categoryIds)) {
            rule.categoryIds.forEach((id: string | number) => {
              const numId = Number(id);
              if (!isNaN(numId)) categoryIds.push(numId);
            });
          }
        });
      });
    }

    return categoryIds;
  };

  // Extract segment IDs from scheme rule
  const extractSegmentIds = (schemeRule: any): string[] => {
    if (!schemeRule) return [];

    const segmentIds: string[] = [];
    const rules = extractRulesRecursively(schemeRule);

    rules.forEach((rule: any) => {
      if (rule.fact === 'customerSegmentIds') {
        const values = Array.isArray(rule.value) ? rule.value : [rule.value];
        values.forEach((id: string | number) => {
          segmentIds.push(String(id));
        });
      }
    });

    // Legacy format support
    if (schemeRule.ruleGroups) {
      schemeRule.ruleGroups.forEach((group: any) => {
        group.rules?.forEach((rule: any) => {
          if (rule.segmentIds && Array.isArray(rule.segmentIds)) {
            rule.segmentIds.forEach((id: string | number) => {
              segmentIds.push(String(id));
            });
          }
        });
      });
    }

    return segmentIds;
  };

  // Fetch scheme details when schemeId changes
  useEffect(() => {
    if (schemeId && workspaceId) {
      fetchSchemeDetails({
        sellerWorkspaceId: workspaceId,
        schemeId: String(schemeId),
      });
    }
  }, [schemeId, workspaceId, fetchSchemeDetails]);

  // Fetch turnover config to determine scheme type
  useEffect(() => {
    if (!workspaceId) return;
    fetchTurnoverConfig({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
    });
  }, [workspaceId, fetchTurnoverConfig]);

  // Derive scheme type from config.schema_type
  useEffect(() => {
    const schemaType = (turnoverConfigData?.config as any)?.schema_type;
    if (!schemaType) {
      setSchemeTypeFromConfig('VALUE');
      return;
    }
    const normalizedType = String(schemaType).toLowerCase().trim();
    if (normalizedType.includes('point')) {
      setSchemeTypeFromConfig('POINTS');
    } else if (normalizedType.includes('value')) {
      setSchemeTypeFromConfig('VALUE');
    } else {
      setSchemeTypeFromConfig('VALUE');
    }
  }, [turnoverConfigData]);

  // Fetch scheme actions when schemeId changes
  useEffect(() => {
    if (schemeId && workspaceId) {
      fetchSchemeActions({
        sellerWorkspaceId: workspaceId,
        schemeId: String(schemeId),
      });
    }
  }, [schemeId, workspaceId, fetchSchemeActions]);

  // Fetch categories when scheme data is available and has category IDs
  useEffect(() => {
    if (schemeData?.scheme_rule && workspaceId) {
      const categoryIds = extractCategoryIds(schemeData.scheme_rule);

      // Fetch all categories (API doesn't support filtering by IDs)
      // We'll filter client-side to only use the ones we need
      if (categoryIds.length > 0) {
        listCategoriesAPI({
          workspaceId,
          sellerWorkspaceId: workspaceId,
          toplevelOnly: false,
          includeProductCount: true,
        });
      }
    }
  }, [schemeData?.scheme_rule, workspaceId, listCategoriesAPI]);

  // Fetch segments when scheme data is available and has segment IDs
  useEffect(() => {
    if (schemeData?.scheme_rule && workspaceId) {
      const segmentIds = extractSegmentIds(schemeData.scheme_rule);

      // Fetch all segments (API doesn't support filtering by IDs)
      // We'll filter client-side to only use the ones we need
      if (segmentIds.length > 0) {
        getAllGroups({
          sellerWorkspaceId: workspaceId,
          customerGroupTypes: ['SEGMENT'],
        });
      }
    }
  }, [schemeData?.scheme_rule, workspaceId, getAllGroups]);

  // Fetch products when scheme data is available and has product IDs
  useEffect(() => {
    console.log('schemeData ================> imt', schemeData);
    if (schemeData?.scheme_rule && workspaceId) {
      const productIds = extractProductIds(schemeData.scheme_rule);
      console.log('productIds ================> imt', productIds);
      console.log('productIds.length ================> imt', productIds.length);

      if (productIds.length > 0) {
        getProductsList({
          workspaceId,
          params: {
            pageNo: 1,
            pageSize: productIds.length,
            sellerWorkspaceId: workspaceId,
          },
          body: {
            productVariantIds: productIds, // Now contains product IDs, not variant IDs
            includeFacets: false,
            includeCategoryCodesList: false,
            sortBy: 'sortOrder',
            sortDirection: 'ASC',
            groupByProduct: false,
          },
        });
      }
    }
  }, [schemeData?.scheme_rule, workspaceId, , getProductsList]);

  // Update categories when response changes - filter to only include IDs from scheme rule
  useEffect(() => {
    if (
      listCategoriesAPIResponse?.data?.individualCategories &&
      schemeData?.scheme_rule
    ) {
      const categoryIds = extractCategoryIds(schemeData.scheme_rule);

      // Filter categories to only include the ones that match the IDs in the scheme rule
      const filteredCategories =
        listCategoriesAPIResponse.data.individualCategories
          .filter((cat) => categoryIds.includes(cat.id))
          .map((cat) => ({
            id: cat.id,
            name: cat.name,
          }));

      setCategories(filteredCategories);
    }
  }, [listCategoriesAPIResponse, schemeData?.scheme_rule]);

  // Helper function to filter folders and groups by segment IDs
  const filterSegmentsByIds = (
    folders: any[],
    groups: any[],
    segmentIds: string[]
  ): { filteredFolders: any[]; filteredGroups: any[] } => {
    // Filter root groups
    const filteredGroups = groups.filter((group) =>
      segmentIds.includes(group.id)
    );

    // Recursively filter folders and their customer groups
    const filterFolderTree = (folderList: any[]): any[] => {
      return folderList
        .map((folder) => {
          const filteredCustomerGroups = folder.customerGroups?.filter(
            (group: any) => segmentIds.includes(group.id)
          );

          const filteredSubFolders = folder.subFolders
            ? filterFolderTree(folder.subFolders)
            : [];

          // Only include folder if it has matching groups or subfolders with matches
          if (
            (filteredCustomerGroups && filteredCustomerGroups.length > 0) ||
            filteredSubFolders.length > 0
          ) {
            return {
              ...folder,
              customerGroups: filteredCustomerGroups || [],
              subFolders: filteredSubFolders,
            };
          }
          return null;
        })
        .filter((folder): folder is any => folder !== null);
    };

    const filteredFolders = filterFolderTree(folders);

    return { filteredFolders, filteredGroups };
  };

  // Update segments when response changes - filter to only include IDs from scheme rule
  useEffect(() => {
    if (
      getAllGroupsResponse?.isSuccess &&
      getAllGroupsResponse?.data &&
      schemeData?.scheme_rule
    ) {
      const segmentData = getAllGroupsResponse.data.find(
        (x) => x?.groupType === 'SEGMENT'
      );
      if (segmentData) {
        const segmentIds = extractSegmentIds(schemeData.scheme_rule);

        // Filter segments to only include the ones that match the IDs in the scheme rule
        const { filteredFolders, filteredGroups } = filterSegmentsByIds(
          segmentData.folders || [],
          segmentData.rootCustomerGroups || [],
          segmentIds
        );

        setSegmentFolders(filteredFolders);
        setSegmentGroups(filteredGroups);
      }
    }
  }, [getAllGroupsResponse, schemeData?.scheme_rule]);

  // Update products when response changes
  useEffect(() => {
    if (
      getProductsListResponse?.isSuccess &&
      getProductsListResponse?.data?.products
    ) {
      // Store products with their productId for matching
      // Since we're now fetching by product IDs, we store the product itself
      const productList: Array<{
        productId?: number;
        id?: number;
        name?: string;
        sku?: string;
      }> = [];
      getProductsListResponse.data.products.forEach((product) => {
        // Store the product with its ID for matching
        // Use the first variant's name/SKU, or fallback to parentSku
        const firstVariant = product.productVariants?.[0];
        productList.push({
          productId: firstVariant?.id || product.id, // Parent product ID
          id: firstVariant?.id || product.id,
          name: firstVariant?.name || product.parentSku || '',
          sku: firstVariant?.sku || product.parentSku || '',
        });
      });
      console.log(
        'productList ================> imt',
        productList,
        getProductsListResponse.data.products
      );
      console.log(
        'productList.length ================> imt',
        productList.length
      );
      setProducts(productList);
    }
  }, [getProductsListResponse]);

  // Transform API data to drawer format
  const drawerData = useMemo(() => {
    return transformToDrawerData(
      schemeData as TurnoverSchemeData | null,
      categories,
      segmentFolders,
      segmentGroups,
      products,
      (schemeActionsResponse?.data ?? []) as TurnoverSchemeAction[],
      schemeTypeFromConfig
    );
  }, [
    schemeData,
    categories,
    segmentFolders,
    segmentGroups,
    products,
    schemeActionsResponse?.data,
    schemeTypeFromConfig,
  ]);

  return {
    ...drawerData,
    isLoading:
      isLoading ||
      listCategoriesAPIResponse.isLoading ||
      getProductsListResponse.isLoading ||
      schemeActionsResponse.isLoading ||
      isLoadingConfig,
  };
};
