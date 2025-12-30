import { useEffect, useMemo } from 'react';
import {
  useLazyGetTurnoverSchemeByIdQuery,
  TurnoverSchemeData,
} from '@zonofi/graph-ql-store';
import { useAppSelector, getWorkspaceId } from '@zonofi/seller-rtk-store';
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
  isLoading?: boolean;
};

// Helper to determine scheme status based on dates
const getSchemeStatus = (
  startDate: string,
  endDate?: string | null
): TurnoverSchemeDetailsDrawerStatus => {
  const now = moment();
  const start = moment(startDate);
  const end = endDate ? moment(endDate) : null;

  if (start.isAfter(now)) return 'Upcoming';
  if (end && end.isBefore(now)) return 'Expired';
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
  const days = moment(endDate).diff(moment(startDate), 'days');
  return `${start} - ${end} (${days} days)`;
};

// Transform scheme_rule to rules format
const transformSchemeRule = (
  schemeRule: any
): TurnoverSchemeDetailsDrawerRules => {
  if (!schemeRule || !schemeRule.ruleGroups) {
    return { headerLogic: 'ALL', groups: [] };
  }

  const groups: TurnoverSchemeDetailsDrawerRuleGroup[] =
    schemeRule.ruleGroups.map((group: any, groupIndex: number) => {
      const rows: TurnoverSchemeDetailsDrawerRuleRow[] =
        group.rules?.map((rule: any, ruleIndex: number) => {
          let values: string[] = [];
          let label: TurnoverSchemeDetailsDrawerRuleRowLabel =
            rule.ruleType || 'Unknown';

          if (rule.categoryIds) values = rule.categoryIds;
          else if (rule.segmentIds) values = rule.segmentIds;
          else if (rule.productVariantIds) values = rule.productVariantIds;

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
  scheme: TurnoverSchemeData | null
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
      rewardTitle: `Reward: ${slab.reward || 0}`,
    })) || [];

  return {
    summary: {
      schemeName: scheme.name,
      status: getSchemeStatus(scheme.start_date, scheme.end_date),
      schemeCode: scheme.code,
      description: scheme.description || '-',
      validityLabel: getValidityLabel(scheme.start_date, scheme.end_date),
    },
    rules: transformSchemeRule(scheme.scheme_rule),
    slabs,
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

  // Fetch scheme details when schemeId changes
  useEffect(() => {
    if (schemeId && workspaceId) {
      fetchSchemeDetails({
        sellerWorkspaceId: workspaceId,
        schemeId: String(schemeId),
      });
    }
  }, [schemeId, workspaceId, fetchSchemeDetails]);

  // Transform API data to drawer format
  const drawerData = useMemo(() => {
    return transformToDrawerData(schemeData as TurnoverSchemeData | null);
  }, [schemeData]);

  return {
    ...drawerData,
    isLoading,
  };
};
