import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Hoverable, SHARED_SVGS } from '@zonofi/shared';
import {
  DualButton,
  GetString,
  ZoDatePicker,
  ZoInputText,
} from '@zonofi/zo-components';
import { SchemeRulesSection } from './components/scheme-rules-section';
import { SchemeActionsSection } from './components/scheme-actions-section';
import { SchemeAttachmentsSection } from './components/scheme-attachments-section';
import './create-turnover-scheme-screen.scss';
import dayjs from 'dayjs';
import {
  useCreateTurnoverSchemeMutation,
  useUpdateTurnoverSchemeMutation,
  useLazyGetTurnoverSchemeByIdQuery,
  useCreateTurnoverSchemeActionsMutation,
  useDeleteTurnoverSchemeActionsMutation,
  useLazyGetTurnoverSchemeActionsBySchemeIdQuery,
} from '@zonofi/graph-ql-store';
import {
  useAppSelector,
  getWorkspaceId,
  dispatch,
  updateActionToastData,
  updateActionToastDataVisibility,
  getActionToastData,
  MultiToastType,
  useGetProductsListMutation,
  useLazyGetTurnoverConfigQuery,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '@zonofi/seller-design-system';

export const CreateTurnoverSchemeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionToastData = useAppSelector(getActionToastData);

  // Edit and clone mode detection
  const editSchemeId = searchParams.get('edit');
  const cloneSchemeId = searchParams.get('clone');
  const isEditMode = !!editSchemeId;
  const isCloneMode = !!cloneSchemeId;
  const schemeIdToLoad = editSchemeId || cloneSchemeId;

  const [schemeData, setSchemeData] = useState({
    schemeName: '',
    schemeCode: '',
    description: '',
    fromDate: '',
    toDate: '',
  });
  const [showJsonView, setShowJsonView] = useState(false);
  const [jsonPayload, setJsonPayload] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  // Initial data for child components (used in edit mode)
  const [initialRulesData, setInitialRulesData] = useState<any>(null);
  const [initialActionsData, setInitialActionsData] = useState<any[]>([]);

  // Workspace-level setting: scheme type (point-based or amount-based)
  // The workspace setting determines if schemes are point-based or amount-based
  // - In edit/clone mode: read from schemeDetails.type ('POINTS' or 'VALUE')
  // - In create mode: use schemeTypeFromConfig from API
  const [isPointBased, setIsPointBased] = useState<boolean>(false);

  // State to force re-render when child components change
  const [childComponentsVersion, setChildComponentsVersion] = useState(0);

  // Refs for child components
  const rulesRef = useRef<{ getRulesState: () => any }>(null);
  const actionsRef = useRef<{ getActions: () => any[] }>(null);
  const attachmentsRef = useRef<{
    getAttachments: () => any[];
    uploadAttachments: (entityId: string) => Promise<string[]>;
  }>(null);

  // GraphQL mutation hooks
  const [
    createTurnoverScheme,
    { isLoading: isCreating, isSuccess: isCreated, isError: createError },
  ] = useCreateTurnoverSchemeMutation();
  const [
    updateTurnoverScheme,
    { isLoading: isUpdating, isSuccess: isUpdated, isError: updateError },
  ] = useUpdateTurnoverSchemeMutation();
  const [
    fetchSchemeById,
    { data: schemeDetails, isLoading: isFetchingScheme },
  ] = useLazyGetTurnoverSchemeByIdQuery();
  const [
    fetchActionsBySchemeId,
    { data: actionsData, isLoading: isFetchingActions },
  ] = useLazyGetTurnoverSchemeActionsBySchemeIdQuery();
  const [createTurnoverSchemeActions] =
    useCreateTurnoverSchemeActionsMutation();
  const [deleteTurnoverSchemeActions] =
    useDeleteTurnoverSchemeActionsMutation();
  const [getProductsList] = useGetProductsListMutation();
  const [fetchTurnoverConfig, { isLoading: isLoadingConfig }] =
    useLazyGetTurnoverConfigQuery();

  const isLoading = isCreating || isUpdating;

  // Fetch scheme type from config settings
  const [schemeTypeFromConfig, setSchemeTypeFromConfig] = useState<
    'POINTS' | 'VALUE' | null
  >(null);

  // Fetch scheme type on mount
  useEffect(() => {
    const fetchSchemeType = async () => {
      if (!workspaceId) {
        return;
      }

      try {
        const response = await fetchTurnoverConfig({
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();

        // Extract scheme type from config.schema_type
        // Map "Value based" -> "VALUE", "Points based" -> "POINTS"
        const schemaType = (response?.config as any)?.schema_type;
        if (schemaType) {
          const normalizedType = schemaType.toLowerCase().trim();
          if (normalizedType.includes('point')) {
            setSchemeTypeFromConfig('POINTS');
          } else if (normalizedType.includes('value')) {
            setSchemeTypeFromConfig('VALUE');
          } else {
            // Default to 'VALUE' if unknown
            setSchemeTypeFromConfig('VALUE');
          }
        } else {
          // Default to 'VALUE' if not found
          setSchemeTypeFromConfig('VALUE');
        }
      } catch (error) {
        console.error('Error fetching scheme type from config:', error);
        // Default to 'VALUE' on error
        setSchemeTypeFromConfig('VALUE');
      }
    };

    fetchSchemeType();
  }, [workspaceId, fetchTurnoverConfig]);

  const showToast = (
    title: string,
    description: string,
    type: MultiToastType
  ) => {
    dispatch(
      updateActionToastData({
        visibility: true,
        title,
        description,
        type,
      })
    );

    const timer = setTimeout(() => {
      dispatch(
        updateActionToastData({
          visibility: false,
          title: '',
          description: '',
          type,
        })
      );
    }, 3000);

    return () => clearTimeout(timer);
  };

  // Fetch scheme details when in edit or clone mode
  useEffect(() => {
    if ((isEditMode || isCloneMode) && schemeIdToLoad && workspaceId) {
      fetchSchemeById({
        sellerWorkspaceId: workspaceId,
        schemeId: schemeIdToLoad,
      });
    }
  }, [isEditMode, isCloneMode, schemeIdToLoad, workspaceId, fetchSchemeById]);

  // Populate form with fetched scheme data
  useEffect(() => {
    if (schemeDetails && (isEditMode || isCloneMode) && !isDataLoaded) {
      // Set basic scheme data
      // For clone mode, append " (Copy)" to the name and generate a new code
      const schemeName = isCloneMode
        ? `${schemeDetails.name || ''} (Copy)`
        : schemeDetails.name || '';
      const schemeCode = isCloneMode
        ? `${schemeDetails.code || ''}_COPY_${Date.now()}`
        : schemeDetails.code || '';
      setUploadedFileName(schemeDetails.fileName || '');

      // Check scheme type (POINTS or VALUE) - use from schemeDetails if available, otherwise use schemeTypeFromConfig
      const schemeType =
        (schemeDetails as any).type || schemeTypeFromConfig || 'VALUE';
      const isPointBasedScheme = schemeType === 'POINTS';
      setIsPointBased(isPointBasedScheme);

      setSchemeData({
        schemeName,
        schemeCode,
        description: schemeDetails.description || '',
        fromDate: schemeDetails.start_date
          ? dayjs(schemeDetails.start_date).format('YYYY-MM-DD')
          : '',
        toDate: schemeDetails.end_date
          ? dayjs(schemeDetails.end_date).format('YYYY-MM-DD')
          : '',
      });

      // Set initial rules data from scheme_rule
      if (schemeDetails.scheme_rule) {
        setInitialRulesData(schemeDetails.scheme_rule);
      }

      // Fetch actions data (for point-based schemes)
      // Note: Slabs are now workspace-level, not scheme-level
      if (isPointBasedScheme && schemeIdToLoad) {
        fetchActionsBySchemeId({
          sellerWorkspaceId: workspaceId,
          schemeId: schemeIdToLoad,
        });
      } else {
        setInitialActionsData([]);
        setIsDataLoaded(true);
      }
    }
  }, [
    schemeDetails,
    isEditMode,
    isCloneMode,
    isDataLoaded,
    schemeIdToLoad,
    workspaceId,
    fetchActionsBySchemeId,
  ]);

  // Populate actions data when fetched
  useEffect(() => {
    if (actionsData && actionsData.length > 0 && !isDataLoaded) {
      const formattedActions = actionsData.map((action, index) => ({
        id: action.id || String(index + 1),
        purchaseQuantity: action.quantity?.toString() || '',
        points: action.points?.toString() || '',
        quantityMultiplier: action.quantity_multiplier ? true : false,
      }));
      setInitialActionsData(formattedActions);
      setIsDataLoaded(true);
    } else if (actionsData && actionsData.length === 0 && !isDataLoaded) {
      // No actions found, initialize with empty array
      setInitialActionsData([]);
      setIsDataLoaded(true);
    }
  }, [actionsData, isDataLoaded]);

  // Update isPointBased when schemeTypeFromConfig changes (for create mode)
  useEffect(() => {
    if (!isEditMode && !isCloneMode && schemeTypeFromConfig) {
      setIsPointBased(schemeTypeFromConfig === 'POINTS');
    }
  }, [schemeTypeFromConfig, isEditMode, isCloneMode]);

  useEffect(() => {
    if (isCreated) {
      return showToast(
        'Success',
        'Turnover Scheme Created Successfully',
        MultiToastType.SUCCESS
      );
    }

    if (createError) {
      return showToast(
        'Error',
        'Failed to create Scheme',
        MultiToastType.ERROR
      );
    }

    if (isUpdated) {
      return showToast(
        'Success',
        'Turnover Scheme Updated Successfully',
        MultiToastType.SUCCESS
      );
    }

    if (updateError) {
      return showToast(
        'Error',
        'Failed to update Scheme',
        MultiToastType.ERROR
      );
    }
  }, [isCreated, createError, isUpdated, updateError]);

  // Callback to notify parent when child components change
  const handleChildComponentChange = useCallback(() => {
    setChildComponentsVersion((prev) => prev + 1);
  }, []);

  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  // Check if form is valid
  const isFormValid = () => {
    console.log('=== isFormValid Debug Start ===');

    // Check basic fields
    console.log('1. Basic Fields Check:');
    console.log(
      '  - schemeName:',
      schemeData.schemeName,
      '| Valid:',
      !!schemeData.schemeName
    );
    console.log(
      '  - schemeCode:',
      schemeData.schemeCode,
      '| Valid:',
      !!schemeData.schemeCode
    );
    console.log(
      '  - fromDate:',
      schemeData.fromDate,
      '| Valid:',
      !!schemeData.fromDate
    );
    console.log(
      '  - toDate:',
      schemeData.toDate,
      '| Valid:',
      !!schemeData.toDate
    );

    if (
      !schemeData.schemeName ||
      !schemeData.schemeCode ||
      !schemeData.fromDate ||
      !schemeData.toDate
    ) {
      console.log('❌ FAILED: Basic fields validation');
      console.log('=== isFormValid Debug End ===');
      return false;
    }
    console.log('✅ PASSED: Basic fields validation');

    // Check rules - at least one rule group with valid rules
    console.log('2. Rules Check:');
    const rulesState = rulesRef.current?.getRulesState();
    console.log('  - rulesRef.current exists:', !!rulesRef.current);
    console.log('  - rulesState:', rulesState);
    console.log('  - ruleGroups:', rulesState?.ruleGroups);
    console.log('  - ruleGroups length:', rulesState?.ruleGroups?.length);

    if (
      !rulesState ||
      !rulesState.ruleGroups ||
      rulesState.ruleGroups.length === 0
    ) {
      console.log('❌ FAILED: Rules state validation - no rule groups found');
      console.log('=== isFormValid Debug End ===');
      return false;
    }
    console.log('✅ PASSED: Rules state has rule groups');

    // Helper function to validate a single rule
    const validateRule = (rule: any): boolean => {
      if (!rule.ruleType) {
        return false;
      }

      if (rule.ruleType === 'Categories') {
        return rule.selectedCategories && rule.selectedCategories.length > 0;
      } else if (rule.ruleType === 'Customer Segments') {
        return rule.selectedSegments && rule.selectedSegments.length > 0;
      } else if (rule.ruleType === 'Product/SKU') {
        return rule.selectedProducts && rule.selectedProducts.length > 0;
      } else if (rule.ruleType === 'Repeat Frequency') {
        return (
          rule.repeatFrequency &&
          String(rule.repeatFrequency).trim() !== '' &&
          !isNaN(Number(rule.repeatFrequency)) &&
          Number(rule.repeatFrequency) > 0
        );
      }
      return false;
    };

    // Helper function to recursively validate a group (including sub-groups)
    const validateGroup = (group: any, groupPath: string = ''): boolean => {
      const hasSubGroups =
        group.subGroups &&
        Array.isArray(group.subGroups) &&
        group.subGroups.length > 0;

      if (hasSubGroups) {
        // If group has sub-groups, validate each sub-group
        console.log(`  ${groupPath} has sub-groups:`, group.subGroups.length);
        const allSubGroupsValid = group.subGroups.every(
          (subGroup: any, subGroupIndex: number) => {
            const subGroupPath = `${groupPath}.${subGroupIndex + 1}`;
            console.log(`    Validating sub-group ${subGroupPath}:`, {
              name: subGroup.name,
              rulesCount: subGroup.rules?.length,
            });
            return validateGroup(subGroup, subGroupPath);
          }
        );
        console.log(`  ${groupPath} all sub-groups valid:`, allSubGroupsValid);
        return allSubGroupsValid;
      } else {
        // If group has no sub-groups, validate its direct rules
        console.log(`  ${groupPath} has direct rules:`, group.rules?.length);
        if (!group.rules || group.rules.length === 0) {
          console.log(`    ❌ ${groupPath} has no rules`);
          return false;
        }

        const allRulesValid = group.rules.every(
          (rule: any, ruleIndex: number) => {
            const ruleValid = validateRule(rule);
            console.log(
              `    Rule ${ruleIndex} (${rule.ruleType}) valid:`,
              ruleValid
            );
            return ruleValid;
          }
        );

        console.log(`  ${groupPath} all rules valid:`, allRulesValid);
        return allRulesValid;
      }
    };

    // Check if all rule groups have at least one valid rule
    console.log('3. Rule Groups Validation:');
    const hasValidRules = rulesState.ruleGroups.every(
      (group: any, groupIndex: number) => {
        console.log(`  - Group ${groupIndex} (${group.name}):`, {
          hasSubGroups: !!(group.subGroups && group.subGroups.length > 0),
          rulesCount: group.rules?.length || 0,
          subGroupsCount: group.subGroups?.length || 0,
        });

        const groupValid = validateGroup(group, `Group ${groupIndex + 1}`);
        console.log(`  Group ${groupIndex} valid:`, groupValid);
        return groupValid;
      }
    );

    console.log('  - hasValidRules:', hasValidRules);
    if (!hasValidRules) {
      console.log('❌ FAILED: Rule groups validation');
      console.log('=== isFormValid Debug End ===');
      return false;
    }
    console.log('✅ PASSED: Rule groups validation');

    // Check slabs or actions based on scheme type
    if (isPointBased) {
      // For point-based schemes, validate actions
      console.log('4. Actions Check (Point-based):');
      const actions = actionsRef.current?.getActions() || [];
      console.log('  - actionsRef.current exists:', !!actionsRef.current);
      console.log('  - actions:', actions);
      console.log('  - actions length:', actions.length);

      if (actions.length === 0) {
        console.log('❌ FAILED: No actions found');
        console.log('=== isFormValid Debug End ===');
        return false;
      }
      console.log('✅ PASSED: Actions exist');

      console.log('5. Actions Validation:');
      // Every action must be valid (have both purchaseQuantity and points)
      const allActionsValid = actions.every((action: any, index: number) => {
        const purchaseQuantityValid =
          action.purchaseQuantity && action.purchaseQuantity.trim() !== '';
        const pointsValid = action.points && action.points.trim() !== '';
        const actionValid = purchaseQuantityValid && pointsValid;

        console.log(`  - Action ${index}:`, {
          purchaseQuantity: action.purchaseQuantity,
          purchaseQuantityValid,
          points: action.points,
          pointsValid,
          actionValid,
        });

        return actionValid;
      });

      console.log('  - allActionsValid:', allActionsValid);
      if (!allActionsValid) {
        console.log(
          '❌ FAILED: Not all actions are valid - every action must have both purchase quantity and points'
        );
        console.log('=== isFormValid Debug End ===');
        return false;
      }
      console.log(
        '✅ PASSED: All actions validation - every action is complete'
      );
    } else {
      // For amount-based schemes, slabs are now workspace-level
      // No validation needed at scheme level
      console.log(
        '4. Amount-based scheme: Slabs are workspace-level, no validation needed'
      );
      console.log('✅ PASSED: Amount-based scheme validation');
    }

    console.log('✅✅✅ FORM IS VALID ✅✅✅');
    console.log('=== isFormValid Debug End ===');
    return true;
  };

  const handleSave = async () => {
    // Clear any previous error
    setErrorMessage(null);

    // Collect all form data
    const rulesState = rulesRef.current?.getRulesState();
    const actions = isPointBased ? actionsRef.current?.getActions() || [] : [];
    const attachments = attachmentsRef.current?.getAttachments() || [];

    // Build the scheme_rule in JSON Rules Engine format
    // Convert rules to the format: { "any": [...] } or { "all": [...] }
    // Preserves group structure when multiple groups exist
    const buildSchemeRule = async () => {
      if (!rulesState?.ruleGroups || rulesState.ruleGroups.length === 0) {
        return { any: [] };
      }

      // Helper function to convert a rule to JSON Rules Engine format
      const convertRuleToEngineFormat = (rule: any) => {
        if (
          rule.ruleType === 'Categories' &&
          rule.selectedCategories?.length > 0
        ) {
          return {
            fact: 'categories',
            operator: 'intersects',
            value: rule.selectedCategories.map((id: any) => String(id)),
          };
        } else if (
          rule.ruleType === 'Customer Segments' &&
          rule.selectedSegments?.length > 0
        ) {
          return {
            fact: 'customerSegmentIds',
            operator: 'intersects',
            value: rule.selectedSegments.map((id: any) => String(id)),
          };
        } else if (
          rule.ruleType === 'Product/SKU' &&
          rule.selectedProducts?.length > 0
        ) {
          // selectedProducts now contains product IDs directly (not variant IDs)
          const productIds = rule.selectedProducts.map((id: any) => String(id));

          if (productIds.length > 0) {
            return {
              fact: 'productId',
              operator: 'in',
              value: productIds,
            };
          }
        } else if (
          rule.ruleType === 'Repeat Frequency' &&
          rule.repeatFrequency
        ) {
          return {
            fact: 'repeatFrequency',
            operator: 'lessThan',
            value: String(rule.repeatFrequency),
          };
        }
        return null;
      };

      // Helper function to check if a converted group is empty
      const isGroupEmpty = (convertedGroup: any): boolean => {
        if (!convertedGroup) return true;
        const operatorKey = convertedGroup.any ? 'any' : 'all';
        const items = convertedGroup[operatorKey] || [];
        return items.length === 0;
      };

      // Helper function to recursively convert a group (including sub-groups) to JSON Rules Engine format
      const convertGroupToEngineFormat = (group: any): any | null => {
        const hasSubGroups =
          group.subGroups &&
          Array.isArray(group.subGroups) &&
          group.subGroups.length > 0;

        if (hasSubGroups) {
          // If group has sub-groups, convert each sub-group recursively
          const convertedSubGroups = group.subGroups
            .map((subGroup: any) => convertGroupToEngineFormat(subGroup))
            .filter(
              (converted: any) => converted !== null && !isGroupEmpty(converted)
            );

          // If all sub-groups are empty, return null
          if (convertedSubGroups.length === 0) {
            return null;
          }

          // Determine the operator for this group
          const groupOperator = group.groupOperator || 'ANY';
          const operatorKey = groupOperator === 'ALL' ? 'all' : 'any';

          // Return the group structure with sub-groups
          return { [operatorKey]: convertedSubGroups };
        } else {
          // If group has no sub-groups, convert its direct rules
          const groupRules: any[] = [];

          if (group.rules && Array.isArray(group.rules)) {
            group.rules.forEach((rule: any) => {
              const convertedRule = convertRuleToEngineFormat(rule);
              if (convertedRule) {
                groupRules.push(convertedRule);
              }
            });
          }

          // If no valid rules, return null
          if (groupRules.length === 0) {
            return null;
          }

          // Determine the operator for this group
          const groupOperator = group.groupOperator || 'ANY';
          const operatorKey = groupOperator === 'ALL' ? 'all' : 'any';

          // Return the group structure with rules
          return { [operatorKey]: groupRules };
        }
      };

      // Convert each group to JSON Rules Engine format and filter out empty groups
      const convertedGroups = rulesState.ruleGroups
        .map((group: any) => convertGroupToEngineFormat(group))
        .filter(
          (converted: any) => converted !== null && !isGroupEmpty(converted)
        );

      // If no valid groups, return empty structure
      if (convertedGroups.length === 0) {
        return { any: [] };
      }

      // If there's only one group, return it directly
      if (convertedGroups.length === 1) {
        return convertedGroups[0];
      }

      // If there are multiple groups, combine them using the operators between groups
      // groupOperators array has operators between groups (e.g., [ANY] means Group1 ANY Group2)
      // For now, we'll use the first operator or default to 'any'
      // If all operators are the same, use that; otherwise default to 'any'
      const betweenGroupsOperator = rulesState.groupOperators?.[0] || 'ANY';
      const betweenOperatorKey =
        betweenGroupsOperator === 'ALL' ? 'all' : 'any';

      return { [betweenOperatorKey]: convertedGroups };
    };

    const schemeRule = await buildSchemeRule();

    // Format dates to YYYY-MM-DD
    const formatDate = (date: string) => {
      if (!date) return undefined;
      return dayjs(date).format('YYYY-MM-DD');
    };

    // Build actions for point-based schemes - format for API
    // Note: Slabs are now workspace-level, not scheme-level
    const formattedActions = isPointBased
      ? actions
          .filter((action: any) => action.purchaseQuantity && action.points)
          .map((action: any) => {
            const cleanPurchaseQuantity = String(
              action.purchaseQuantity
            ).replace(/,/g, '');
            const cleanPoints = String(action.points).replace(/,/g, '');
            return {
              quantity: Number(cleanPurchaseQuantity) || 0,
              points: Number(cleanPoints) || 0,
              quantity_multiplier: action.quantityMultiplier ? 1 : null,
              contribution: null, // Optional field
            };
          })
      : [];

    // Build the payload for API (for debugging view)
    const payload: any = {
      code: schemeData.schemeCode,
      name: schemeData.schemeName,
      description: schemeData.description,
      start_date: formatDate(schemeData.fromDate),
      end_date: formatDate(schemeData.toDate),
      workspace_id: workspaceId,
      scheme_rule: schemeRule,
      type: isPointBased ? 'POINTS' : 'VALUE',
      attachments: attachments.map((attachment: any) => ({
        fileName: attachment.name,
        fileType: attachment.type,
      })),
    };

    // Actions are now stored in turnover_scheme_actions table
    // They are handled separately after scheme creation/update

    // Set for JSON view (optional - for debugging)
    setJsonPayload(payload);

    // Call the GraphQL API
    const actionText = isEditMode
      ? 'Updating'
      : isCloneMode
        ? 'Cloning'
        : 'Creating';
    console.log(`🚀 ${actionText} turnover scheme with payload:`, payload);

    try {
      if (isEditMode && editSchemeId && !isCloneMode) {
        // Update existing scheme
        const updateResponse = await updateTurnoverScheme({
          sellerWorkspaceId: workspaceId,
          input: {
            id: editSchemeId,
            code: schemeData.schemeCode,
            name: schemeData.schemeName,
            description: schemeData.description || undefined,
            start_date: formatDate(schemeData.fromDate) || '',
            end_date: formatDate(schemeData.toDate),
            scheme_rule: schemeRule,
            type: isPointBased ? 'POINTS' : 'VALUE',
          } as any,
        }).unwrap();

        // Upload attachments after scheme update
        const updatedSchemeId =
          updateResponse?.update_turnover_scheme_by_pk?.id ||
          updateResponse?.update_turnover_scheme?.returning?.[0]?.id ||
          editSchemeId;

        // Handle actions for point-based schemes
        if (isPointBased && updatedSchemeId) {
          // Delete existing actions
          await deleteTurnoverSchemeActions({
            sellerWorkspaceId: workspaceId,
            schemeId: updatedSchemeId,
          }).unwrap();

          // Create new actions if any
          if (formattedActions.length > 0) {
            await createTurnoverSchemeActions({
              sellerWorkspaceId: workspaceId,
              input: {
                data: formattedActions.map((action) => ({
                  scheme_id: updatedSchemeId,
                  workspace_id: workspaceId,
                  type: 'POINTS' as const,
                  quantity: action.quantity,
                  points: action.points,
                  quantity_multiplier: action.quantity_multiplier,
                  contribution: action.contribution,
                })),
              },
            }).unwrap();
            console.log('✅ Updated scheme actions successfully!');
          }
        }

        if (
          updatedSchemeId &&
          attachments.length > 0 &&
          attachmentsRef.current?.uploadAttachments &&
          attachments?.[0]?.file
        ) {
          const documentUrls =
            await attachmentsRef.current.uploadAttachments(updatedSchemeId);

          // Update scheme with fileName(s) in fileName column
          if (documentUrls.length > 0) {
            // Extract filenames from URLs and join with comma if multiple
            const fileNames = documentUrls.map((url) => {
              // Extract filename from URL (last part after /)
              const parts = url.split('/');
              return parts[parts.length - 1] || url;
            });
            const fileName = fileNames.join(',');
            await updateTurnoverScheme({
              sellerWorkspaceId: workspaceId,
              input: {
                id: updatedSchemeId,
                fileName: fileName,
              } as any, // Type assertion needed until TypeScript types refresh
            }).unwrap();
            console.log(
              '✅ Updated scheme with fileName(s) in fileName column'
            );
          }
        }

        console.log('✅ Scheme updated successfully!');
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Success',
            description: 'Scheme updated successfully',
            type: MultiToastType.SUCCESS,
          })
        );
      } else {
        // Create new scheme
        const createResponse = await createTurnoverScheme({
          sellerWorkspaceId: workspaceId,
          input: {
            code: schemeData.schemeCode,
            name: schemeData.schemeName,
            description: schemeData.description || undefined,
            start_date: formatDate(schemeData.fromDate) || '',
            end_date: formatDate(schemeData.toDate),
            workspace_id: workspaceId,
            scheme_rule: schemeRule,
            type: isPointBased ? 'POINTS' : 'VALUE',
          } as any,
        }).unwrap();

        // Upload attachments after scheme creation
        const schemeId =
          createResponse?.insert_turnover_scheme?.returning?.[0]?.id;

        // Handle actions for point-based schemes
        // Note: Slabs are now workspace-level, not scheme-level
        if (isPointBased && schemeId && formattedActions.length > 0) {
          await createTurnoverSchemeActions({
            sellerWorkspaceId: workspaceId,
            input: {
              data: formattedActions.map((action) => ({
                scheme_id: schemeId,
                workspace_id: workspaceId,
                type: 'POINTS' as const,
                quantity: action.quantity,
                points: action.points,
                quantity_multiplier: action.quantity_multiplier,
                contribution: action.contribution,
              })),
            },
          }).unwrap();
          console.log('✅ Created scheme actions successfully!');
        }

        if (
          schemeId &&
          attachments.length > 0 &&
          attachmentsRef.current?.uploadAttachments
        ) {
          const documentUrls =
            await attachmentsRef.current.uploadAttachments(schemeId);

          // Update scheme with fileName(s) in fileName column
          if (documentUrls.length > 0) {
            // Extract filenames from URLs and join with comma if multiple
            const fileNames = documentUrls.map((url) => {
              // Extract filename from URL (last part after /)
              const parts = url.split('/');
              return parts[parts.length - 1] || url;
            });
            const fileName = fileNames.join(',');
            await updateTurnoverScheme({
              sellerWorkspaceId: workspaceId,
              input: {
                id: schemeId,
                fileName: fileName,
              } as any, // Type assertion needed until TypeScript types refresh
            }).unwrap();
            console.log(
              '✅ Updated scheme with fileName(s) in fileName column'
            );
          }
        }

        console.log('✅ Scheme created successfully!');
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Success',
            description: 'Scheme created successfully',
            type: MultiToastType.SUCCESS,
          })
        );
      }

      // Auto-hide toast after 3 seconds
      setTimeout(() => {
        dispatch(
          updateActionToastData({
            visibility: false,
            title: '',
            description: '',
            type: MultiToastType.SUCCESS,
          })
        );
      }, 3000);

      // Navigate back
      navigate(-1);
    } catch (err: any) {
      const errorAction = isEditMode
        ? 'update'
        : isCloneMode
          ? 'clone'
          : 'create';
      console.error(`❌ Failed to ${errorAction} scheme:`, err);
      // Extract error message
      const message =
        err?.data?.message ||
        err?.message ||
        err?.error ||
        `Failed to ${errorAction} scheme. Please try again.`;
      setErrorMessage(message);
      // Show error toast
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: message,
          type: MultiToastType.ERROR,
        })
      );
      // Auto-hide toast after 3 seconds
      setTimeout(() => {
        dispatch(
          updateActionToastData({
            visibility: false,
            title: '',
            description: '',
            type: MultiToastType.ERROR,
          })
        );
      }, 3000);
    }
  };

  const handleChange = (key: string, value: string) => {
    setSchemeData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="create-turnover-scheme-screen">
      {/* Header */}
      <div className="create-turnover-scheme-header">
        <div className="create-turnover-scheme-header-left">
          <Hoverable>
            {(isHovered) => (
              <div
                className="create-turnover-scheme-header-back-btn"
                style={{
                  backgroundColor: isHovered ? '#ebf6fd' : 'transparent',
                }}
                onClick={handleClose}
              >
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt="back"
                  style={{ width: 20, height: 20 }}
                />
              </div>
            )}
          </Hoverable>
          <GetString
            text={
              isEditMode
                ? 'Edit Scheme'
                : isCloneMode
                  ? 'Clone Scheme'
                  : 'Create Scheme'
            }
            fontSize="16px"
            fontStyle="semibold"
          />
        </div>
        <div className="create-turnover-scheme-header-right">
          <DualButton
            secondary={{
              text: isLoading ? 'Saving...' : 'Save',
              onClick: handleSave,
              styles: {
                padding: '12px 32px',
                width: 194,
                backgroundColor: isLoading ? '#87CEEB' : '#32A7E8',
                color: '#fff',
              },
              font: 'semibold',
              borderRadius: '4px',
              disabled: !isFormValid() || isLoading,
            }}
            primary={{
              text: 'Cancel',
              onClick: handleCancel,
              styles: {
                padding: '12px 16px',
                width: 194,
                borderRadius: '4px',
                border: '1px solid #32A7E8',
                backgroundColor: 'transparent',
                color: '#32A7E8',
              },
              font: 'semibold',
              borderRadius: '4px',
            }}
          />
        </div>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div
          className="error-banner"
          style={{
            backgroundColor: '#FEE2E2',
            border: '1px solid #EF4444',
            borderRadius: '8px',
            padding: '12px 16px',
            margin: '16px 24px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#DC2626', fontSize: '14px' }}>❌</span>
            <span style={{ color: '#DC2626', fontSize: '14px' }}>
              {errorMessage}
            </span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#DC2626',
              fontSize: '18px',
              padding: '0',
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Loading State for Edit/Clone Mode */}
      {isFetchingScheme && (isEditMode || isCloneMode) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '40px',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #32A7E8',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }}
          />
          <GetString
            text="Loading scheme details..."
            fontSize="14px"
            fontColor="#8C8C8C"
          />
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
        </div>
      )}

      {/* Content */}
      {!isFetchingScheme && showJsonView && (
        <div className="create-turnover-scheme-content">
          <div className="json-view-container">
            <div className="json-view-header">
              <GetString
                text="Payload JSON"
                fontSize="16px"
                fontStyle="semibold"
              />
              <GetString
                text="Sample payload to be sent to backend"
                fontSize="14px"
                fontColor="#8C8C8C"
              />
            </div>
            <pre className="json-view-content">
              {JSON.stringify(jsonPayload, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {!isFetchingScheme && !showJsonView && (
        <div className="create-turnover-scheme-content">
          {/* Scheme Details Card */}
          <div className="scheme-details-card">
            <div className="scheme-details-card-header">
              <GetString
                text="Scheme Details"
                fontSize="16px"
                fontStyle="semibold"
              />
              <GetString
                text="Enter your scheme details"
                fontSize="14px"
                fontColor="#8C8C8C"
              />
            </div>
            <div className="scheme-details-card-form">
              {/* Row 1: Scheme Name & Scheme Code */}
              <div className="scheme-details-card-row">
                <div className="form-field">
                  <ZoInputText
                    name="Scheme Name"
                    title="Scheme Name"
                    value={schemeData.schemeName}
                    inputFieldProps={{
                      name: 'Scheme Name',
                      value: schemeData.schemeName,
                      onChange: (e) =>
                        handleChange('schemeName', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={true}
                    onFocus={() => {}}
                    onBlur={() => {}}
                  />
                </div>
                <div className="form-field">
                  <ZoInputText
                    name="Scheme Code"
                    title="Scheme Code"
                    value={schemeData.schemeCode}
                    inputFieldProps={{
                      name: 'Scheme Code',
                      value: schemeData.schemeCode,
                      onChange: (e) =>
                        handleChange('schemeCode', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={true}
                    onFocus={() => {}}
                    onBlur={() => {}}
                  />
                </div>
              </div>

              {/* Row 2: Description */}
              <div className="scheme-details-card-row">
                <div className="form-field form-field-full-width">
                  <div className="description-field">
                    <label className="description-label">Description</label>
                    <textarea
                      className="description-textarea"
                      value={schemeData.description}
                      onChange={(e) =>
                        handleChange('description', e.target.value)
                      }
                      placeholder="Enter"
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Scheme Validity & Sort Order */}
              <div className="scheme-details-card-row scheme-validity-row">
                <div className="scheme-details-card-validity">
                  <div className="validity-label">
                    <span>Scheme Validity</span>
                    <span className="required-asterisk">*</span>
                  </div>
                  <div className="validity-dates-row">
                    <div className="form-field">
                      <ZoDatePicker
                        label={'From date'}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          handleChange('fromDate', val);
                        }}
                        isRequired={false}
                        value={schemeData.fromDate ?? ''}
                        placeholder="DD/MM/YYYY"
                        endAdornment={getImageIcon(
                          SHARED_SVGS.CalendarIcon,
                          '0px',
                          '15px'
                        )}
                        height={38}
                        inputFieldProps={{ padding: '8px 10px' }}
                        dateFeildStyleProps={{ padding: '8px 10px' }}
                        hideLabelWhenValueOrOpen={true}
                      />
                    </div>
                    <div className="form-field">
                      <ZoDatePicker
                        label={'To date'}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          handleChange('toDate', val);
                        }}
                        minDate={
                          schemeData.fromDate
                            ? dayjs(schemeData.fromDate)
                            : undefined
                        }
                        height={38}
                        isRequired={false}
                        value={schemeData.toDate ?? ''}
                        placeholder="DD/MM/YYYY"
                        endAdornment={getImageIcon(
                          SHARED_SVGS.CalendarIcon,
                          '0px',
                          '15px'
                        )}
                        inputFieldProps={{ padding: '8px 10px' }}
                        dateFeildStyleProps={{ padding: '8px 10px' }}
                        hideLabelWhenValueOrOpen={true}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scheme Rules Card */}
          <SchemeRulesSection
            ref={rulesRef}
            onChange={handleChildComponentChange}
            initialData={initialRulesData}
          />

          {/* Scheme Actions Card (for point-based schemes) */}
          {/* Note: Slabs are now workspace-level, not scheme-level */}
          <SchemeActionsSection
            ref={actionsRef}
            onChange={handleChildComponentChange}
            initialActions={initialActionsData}
          />

          {/* Scheme Attachments Card */}
          <SchemeAttachmentsSection
            ref={attachmentsRef as any}
            onChange={handleChildComponentChange}
            uploadedFileName={uploadedFileName}
          />
        </div>
      )}

      {/* Toast Notification */}
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};

export default CreateTurnoverSchemeScreen;
