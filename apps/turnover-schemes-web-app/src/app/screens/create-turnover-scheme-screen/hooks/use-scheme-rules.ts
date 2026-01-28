import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DropResult } from 'react-beautiful-dnd';
import _ from 'lodash';

export interface SchemeRule {
  id: string;
  ruleType:
    | 'Categories'
    | 'Product/SKU'
    | 'Customer Segments'
    | 'Repeat Frequency'
    | ''; // Empty string for unselected rule type
  selectedValue: string;
  selectedCategories?: string[]; // For Categories rule type - array of category IDs
  selectedSegments?: string[]; // For Customer Segments rule type - array of segment IDs
  selectedProducts?: string[]; // For Product/SKU rule type - array of product IDs
  productPoints?: Record<string, number>; // For Product/SKU rule type when schemeType is 'points' - map of productId to points
  repeatFrequency?: string; // For Repeat Frequency rule type
}

// Maximum number of rules allowed per group
export const MAX_RULES_PER_GROUP = 4;

export interface SchemeRuleGroup {
  id: string;
  name: string;
  rules: SchemeRule[];
  groupOperator: 'ANY' | 'ALL';
  subGroups?: SchemeRuleGroup[];
  subGroupOperators?: ('ANY' | 'ALL')[];
}

export interface SchemeRulesState {
  ruleGroups: SchemeRuleGroup[];
  groupOperators: ('ANY' | 'ALL')[]; // Operators between groups
}

const initialSchemeRulesState: SchemeRulesState = {
  ruleGroups: [
    {
      id: uuidv4(),
      name: 'Group 1',
      groupOperator: 'ALL',
      rules: [
        {
          id: uuidv4(),
          ruleType: 'Categories',
          selectedValue: '',
          selectedCategories: [],
          selectedSegments: undefined,
          selectedProducts: undefined,
          repeatFrequency: undefined,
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

export const repeatFrequencyOptions = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'Quarterly', value: 'quarterly' },
  { label: 'Yearly', value: 'yearly' },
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
    // New groups start with Categories as the first available type
    const newGroup: SchemeRuleGroup = {
      id: uuidv4(),
      name: `Group ${schemeRulesState.ruleGroups.length + 1}`,
      groupOperator: 'ANY',
      rules: [
        {
          id: uuidv4(),
          ruleType: 'Categories',
          selectedValue: '',
          selectedCategories: [],
          selectedSegments: undefined,
          selectedProducts: undefined,
          repeatFrequency: undefined,
        },
      ],
    };
    const newOperators: ('ANY' | 'ALL')[] = [
      ...schemeRulesState.groupOperators,
      'ANY',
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
      name: `Group ${index + 1}`,
    }));
    setSchemeRulesState((prev) => ({
      ...prev,
      ruleGroups: renamedGroups,
      groupOperators: updatedOperators,
    }));
  };

  const updateGroupOperatorBetweenGroups = (
    groupIndex: number,
    operator: 'ANY' | 'ALL'
  ) => {
    const updatedOperators = [...schemeRulesState.groupOperators];
    updatedOperators[groupIndex] = operator;
    setSchemeRulesState((prev) => ({
      ...prev,
      groupOperators: updatedOperators,
    }));
  };

  // Helper function to get the first available rule type for a group
  const getFirstAvailableRuleType = (
    existingRules: SchemeRule[]
  ): SchemeRule['ruleType'] => {
    const allRuleTypes: SchemeRule['ruleType'][] = [
      'Categories',
      'Product/SKU',
      'Customer Segments',
      'Repeat Frequency',
    ];
    const usedRuleTypes = existingRules
      .filter((rule) => rule.ruleType)
      .map((rule) => rule.ruleType);

    // Find the first rule type that's not already used
    const availableType = allRuleTypes.find(
      (type) => !usedRuleTypes.includes(type)
    );

    // Return the first available type, or 'Categories' if all are used (shouldn't happen normally)
    return availableType || 'Categories';
  };

  const addRule = (groupId: string) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === groupId) {
          // If the group has sub-groups, add the rule to the first sub-group instead
          if (group.subGroups && group.subGroups.length > 0) {
            const updatedSubGroups = [...group.subGroups];
            const targetSubGroup = updatedSubGroups[0];

            // Check if max rules limit is reached
            if (targetSubGroup.rules.length >= MAX_RULES_PER_GROUP) {
              return group; // Don't add more rules
            }

            // Add new rule with empty ruleType - user will select from dropdown
            updatedSubGroups[0] = {
              ...targetSubGroup,
              rules: [
                ...targetSubGroup.rules,
                {
                  id: uuidv4(),
                  ruleType: '', // Empty - user will select
                  selectedValue: '',
                  selectedCategories: undefined,
                  selectedSegments: undefined,
                  selectedProducts: undefined,
                  repeatFrequency: undefined,
                },
              ],
            };
            return {
              ...group,
              subGroups: updatedSubGroups,
            };
          }

          // Check if max rules limit is reached
          if (group.rules.length >= MAX_RULES_PER_GROUP) {
            return group; // Don't add more rules
          }

          // Otherwise, add to the group's rules with empty ruleType - user will select from dropdown
          return {
            ...group,
            rules: [
              ...group.rules,
              {
                id: uuidv4(),
                ruleType: '', // Empty - user will select
                selectedValue: '',
                selectedCategories: undefined,
                selectedSegments: undefined,
                selectedProducts: undefined,
                repeatFrequency: undefined,
              },
            ],
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const deleteRule = (groupId: string, ruleId: string) => {
    // Prevent deleting the first rule in the first group
    if (
      schemeRulesState.ruleGroups.length > 0 &&
      schemeRulesState.ruleGroups[0].id === groupId &&
      schemeRulesState.ruleGroups[0].rules.length > 0 &&
      schemeRulesState.ruleGroups[0].rules[0].id === ruleId
    ) {
      return; // Don't allow deleting the first rule in the first group
    }

    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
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
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const updateRule = (
    groupId: string,
    ruleId: string,
    updates: Partial<SchemeRule>
  ) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            rules: group.rules.map((rule) =>
              rule.id === ruleId ? { ...rule, ...updates } : rule
            ),
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const updateGroupOperator = (groupId: string, operator: 'ANY' | 'ALL') => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            groupOperator: operator,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const handleDragEnd = (groupId: string, result: DropResult) => {
    if (!result.destination) return;

    const updateGroupRules = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === groupId) {
          const reorderedRules = Array.from(group.rules);
          const [removed] = reorderedRules.splice(result.source.index, 1);
          reorderedRules.splice(result.destination!.index, 0, removed);
          return {
            ...group,
            rules: reorderedRules,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroupRules(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroupRules(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  // Helper function to find and update a group recursively
  const findAndUpdateGroup = (
    groups: SchemeRuleGroup[],
    groupId: string,
    updater: (group: SchemeRuleGroup) => SchemeRuleGroup
  ): SchemeRuleGroup[] => {
    return groups.map((group) => {
      if (group.id === groupId) {
        return updater(group);
      }
      if (group.subGroups && group.subGroups.length > 0) {
        return {
          ...group,
          subGroups: findAndUpdateGroup(group.subGroups, groupId, updater),
        };
      }
      return group;
    });
  };

  // Helper function to find and delete a group recursively
  const findAndDeleteGroup = (
    groups: SchemeRuleGroup[],
    groupId: string
  ): SchemeRuleGroup[] => {
    return groups
      .filter((group) => group.id !== groupId)
      .map((group) => {
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: findAndDeleteGroup(group.subGroups, groupId),
          };
        }
        return group;
      });
  };

  const addSubGroup = (parentGroupId: string) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === parentGroupId) {
          const subGroups = group.subGroups || [];
          const subGroupOperators = group.subGroupOperators || [];
          const existingRules = group.rules || [];

          // If this is the first sub-group and there are existing rules, wrap them in a sub-group
          let newSubGroups = [...subGroups];
          let newSubGroupOperators = [...subGroupOperators];

          if (subGroups.length === 0 && existingRules.length > 0) {
            // Wrap existing rules into the first sub-group (x.1)
            const firstSubGroup: SchemeRuleGroup = {
              id: uuidv4(),
              name: `${group.name}.1`,
              groupOperator: group.groupOperator, // Preserve the parent's operator
              rules: existingRules,
            };
            newSubGroups.push(firstSubGroup);
            newSubGroupOperators.push('ANY'); // Default operator between sub-groups
          }

          // Calculate the next subgroup number (1-based index)
          const nextSubGroupNumber = newSubGroups.length + 1;
          // For new sub-group, start with Categories as the first rule type
          const newSubGroup: SchemeRuleGroup = {
            id: uuidv4(),
            name: `${group.name}.${nextSubGroupNumber}`,
            groupOperator: 'ALL',
            rules: [
              {
                id: uuidv4(),
                ruleType: 'Categories',
                selectedValue: '',
                selectedCategories: [],
                selectedSegments: undefined,
                selectedProducts: undefined,
                repeatFrequency: undefined,
              },
            ],
          };
          newSubGroups.push(newSubGroup);
          newSubGroupOperators.push('ANY');

          return {
            ...group,
            rules: [], // Clear parent rules since they're now in sub-groups
            subGroups: newSubGroups,
            subGroupOperators: newSubGroupOperators,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  // Helper function to recursively rename nested subgroups
  const renameNestedSubGroups = (
    subGroup: SchemeRuleGroup,
    parentName: string
  ): SchemeRuleGroup => {
    const renamedSubGroup = {
      ...subGroup,
      name: parentName,
    };

    if (subGroup.subGroups && subGroup.subGroups.length > 0) {
      renamedSubGroup.subGroups = subGroup.subGroups.map(
        (nestedSubGroup, index) => {
          const nestedParentName = `${parentName}.${index + 1}`;
          return renameNestedSubGroups(nestedSubGroup, nestedParentName);
        }
      );
    }

    return renamedSubGroup;
  };

  const deleteSubGroup = (parentGroupId: string, subGroupId: string) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === parentGroupId) {
          const subGroups = group.subGroups || [];
          const subGroupOperators = group.subGroupOperators || [];
          const subGroupIndex = subGroups.findIndex(
            (sg) => sg.id === subGroupId
          );

          if (subGroupIndex === -1) return group;

          const updatedSubGroups = subGroups.filter(
            (sg) => sg.id !== subGroupId
          );
          const updatedOperators = subGroupOperators.filter(
            (_, index) => index !== subGroupIndex - 1
          );

          // Rename remaining sub-groups and their nested subgroups recursively
          const renamedSubGroups = updatedSubGroups.map((sg, index) => {
            const newName = `${group.name}.${index + 1}`;
            return renameNestedSubGroups(sg, newName);
          });

          return {
            ...group,
            subGroups: renamedSubGroups,
            subGroupOperators: updatedOperators,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const updateSubGroupOperator = (
    parentGroupId: string,
    subGroupId: string,
    operator: 'ANY' | 'ALL'
  ) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === parentGroupId) {
          const subGroups = (group.subGroups || []).map((sg) =>
            sg.id === subGroupId ? { ...sg, groupOperator: operator } : sg
          );
          return {
            ...group,
            subGroups,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
    onChange('ruleGroups', updatedGroups);
  };

  const updateSubGroupOperatorBetweenSubGroups = (
    parentGroupId: string,
    subGroupIndex: number,
    operator: 'ANY' | 'ALL'
  ) => {
    const updateGroup = (groups: SchemeRuleGroup[]): SchemeRuleGroup[] => {
      return groups.map((group) => {
        if (group.id === parentGroupId) {
          const subGroupOperators = [...(group.subGroupOperators || [])];
          subGroupOperators[subGroupIndex] = operator;
          return {
            ...group,
            subGroupOperators,
          };
        }
        if (group.subGroups && group.subGroups.length > 0) {
          return {
            ...group,
            subGroups: updateGroup(group.subGroups),
          };
        }
        return group;
      });
    };

    const updatedGroups = updateGroup(schemeRulesState.ruleGroups);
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
      case 'Repeat Frequency':
        return repeatFrequencyOptions;
      default:
        return [];
    }
  };

  // Helper function to recursively validate a group (including sub-groups)
  const validateGroupRecursive = (group: SchemeRuleGroup): boolean => {
    const hasSubGroups =
      group.subGroups &&
      Array.isArray(group.subGroups) &&
      group.subGroups.length > 0;

    if (hasSubGroups) {
      // If group has sub-groups, validate each sub-group
      return group.subGroups.every((subGroup) =>
        validateGroupRecursive(subGroup)
      );
    } else {
      // If group has no sub-groups, validate its direct rules
      return group.rules && group.rules.length > 0;
    }
  };

  const validateRules = (): boolean => {
    return schemeRulesState.ruleGroups.every((group) =>
      validateGroupRecursive(group)
    );
  };

  // Helper function to recursively get validation errors for a group
  const getGroupValidationErrors = (
    group: SchemeRuleGroup,
    groupPath: string = ''
  ): string[] => {
    const errors: string[] = [];
    const hasSubGroups =
      group.subGroups &&
      Array.isArray(group.subGroups) &&
      group.subGroups.length > 0;

    if (hasSubGroups) {
      // If group has sub-groups, check each sub-group
      group.subGroups.forEach((subGroup, subGroupIndex) => {
        const subGroupPath = groupPath
          ? `${groupPath}.${subGroupIndex + 1}`
          : `${group.name}.${subGroupIndex + 1}`;
        const subGroupErrors = getGroupValidationErrors(subGroup, subGroupPath);
        errors.push(...subGroupErrors);
      });
    } else {
      // If group has no sub-groups, check its direct rules
      if (!group.rules || group.rules.length === 0) {
        const groupName = groupPath || group.name;
        errors.push(`${groupName} must have at least one rule`);
      }
    }
    return errors;
  };

  const getValidationErrors = (): string[] => {
    const errors: string[] = [];
    schemeRulesState.ruleGroups.forEach((group) => {
      const groupErrors = getGroupValidationErrors(group, group.name);
      errors.push(...groupErrors);
    });
    return errors;
  };

  return {
    schemeRulesState,
    setSchemeRulesState,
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
    addSubGroup,
    deleteSubGroup,
    updateSubGroupOperator,
    updateSubGroupOperatorBetweenSubGroups,
  };
};
