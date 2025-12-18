import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DropResult } from 'react-beautiful-dnd';
import _ from 'lodash';

export interface SchemeRule {
  id: string;
  ruleType: 'Categories' | 'Product/SKU' | 'Customer Segments';
  selectedValue: string;
  selectedCategories?: string[]; // For Categories rule type - array of category IDs
  selectedSegments?: string[]; // For Customer Segments rule type - array of segment IDs
  selectedProducts?: string[]; // For Product/SKU rule type - array of product variant IDs
}

export interface SchemeRuleGroup {
  id: string;
  name: string;
  rules: SchemeRule[];
  groupOperator: 'AND' | 'OR';
}

export interface SchemeRulesState {
  ruleGroups: SchemeRuleGroup[];
  groupOperators: ('AND' | 'OR')[]; // Operators between groups
}

const initialSchemeRulesState: SchemeRulesState = {
  ruleGroups: [
    {
      id: uuidv4(),
      name: 'Rule Group 1',
      groupOperator: 'OR',
      rules: [
        {
          id: uuidv4(),
          ruleType: 'Categories',
          selectedValue: '',
          selectedCategories: [],
          selectedSegments: [],
          selectedProducts: [],
        },
      ],
    },
  ],
  groupOperators: [], // No operators needed for single group
};

// Mock data for dropdowns
export const mockCategories = [
  { label: 'Electronics', value: 'electronics' },
  { label: 'Clothing', value: 'clothing' },
  { label: 'Food & Beverages', value: 'food-beverages' },
  { label: 'Home & Garden', value: 'home-garden' },
  { label: 'Sports & Outdoors', value: 'sports-outdoors' },
];

export const mockProducts = [
  { label: 'Product A - SKU001', value: 'sku001' },
  { label: 'Product B - SKU002', value: 'sku002' },
  { label: 'Product C - SKU003', value: 'sku003' },
  { label: 'Product D - SKU004', value: 'sku004' },
  { label: 'Product E - SKU005', value: 'sku005' },
];

export const mockCustomerSegments = [
  { label: 'Premium Customers', value: 'premium' },
  { label: 'Regular Customers', value: 'regular' },
  { label: 'New Customers', value: 'new' },
  { label: 'VIP Customers', value: 'vip' },
];

export const useSchemeRules = () => {
  const [schemeRulesState, setSchemeRulesState] = useState<SchemeRulesState>(
    initialSchemeRulesState
  );

  const onChange = (key: string, val: any) => {
    setSchemeRulesState((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const addRuleGroup = () => {
    const newGroup: SchemeRuleGroup = {
      id: uuidv4(),
      name: `Rule Group ${schemeRulesState.ruleGroups.length + 1}`,
      groupOperator: 'OR',
      rules: [
        {
          id: uuidv4(),
          ruleType: 'Categories',
          selectedValue: '',
          selectedCategories: [],
          selectedSegments: [],
          selectedProducts: [],
        },
      ],
    };
    const newOperators: ('AND' | 'OR')[] = [
      ...schemeRulesState.groupOperators,
      'OR',
    ];
    setSchemeRulesState((prev) => ({
      ...prev,
      ruleGroups: [...prev.ruleGroups, newGroup],
      groupOperators: newOperators,
    }));
  };

  const deleteRuleGroup = (groupId: string) => {
    if (schemeRulesState.ruleGroups.length <= 1) {
      return; // At least one group must exist
    }
    const groupIndex = schemeRulesState.ruleGroups.findIndex(
      (g) => g.id === groupId
    );
    const updatedGroups = schemeRulesState.ruleGroups.filter(
      (group) => group.id !== groupId
    );
    // Remove the operator at the groupIndex position
    const updatedOperators = schemeRulesState.groupOperators.filter(
      (_, index) => index !== groupIndex - 1
    );
    // Rename groups to maintain sequential naming
    const renamedGroups = updatedGroups.map((group, index) => ({
      ...group,
      name: `Rule Group ${index + 1}`,
    }));
    setSchemeRulesState((prev) => ({
      ...prev,
      ruleGroups: renamedGroups,
      groupOperators: updatedOperators,
    }));
  };

  const updateGroupOperatorBetweenGroups = (
    groupIndex: number,
    operator: 'AND' | 'OR'
  ) => {
    const updatedOperators = [...schemeRulesState.groupOperators];
    updatedOperators[groupIndex] = operator;
    setSchemeRulesState((prev) => ({
      ...prev,
      groupOperators: updatedOperators,
    }));
  };

  const addRule = (groupId: string) => {
    const updatedGroups = schemeRulesState.ruleGroups.map((group) => {
      if (group.id === groupId) {
        return {
          ...group,
          rules: [
            ...group.rules,
            {
              id: uuidv4(),
              ruleType: 'Categories',
              selectedValue: '',
              selectedCategories: [],
              selectedSegments: [],
            },
          ],
        };
      }
      return group;
    });
    onChange('ruleGroups', updatedGroups);
  };

  const deleteRule = (groupId: string, ruleId: string) => {
    const updatedGroups = schemeRulesState.ruleGroups.map((group) => {
      if (group.id === groupId) {
        const updatedRules = group.rules.filter((rule) => rule.id !== ruleId);
        // Ensure at least one rule per group
        if (updatedRules.length === 0) {
          return group; // Don't delete if it's the last rule
        }
        return {
          ...group,
          rules: updatedRules,
        };
      }
      return group;
    });
    onChange('ruleGroups', updatedGroups);
  };

  const updateRule = (
    groupId: string,
    ruleId: string,
    updates: Partial<SchemeRule>
  ) => {
    const updatedGroups = schemeRulesState.ruleGroups.map((group) => {
      if (group.id === groupId) {
        return {
          ...group,
          rules: group.rules.map((rule) =>
            rule.id === ruleId ? { ...rule, ...updates } : rule
          ),
        };
      }
      return group;
    });
    onChange('ruleGroups', updatedGroups);
  };

  const updateGroupOperator = (
    groupId: string,
    ruleIndex: number,
    operator: 'AND' | 'OR'
  ) => {
    const updatedGroups = schemeRulesState.ruleGroups.map((group) => {
      if (group.id === groupId) {
        // Update the operator for the rule at the specified index
        // The operator is between this rule and the next one
        const updatedRules = group.rules.map((rule, index) => {
          if (index === ruleIndex) {
            return rule; // The operator belongs to this rule position
          }
          return rule;
        });
        return {
          ...group,
          rules: updatedRules,
          groupOperator: operator,
        };
      }
      return group;
    });
    onChange('ruleGroups', updatedGroups);
  };

  const handleDragEnd = (groupId: string, result: DropResult) => {
    if (!result.destination) return;

    const updatedGroups = schemeRulesState.ruleGroups.map((group) => {
      if (group.id === groupId) {
        const reorderedRules = Array.from(group.rules);
        const [removed] = reorderedRules.splice(result.source.index, 1);
        reorderedRules.splice(result.destination!.index, 0, removed);
        return {
          ...group,
          rules: reorderedRules,
        };
      }
      return group;
    });
    onChange('ruleGroups', updatedGroups);
  };

  const getRuleOptions = (ruleType: SchemeRule['ruleType']) => {
    switch (ruleType) {
      case 'Categories':
        return mockCategories;
      case 'Product/SKU':
        return mockProducts;
      case 'Customer Segments':
        return mockCustomerSegments;
      default:
        return [];
    }
  };

  const validateRules = (): boolean => {
    return schemeRulesState.ruleGroups.every((group) => group.rules.length > 0);
  };

  const getValidationErrors = (): string[] => {
    const errors: string[] = [];
    schemeRulesState.ruleGroups.forEach((group, groupIndex) => {
      if (group.rules.length === 0) {
        errors.push(`${group.name} must have at least one rule`);
      }
    });
    return errors;
  };

  return {
    schemeRulesState,
    onChange,
    addRuleGroup,
    deleteRuleGroup,
    addRule,
    deleteRule,
    updateRule,
    updateGroupOperator,
    updateGroupOperatorBetweenGroups,
    handleDragEnd,
    getRuleOptions,
    validateRules,
    getValidationErrors,
  };
};
