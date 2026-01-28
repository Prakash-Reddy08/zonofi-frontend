import React, {
  useEffect,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Button } from '@mui/material';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS, globalStyles, CustomSvg } from '@zonofi/shared';
import {
  useSchemeRules,
  SchemeRulesState,
  SchemeRuleGroup,
  MAX_RULES_PER_GROUP,
} from '../../hooks/use-scheme-rules';
import { CategorySelector } from '@zonofi/commerce-products-stack';
import {
  useGetCategoriesMutation,
  useAppSelector,
  getWorkspaceId,
  getPrincipalWorkspaceDetails,
  useLazyGetAllGroupsQuery,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { CustomerSegmentSelector } from './customer-segment-selector';
import { ProductSelector } from './product-selector';
import './scheme-rules-section.scss';

export interface SchemeRulesSectionRef {
  getRulesState: () => SchemeRulesState;
}

export interface SchemeRulesSectionProps {
  onChange?: () => void;
  initialData?: any;
  schemeType?: string; // 'points' or 'value'
}

export const SchemeRulesSection = forwardRef<
  SchemeRulesSectionRef,
  SchemeRulesSectionProps
>((props, ref) => {
  const { onChange, initialData, schemeType = 'value' } = props;
  const {
    schemeRulesState,
    addRuleGroup,
    deleteRuleGroup,
    addRule,
    deleteRule,
    updateRule,
    updateGroupOperator,
    updateGroupOperatorBetweenGroups,
    handleDragEnd,
    getRuleOptions,
    addSubGroup,
    deleteSubGroup,
    updateSubGroupOperator,
    setSchemeRulesState,
  } = useSchemeRules();

  // Category fetching
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [categories, setCategories] = useState<
    Array<{ id: number; name: string; parentId: number; chidrens: boolean }>
  >([]);

  // Customer Segments fetching
  const [getAllGroups, getAllGroupsResponse] = useLazyGetAllGroupsQuery();
  const [segmentFolders, setSegmentFolders] = useState<any[]>([]);
  const [segmentGroups, setSegmentGroups] = useState<any[]>([]);
  const [routeFolders, setRouteFolders] = useState<any[]>([]);
  const [routeGroups, setRouteGroups] = useState<any[]>([]);
  const [lifecycleFolders, setLifecycleFolders] = useState<any[]>([]);
  const [lifecycleGroups, setLifecycleGroups] = useState<any[]>([]);

  // Products fetching for edit mode (to convert product IDs to variant IDs)
  const [getProductsList] = useGetProductsListMutation();

  useEffect(() => {
    // Fetch categories when component mounts
    listCategoriesAPI({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      toplevelOnly: false,
      includeProductCount: true,
    });

    // Fetch customer segments, routes, and lifecycle groups when component mounts
    getAllGroups({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['SEGMENT', 'ROUTE', 'CUSTOMER_LIFE_CYCLE'],
    });
  }, [workspaceId]);

  // Initialize with initial data when editing
  useEffect(() => {
    if (initialData && setSchemeRulesState) {
      // Check if data is in JSON Rules Engine format (has 'any' or 'all' key)
      const isJsonRulesEngineFormat = initialData.any || initialData.all;

      let transformedState: SchemeRulesState;

      if (isJsonRulesEngineFormat) {
        // Parse JSON Rules Engine format: { "any": [...] } or { "all": [...] }
        // Can be nested: { "any": [{ "any": [...] }, { "all": [...] }] }
        const operatorKey = initialData.any ? 'any' : 'all';
        const items = initialData[operatorKey] || [];
        const betweenGroupsOperator = operatorKey === 'all' ? 'ALL' : 'ANY';

        // Map fact names to rule types
        const factToRuleType: Record<
          string,
          | 'Categories'
          | 'Product/SKU'
          | 'Customer Segments'
          | 'Repeat Frequency'
        > = {
          categories: 'Categories',
          customerSegmentIds: 'Customer Segments',
          sku: 'Product/SKU',
          productId: 'Product/SKU', // New format uses productId instead of sku
          repeatFrequency: 'Repeat Frequency',
        };

        // Helper function to check if an item is a group (has 'any' or 'all' key) or a rule (has 'fact' key)
        const isGroup = (item: any): boolean => {
          return item && (item.any || item.all) && !item.fact;
        };

        // Helper function to safely convert to number, avoiding NaN
        const safeNumber = (value: any): number | undefined => {
          if (value === null || value === undefined || value === '') {
            return undefined;
          }
          const num = Number(value);
          return isNaN(num) ? undefined : num;
        };

        // Helper function to transform a rule
        const transformRule = (rule: any, ruleIndex: number) => {
          const ruleType = factToRuleType[rule.fact] || 'Categories';
          const values = Array.isArray(rule.value) ? rule.value : [rule.value];

          const baseRule: any = {
            id: `rule-${ruleIndex}`,
            ruleType: ruleType,
            selectedValue: '',
            selectedCategories:
              ruleType === 'Categories'
                ? (values
                    .map((v: any) => safeNumber(v))
                    .filter((v: any) => v !== undefined) as number[])
                : undefined,
            selectedSegments:
              ruleType === 'Customer Segments'
                ? values.filter((v: any) => v !== null && v !== undefined)
                : undefined,
            selectedProducts:
              ruleType === 'Product/SKU'
                ? (values
                    .map((v: any) => safeNumber(v))
                    .filter((v: any) => v !== undefined) as number[])
                : undefined,
            repeatFrequency:
              ruleType === 'Repeat Frequency'
                ? values[0] || rule.value
                : undefined,
            // Store the fact type to know if we need to convert product IDs to variant IDs
            _factType: rule.fact,
          };

          // If rule has points array (for points scheme type), convert to productPoints map
          if (
            ruleType === 'Product/SKU' &&
            rule.points &&
            Array.isArray(rule.points)
          ) {
            const productPointsMap: Record<string, number> = {};
            rule.points.forEach((pointItem: any) => {
              if (pointItem.id && pointItem.points !== undefined) {
                productPointsMap[String(pointItem.id)] =
                  Number(pointItem.points) || 0;
              }
            });
            baseRule.productPoints = productPointsMap;
          }

          return baseRule;
        };

        // Helper function to recursively parse a group structure
        const parseGroupRecursive = (
          groupData: any,
          groupIndex: number,
          parentName: string = '',
          parentPath: string = ''
        ): any => {
          const operatorKey = groupData.any ? 'any' : 'all';
          const items = groupData[operatorKey] || [];
          const groupOperator = operatorKey === 'all' ? 'ALL' : 'ANY';
          const groupName = parentName
            ? `${parentName}.${groupIndex}`
            : `Group ${groupIndex}`;
          const groupPath = parentPath
            ? `${parentPath}-${groupIndex}`
            : `group-${groupIndex}`;

          // Check if items are groups or rules
          const firstItemIsGroup = items.length > 0 && isGroup(items[0]);

          if (firstItemIsGroup) {
            // This group has sub-groups
            const subGroups: any[] = [];
            const subGroupOperators: ('ANY' | 'ALL')[] = [];

            items.forEach((subGroupItem: any, subGroupIndex: number) => {
              const parsedSubGroup = parseGroupRecursive(
                subGroupItem,
                subGroupIndex + 1,
                groupName,
                groupPath
              );
              subGroups.push(parsedSubGroup);

              // Add operator between sub-groups (except for the last sub-group)
              if (subGroupIndex < items.length - 1) {
                subGroupOperators.push(groupOperator);
              }
            });

            return {
              id: groupPath,
              name: groupName,
              groupOperator: groupOperator,
              rules: [], // Groups with sub-groups have empty rules array
              subGroups: subGroups,
              subGroupOperators: subGroupOperators,
            };
          } else {
            // This group has direct rules
            const transformedRules = items.map(
              (rule: any, ruleIndex: number) => ({
                ...transformRule(rule, ruleIndex),
                id: `${groupPath}-rule-${ruleIndex}`,
              })
            );

            return {
              id: groupPath,
              name: groupName,
              groupOperator: groupOperator,
              rules: transformedRules,
            };
          }
        };

        // Check if items are groups or rules
        const firstItemIsGroup = items.length > 0 && isGroup(items[0]);

        if (firstItemIsGroup) {
          // Multiple groups structure: { "any": [{ "any": [...] }, { "all": [...] }] }
          const ruleGroups: any[] = [];
          const groupOperators: ('ANY' | 'ALL')[] = [];

          items.forEach((groupItem: any, groupIndex: number) => {
            const parsedGroup = parseGroupRecursive(groupItem, groupIndex + 1);
            ruleGroups.push(parsedGroup);

            // Add operator between groups (except for the last group)
            if (groupIndex < items.length - 1) {
              groupOperators.push(betweenGroupsOperator);
            }
          });

          transformedState = {
            ruleGroups: ruleGroups,
            groupOperators: groupOperators,
          };
        } else {
          // Single group structure: { "any": [rule1, rule2] } or { "all": [rule1, rule2] }
          const groupOperator = betweenGroupsOperator;
          const transformedRules = items.map(
            (rule: any, ruleIndex: number) => ({
              ...transformRule(rule, ruleIndex),
              id: `group-0-rule-${ruleIndex}`,
            })
          );

          transformedState = {
            ruleGroups: [
              {
                id: 'group-0',
                name: 'Group 1',
                groupOperator: groupOperator,
                rules: transformedRules,
              },
            ],
            groupOperators: [],
          };
        }
      } else {
        // Legacy format with ruleGroups (for backward compatibility)
        transformedState = {
          ruleGroups:
            initialData.ruleGroups?.map((group: any, groupIndex: number) => ({
              id: group.id || `group-${groupIndex}`,
              name: group.name || `Group ${groupIndex + 1}`,
              groupOperator: group.groupOperator || 'ALL',
              rules:
                group.rules?.map((rule: any, ruleIndex: number) => {
                  // Determine rule type based on what data is present
                  let ruleType:
                    | 'Categories'
                    | 'Product/SKU'
                    | 'Customer Segments'
                    | 'Repeat Frequency' = 'Categories';
                  if (rule.categoryIds && rule.categoryIds.length > 0) {
                    ruleType = 'Categories';
                  } else if (
                    rule.productVariantIds &&
                    rule.productVariantIds.length > 0
                  ) {
                    ruleType = 'Product/SKU';
                  } else if (rule.segmentIds && rule.segmentIds.length > 0) {
                    ruleType = 'Customer Segments';
                  } else if (rule.repeatFrequency) {
                    ruleType = 'Repeat Frequency';
                  } else if (rule.ruleType) {
                    ruleType = rule.ruleType;
                  }

                  return {
                    id: rule.id || `rule-${groupIndex}-${ruleIndex}`,
                    ruleType: ruleType,
                    selectedValue: '',
                    selectedCategories:
                      rule.categoryIds ||
                      (ruleType === 'Categories' ? [] : undefined),
                    selectedSegments:
                      rule.segmentIds ||
                      (ruleType === 'Customer Segments' ? [] : undefined),
                    selectedProducts:
                      rule.productVariantIds ||
                      (ruleType === 'Product/SKU' ? [] : undefined),
                    repeatFrequency:
                      rule.repeatFrequency ||
                      (ruleType === 'Repeat Frequency' ? '' : undefined),
                  };
                }) || [],
            })) || [],
          groupOperators: initialData.groupOperators || [],
        };
      }

      setSchemeRulesState(transformedState);
    }
  }, [initialData, setSchemeRulesState]);

  // No conversion needed - ProductSelector now stores product IDs directly

  useEffect(() => {
    if (listCategoriesAPIResponse?.data?.individualCategories) {
      const formattedCategories =
        listCategoriesAPIResponse.data.individualCategories.map((cat) => ({
          id: cat.id,
          name: cat.name,
          parentId: cat.parentId,
          chidrens: cat.children?.length > 0,
        }));
      setCategories(formattedCategories);
    }
  }, [listCategoriesAPIResponse]);

  useEffect(() => {
    if (getAllGroupsResponse?.isSuccess && getAllGroupsResponse?.data) {
      // Handle SEGMENT
      const segmentData = getAllGroupsResponse.data.find(
        (x) => x?.groupType === 'SEGMENT'
      );
      if (segmentData) {
        setSegmentFolders(segmentData.folders || []);
        setSegmentGroups(segmentData.rootCustomerGroups || []);
      }

      // Handle ROUTE
      const routeData = getAllGroupsResponse.data.find(
        (x) => x?.groupType === 'ROUTE'
      );
      if (routeData) {
        setRouteFolders(routeData.folders || []);
        setRouteGroups(routeData.rootCustomerGroups || []);
      }

      // Handle CUSTOMER_LIFE_CYCLE
      const lifecycleData = getAllGroupsResponse.data.find(
        (x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE'
      );
      if (lifecycleData) {
        setLifecycleFolders(lifecycleData.folders || []);
        setLifecycleGroups(lifecycleData.rootCustomerGroups || []);
      }
    }
  }, [getAllGroupsResponse]);

  // Expose state via ref
  useImperativeHandle(ref, () => ({
    getRulesState: () => schemeRulesState,
  }));

  // Notify parent when rules state changes - debounced to prevent excessive re-renders
  useEffect(() => {
    if (onChange) {
      const timeoutId = setTimeout(() => {
        onChange();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [schemeRulesState, onChange]);

  const [globalOperator, setGlobalOperator] = useState<'ALL' | 'ANY'>('ALL');

  // Recursive component to render groups and sub-groups
  const renderGroup = (
    group: SchemeRuleGroup,
    parentGroupId: string | null,
    level: number = 0,
    groupIndex: number = 0,
    totalGroups: number = 1
  ) => {
    const isNested = level > 0;
    const hasSubGroups = group.subGroups && group.subGroups.length > 0;

    return (
      <React.Fragment key={group.id}>
        <div
          className={`scheme-rule-group ${isNested ? 'scheme-rule-sub-group' : ''}`}
          style={isNested ? {} : {}}
        >
          <div className="scheme-rule-group-header">
            <div className="scheme-rule-group-header-left">
              <CustomSvg
                svg={SHARED_SVGS.DragHandle}
                width={14}
                height={14}
                className="scheme-rule-group-drag-handle"
                colors={{ fill: '#000000' }}
              />
              <GetString
                text={group.name}
                fontSize={isNested ? '12px' : '14px'}
                fontStyle="semibold"
                style={{ lineHeight: isNested ? '16px' : '20px' }}
              />
              <div className="scheme-rule-group-operator-header">
                <ZoSelect
                  title=""
                  value={group.groupOperator}
                  options={[
                    { label: 'ANY', value: 'ANY' },
                    { label: 'ALL', value: 'ALL' },
                  ]}
                  placeholder=""
                  onSelectValue={(selectedValue) => {
                    if (parentGroupId) {
                      updateSubGroupOperator(
                        parentGroupId,
                        group.id,
                        selectedValue as 'ANY' | 'ALL'
                      );
                    } else {
                      updateGroupOperator(
                        group.id,
                        selectedValue as 'ANY' | 'ALL'
                      );
                    }
                  }}
                  selectInputStyle={{
                    fontSize: '12px',
                    fontFamily: 'Segoe-UI-SemiBold',
                    paddingRight: '0px',
                    border: 'none',
                  }}
                  customInputStyle={{
                    width: 'auto',
                    minWidth: '60px',
                    height: '28px',
                    backgroundColor:
                      group.groupOperator === 'ALL' ? '#CCEFE0' : '#CEEAF9',
                    borderRadius: '4px',
                    fontSize: '12px',
                    paddingRight: '0px',
                    paddingLeft: '10px',
                    border: 'none',
                    borderColor: 'transparent',
                  }}
                  fontSize={12}
                  required={true}
                />
              </div>
            </div>
            <div className="scheme-rule-group-header-right">
              <img
                src={SHARED_SVGS.DeleteIconNew as string}
                alt="delete"
                className="scheme-rule-group-delete"
                onClick={() => {
                  if (parentGroupId) {
                    deleteSubGroup(parentGroupId, group.id);
                  } else {
                    deleteRuleGroup(group.id);
                  }
                }}
                style={{
                  cursor:
                    !parentGroupId &&
                    groupIndex === 0 &&
                    schemeRulesState.ruleGroups.length === 1
                      ? 'not-allowed'
                      : 'pointer',
                  opacity:
                    !parentGroupId &&
                    groupIndex === 0 &&
                    schemeRulesState.ruleGroups.length === 1
                      ? 0.5
                      : 1,
                  pointerEvents:
                    !parentGroupId &&
                    groupIndex === 0 &&
                    schemeRulesState.ruleGroups.length === 1
                      ? 'none'
                      : 'auto',
                }}
              />
            </div>
          </div>

          <div className="scheme-rule-group-content">
            <DragDropContext
              onDragEnd={(result) => handleDragEnd(group.id, result)}
            >
              <Droppable droppableId={`rules-${group.id}`}>
                {(provided) => (
                  <div className="scheme-rules-wrapper">
                    {group.rules.length > 0 && (
                      <div className="scheme-rules-tree-connector" />
                    )}
                    <div
                      className="scheme-rules-container"
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                    >
                      {group.rules.map((rule, ruleIndex) => (
                        <React.Fragment key={rule.id}>
                          <Draggable draggableId={rule.id} index={ruleIndex}>
                            {(provided, snapshot) => (
                              <div
                                className={`scheme-rule-item ${
                                  snapshot.isDragging ? 'dragging' : ''
                                }`}
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                              >
                                <div
                                  className="scheme-rule-drag-handle"
                                  {...provided.dragHandleProps}
                                >
                                  <CustomSvg
                                    svg={SHARED_SVGS.DragHandle}
                                    width={14}
                                    height={14}
                                    className="scheme-rule-drag-handle-icon"
                                    colors={{ fill: '#000000' }}
                                  />
                                </div>

                                <div className="scheme-rule-fields">
                                  <ZoSelect
                                    customZoContainerStyle={{
                                      flex: '0 0 169px',
                                      minWidth: '169px',
                                      maxWidth: '169px',
                                    }}
                                    title=""
                                    value={rule.ruleType}
                                    options={(() => {
                                      // Get all rule types that are already selected in this group (excluding current rule)
                                      const usedRuleTypes = group.rules
                                        .filter(
                                          (r) => r.id !== rule.id && r.ruleType
                                        )
                                        .map((r) => r.ruleType);

                                      const allOptions = [
                                        ...(schemeType !== 'points'
                                          ? [
                                              {
                                                label: 'Categories',
                                                value: 'Categories',
                                              },
                                            ]
                                          : []),
                                        {
                                          label: 'Product/SKU',
                                          value: 'Product/SKU',
                                        },
                                        {
                                          label: 'Customer Segments',
                                          value: 'Customer Segments',
                                        },
                                        {
                                          label: 'Repeat Frequency',
                                          value: 'Repeat Frequency',
                                        },
                                      ];

                                      // Filter out already used rule types (except if it's the current rule's type)
                                      return allOptions.filter(
                                        (option) =>
                                          !usedRuleTypes.includes(
                                            option.value as any
                                          ) || option.value === rule.ruleType
                                      );
                                    })()}
                                    placeholder="Select Rule Type"
                                    onSelectValue={(selectedValue) => {
                                      updateRule(group.id, rule.id, {
                                        ruleType: selectedValue as any,
                                        selectedValue: '',
                                        selectedCategories:
                                          selectedValue === 'Categories'
                                            ? []
                                            : undefined,
                                        selectedSegments:
                                          selectedValue === 'Customer Segments'
                                            ? []
                                            : undefined,
                                        selectedProducts:
                                          selectedValue === 'Product/SKU'
                                            ? []
                                            : undefined,
                                        productPoints:
                                          selectedValue === 'Product/SKU'
                                            ? {}
                                            : undefined,
                                      } as any);
                                    }}
                                    customInputStyle={{
                                      width: '100%',
                                      height: '36px',
                                      backgroundColor: '#fff',
                                      border: '1px solid #d9d9d9',
                                      borderRadius: '6px',
                                      padding: '8px',
                                    }}
                                    selectInputStyle={{
                                      fontSize: '14px',
                                      fontFamily: 'Segoe-UI-Regular',
                                    }}
                                    required={true}
                                  />

                                  {rule.ruleType === '' ? (
                                    <div className="scheme-rule-value-selector">
                                      <div
                                        style={{
                                          flex: 1,
                                          height: '36px',
                                          backgroundColor: '#f5f5f5',
                                          border: '1px solid #d9d9d9',
                                          borderRadius: '6px',
                                          padding: '8px 12px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          color: '#8c8c8c',
                                          fontSize: '14px',
                                          fontFamily: 'Segoe-UI-Regular',
                                          boxSizing: 'border-box',
                                        }}
                                      >
                                        Select a rule type first
                                      </div>
                                    </div>
                                  ) : rule.ruleType === 'Categories' ? (
                                    <div className="scheme-rule-value-selector">
                                      <CategorySelector
                                        selectedCategories={(
                                          rule.selectedCategories || []
                                        ).map((id: any) => String(id))}
                                        onChange={(selectedCategories) => {
                                          updateRule(group.id, rule.id, {
                                            selectedCategories,
                                          });
                                        }}
                                        availableCategories={categories}
                                        isLoading={
                                          listCategoriesAPIResponse.isLoading
                                        }
                                        placeholder="Select category"
                                      />
                                    </div>
                                  ) : rule.ruleType === 'Customer Segments' ? (
                                    <div className="scheme-rule-value-selector">
                                      <CustomerSegmentSelector
                                        selectedSegments={
                                          rule.selectedSegments || []
                                        }
                                        onChange={(selectedSegments) => {
                                          updateRule(group.id, rule.id, {
                                            selectedSegments,
                                          });
                                        }}
                                        folders={[
                                          ...segmentFolders,
                                          ...routeFolders,
                                          ...lifecycleFolders,
                                        ]}
                                        channels={[
                                          ...segmentGroups,
                                          ...routeGroups,
                                          ...lifecycleGroups,
                                        ]}
                                        isLoading={
                                          getAllGroupsResponse.isLoading
                                        }
                                      />
                                    </div>
                                  ) : rule.ruleType === 'Product/SKU' ? (
                                    <div className="scheme-rule-value-selector">
                                      <ProductSelector
                                        selectedProducts={(
                                          rule.selectedProducts || []
                                        ).map((id: any) => String(id))}
                                        onChange={(selectedProducts) => {
                                          updateRule(group.id, rule.id, {
                                            selectedProducts,
                                          });
                                        }}
                                        schemeType={schemeType}
                                        productPoints={
                                          (rule as any).productPoints || {}
                                        }
                                        onProductPointsChange={(points) => {
                                          updateRule(group.id, rule.id, {
                                            productPoints: points,
                                          } as any);
                                        }}
                                      />
                                    </div>
                                  ) : rule.ruleType === 'Repeat Frequency' ? (
                                    <div className="scheme-rule-frequency-input">
                                      <input
                                        type="number"
                                        min="1"
                                        placeholder="Enter frequency value"
                                        value={rule.repeatFrequency || ''}
                                        onChange={(e) => {
                                          updateRule(group.id, rule.id, {
                                            repeatFrequency: e.target.value,
                                            selectedValue: e.target.value,
                                          });
                                        }}
                                        className="frequency-number-input primary-font-regular"
                                        style={{
                                          flex: 1,
                                          height: '36px',
                                          backgroundColor: '#fff',
                                          border: '1px solid #d9d9d9',
                                          borderRadius: '6px',
                                          padding: '8px 12px',
                                          fontSize: '14px',
                                          fontFamily: 'Segoe-UI-Regular',
                                          outline: 'none',
                                          width: '100%',
                                        }}
                                      />
                                    </div>
                                  ) : (
                                    <ZoSelect
                                      title=""
                                      value={rule.selectedValue}
                                      options={getRuleOptions(
                                        rule.ruleType
                                      ).map((option) => ({
                                        label: option.label,
                                        value: option.value,
                                      }))}
                                      placeholder="Select"
                                      onSelectValue={(selectedValue) => {
                                        updateRule(group.id, rule.id, {
                                          selectedValue,
                                        });
                                      }}
                                      customInputStyle={{
                                        flex: 1,
                                        height: '36px',
                                        backgroundColor: '#fff',
                                        border: '1px solid #d9d9d9',
                                        borderRadius: '6px',
                                        padding: '8px',
                                      }}
                                      selectInputStyle={{
                                        fontSize: '14px',
                                        fontFamily: 'Segoe-UI-Regular',
                                        color: '#8c8c8c',
                                      }}
                                      required={true}
                                    />
                                  )}
                                </div>

                                <div className="scheme-rule-delete">
                                  <img
                                    src={SHARED_SVGS.CloseIconNew as string}
                                    alt="close"
                                    className="scheme-rule-close-icon"
                                    onClick={() =>
                                      deleteRule(group.id, rule.id)
                                    }
                                    style={{
                                      cursor:
                                        groupIndex === 0 && ruleIndex === 0
                                          ? 'not-allowed'
                                          : 'pointer',
                                      opacity:
                                        groupIndex === 0 && ruleIndex === 0
                                          ? 0.5
                                          : 1,
                                      pointerEvents:
                                        groupIndex === 0 && ruleIndex === 0
                                          ? 'none'
                                          : 'auto',
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                          </Draggable>
                        </React.Fragment>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </DragDropContext>

            {/* Render sub-groups */}
            {hasSubGroups && (
              <div className="scheme-rule-sub-groups-container">
                {group.subGroups!.map((subGroup, subGroupIndex) => (
                  <React.Fragment key={subGroup.id}>
                    {renderGroup(
                      subGroup,
                      group.id,
                      level + 1,
                      subGroupIndex,
                      group.subGroups!.length
                    )}
                    {subGroupIndex < group.subGroups!.length - 1 && (
                      <div className="scheme-rule-sub-group-divider-container">
                        <div className="scheme-rule-sub-group-divider" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            <div className="scheme-rule-group-actions">
              {/* Hide Add Rule button when group has subgroups or max rules reached */}
              {!hasSubGroups && (
                <button
                  className={`scheme-rule-action-button ${group.rules.length >= MAX_RULES_PER_GROUP ? 'disabled' : ''}`}
                  onClick={() => addRule(group.id)}
                  disabled={group.rules.length >= MAX_RULES_PER_GROUP}
                  title={
                    group.rules.length >= MAX_RULES_PER_GROUP
                      ? `Maximum ${MAX_RULES_PER_GROUP} rules allowed per group`
                      : 'Add Rule'
                  }
                >
                  <img
                    src={SHARED_SVGS.AddCircle}
                    width={20}
                    height={20}
                    alt=""
                    style={{
                      opacity:
                        group.rules.length >= MAX_RULES_PER_GROUP ? 0.5 : 1,
                    }}
                  />
                  <span>Add Rule</span>
                </button>
              )}
              <button
                className="scheme-rule-action-button"
                onClick={() => addSubGroup(group.id)}
              >
                <img
                  src={SHARED_SVGS.AddCircle}
                  width={20}
                  height={20}
                  alt=""
                />
                <span>Add Sub-Group</span>
              </button>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  };

  return (
    <div className="scheme-rules-section">
      <div className="scheme-rules-section-header">
        <div className="scheme-rules-section-header-left">
          <GetString
            text="Scheme Rules"
            fontSize="16px"
            fontStyle="semibold"
            style={{ lineHeight: '22px' }}
          />
          <GetString
            text="Your scheme will be applied to the following applied rules"
            fontSize="14px"
            fontColor="#8C8C8C"
            style={{ lineHeight: '20px' }}
          />
        </div>
        <div className="scheme-rules-section-header-right">
          <ZoSelect
            title=""
            value={globalOperator}
            options={[
              { label: 'ALL', value: 'ALL' },
              { label: 'ANY', value: 'ANY' },
            ]}
            placeholder=""
            onSelectValue={(selectedValue) => {
              setGlobalOperator(selectedValue as 'ALL' | 'ANY');
            }}
            selectInputStyle={{
              fontSize: '12px',
              fontFamily: 'Segoe-UI-SemiBold',
              paddingRight: '0px',
              border: 'none',
            }}
            customInputStyle={{
              width: 'auto',
              minWidth: '60px',
              height: '32px',
              backgroundColor: '#CCEFE0',
              borderRadius: '4px',
              fontSize: '12px',
              paddingRight: '0px',
              paddingLeft: '10px',
              border: 'none',
              borderColor: 'transparent',
            }}
            fontSize={12}
            required={true}
          />
        </div>
      </div>

      <div className="scheme-rules-groups">
        {schemeRulesState.ruleGroups.map((group, groupIndex) => (
          <React.Fragment key={group.id}>
            {renderGroup(
              group,
              null,
              0,
              groupIndex,
              schemeRulesState.ruleGroups.length
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        className="scheme-rule-action-button scheme-add-group-button"
        onClick={addRuleGroup}
      >
        <img src={SHARED_SVGS.AddCircle} width={20} height={20} alt="" />
        <span>Add Group</span>
      </button>
    </div>
  );
});
