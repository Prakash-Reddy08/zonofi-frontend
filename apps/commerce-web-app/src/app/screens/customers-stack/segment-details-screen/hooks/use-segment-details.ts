import {
  DynamicSegmentState,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllMetricsQuery,
  useLazyGetGroupByIdQuery,
  useCreateGroupMutation,
  useUpdateGroupMutation,
  getNavigateFunctions,
  useGetSegmentCustomersMutation,
  getSearchKey,
  useGetSegmentFilterdCustomersMutation,
  useGetSegmentCustomersFiltersMutation,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
  dispatch,
  updateActionToastData,
  MultiToastType,
  useLazyGetGroupMembersQuery,
  useLazyGetAlgorithmTypesQuery,
  AlgorithmType,
  getActionToastData,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { customersConfig } from '../../config/customers';
import { DropResult } from 'react-beautiful-dnd';
import { useReactTableCell } from '@zonofi/seller-utilities';

const segmentDetailsInitialState = {
  name: '',
  description: '',
  segmentRules: [],
};

interface MetricValueOptions {
  metricDays: { value: string; label: string }[];
  metricOperator: { value: string; label: string }[];
  requiresTimePeriod: boolean;
}

interface MetricOptions {
  metricNames: { value: string; label: string }[];
  metrics?: {
    [key: string]: MetricValueOptions;
  };
}
export const useSegmentDetails = () => {
  const [getSegmentById, getSegmentByIdReponse] = useLazyGetGroupByIdQuery();
  const [getAllMetrics, getAllMetricsReponse] = useLazyGetAllMetricsQuery();
  const [getAlgorithmTypes, getAlgorithmTypesResponse] =
    useLazyGetAlgorithmTypesQuery();
  const [segmentDetailsState, setSegmentDetailsState] =
    useState<DynamicSegmentState>(segmentDetailsInitialState);
  const tabs = ['Create Rule', 'Algorithm'];
  const [selectedTab, setSelectedTab] = useState('Create Rule');
  const [selectedAlgoType, setSelectedAlgoType] = useState<string>();

  const [createSegment, createSegmentResponse] = useCreateGroupMutation();
  const [updateSegment, updateSegmentResponse] = useUpdateGroupMutation();
  const actionToastData = useAppSelector(getActionToastData);
  const [getSegmentCustomer, getSegmentCustomerResponse] =
    useGetSegmentCustomersMutation();

  const [getGroupMembers, groupMembersRes] = useLazyGetGroupMembersQuery();
  const location = useLocation();
  const segmentId = location?.pathname?.includes('segments/')
    ? location?.pathname?.split('segments/')?.[1]
    : location?.pathname?.includes('create')
      ? ''
      : location?.pathname?.split('segment/')?.[1];

  const workspaceId = useAppSelector(getWorkspaceId);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [isEdit, setIsEdit] = useState(false);
  const searchText = useAppSelector(getSearchKey);

  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);

  const [metricOptions, setMetricOptions] = useState<MetricOptions>({
    metricNames: [],
  });

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.SEGMENTS_DETAILS_SCREEN)
  );
  const [getSegmentFilterdCustomers, getSegmentFilterdCustomersResponse] =
    useGetSegmentFilterdCustomersMutation();
  const [getSegmentCustomersFilter] = useGetSegmentCustomersFiltersMutation();

  const fromSegmentCreation = _.isEmpty(segmentId);

  const fetchSegmentCustomers = (searchKey?: string) => {
    const segments = appliedSiftFilters?.segments;
    const routes = appliedSiftFilters?.routes;
    getGroupMembers({
      // filters: {
      //   ...(routes ? { routes: routes } : {}),
      //   ...(segments ? { segments: segments } : {}),
      // },
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      groupId: segmentId,
      ...(searchKey ? { searchKey } : {}),
    });
  };

  useEffect(() => {
    getAlgorithmTypes({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  const fetchFilteredSegmentCustomers = (searchKey?: string) => {
    const segments = appliedSiftFilters?.segments;
    const routes = appliedSiftFilters?.routes;
    getSegmentFilterdCustomers({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      filters: {
        ...(routes ? { routes: [routes] } : {}),
        ...(segments ? { segments: [segments] } : {}),
      },
      ...(searchKey ? { searchKey } : {}),
      rules: segmentDetailsState?.segmentRules?.map((item, index) => ({
        ...(segmentDetailsState?.segmentRules?.length > 0
          ? {
              groupOperator:
                segmentDetailsState?.segmentRules?.length === index + 1
                  ? segmentDetailsState?.segmentRules[index - 1]?.groupOperator
                  : item?.groupOperator,
            }
          : {}),
        sourceColumn: getAllMetricsReponse?.data?.find(
          (x) => x?.id === item?.metricId
        )?.sourceColumn,
        sequence: index + 1,
        operator: item?.operator,
        value:
          item?.operator === 'BETWEEN'
            ? [Number(item?.valueFrom), Number(item?.valueTo)]
            : Number(item?.metricValue),
        period: metricOptions?.metrics[item.metricId]?.requiresTimePeriod
          ? Number(item?.metricPeriod)
          : null,
      })),
    });
  };

  useEffect(() => {
    if (!_.isEmpty(segmentId)) {
      getSegmentById({
        sellerWorkspaceId: workspaceId,
        groupId: segmentId,
      });
      location?.pathname?.includes('segment/') && setIsEdit(true);
    } else if (_.isEmpty(segmentDetailsState?.segmentRules)) {
      onChange('segmentRules', [
        {
          id: uuidv4(),
          metricId: '',
          metricPeriod: '',
          operator: '',
          metricValue: '',
          metricName: '',
          valueFrom: '',
          valueTo: '',
          sequence: 1,
          groupOperator: 'AND',
        },
      ]);
    }

    getAllMetrics({
      sellerWorkspaceId: workspaceId,
      active: true,
    });
  }, []);

  useEffect(() => {
    if (!_.isEmpty(segmentId)) {
      fetchSegmentCustomers();
    }
    // } else {
    // fetchFilteredSegmentCustomers();
    // }
  }, [pageNo, pageSize, appliedSiftFilters]);

  const onChange = (key: string, val: any) => {
    setSegmentDetailsState((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const goToSegmentList = () => {
    setSegmentDetailsState(segmentDetailsInitialState);
    navigateFunctions.navigateToSegments();
  };

  useEffect(() => {
    if (createSegmentResponse?.isSuccess && createSegmentResponse?.data) {
      setSegmentDetailsState(segmentDetailsInitialState);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Segment Created!',
          description: 'The segment has been successfully created',
          type: MultiToastType.SUCCESS,
        })
      );
      console.log('triggered');
      goToSegmentList();
    } else if (createSegmentResponse?.isError) {
      // goToSegmentList();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            //@ts-ignore
            createSegmentResponse?.error?.data?.message ??
            'Failed To Create Segment',
          description: '',
          type: MultiToastType.ERROR,
        })
      );
      // setSegmentDetailsState(segmentDetailsInitialState);
    }
  }, [createSegmentResponse]);

  useEffect(() => {
    if (updateSegmentResponse?.isSuccess && updateSegmentResponse?.data) {
      setSegmentDetailsState(segmentDetailsInitialState);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Segment Updated!',
          description: 'The segment has been successfully updated',
          type: MultiToastType.SUCCESS,
        })
      );
      goToSegmentList();
    } else if (createSegmentResponse?.isError) {
      // goToSegmentList();
      // setSegmentDetailsState(segmentDetailsInitialState);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Failed To Update Segment',
          //@ts-ignore
          description: updateSegmentResponse?.error?.data?.message ?? '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateSegmentResponse]);

  const applyFilters = () => {
    const segments = appliedSiftFilters?.segments;
    const routes = appliedSiftFilters?.routes;
    getSegmentFilterdCustomers({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      filters: {
        ...(routes ? { routes: routes } : {}),
        ...(segments ? { segments: segments } : {}),
      },

      ...(selectedTab === 'Create Rule'
        ? {
            rules: segmentDetailsState?.segmentRules?.map((item, index) => ({
              ...(segmentDetailsState?.segmentRules?.length > 0
                ? { groupOperator: item?.groupOperator }
                : {}),
              sourceColumn: getAllMetricsReponse?.data?.find(
                (x) => x?.id === item?.metricId
              )?.sourceColumn,
              operator: item?.operator,
              value:
                item?.operator === 'BETWEEN'
                  ? [Number(item?.valueFrom), Number(item?.valueTo)]
                  : Number(item?.metricValue),
              period: metricOptions?.metrics[item.metricId]?.requiresTimePeriod
                ? Number(item?.metricPeriod)
                : null,
            })),
          }
        : {
            algorithmType: selectedAlgoType as AlgorithmType,
          }),
    });

    getSegmentCustomersFilter({
      sellerWorkspaceId: workspaceId,
      ...(selectedTab === 'Create Rule'
        ? {
            rules: segmentDetailsState?.segmentRules?.map((item, index) => ({
              ...(segmentDetailsState?.segmentRules?.length > 0
                ? { groupOperator: item?.groupOperator }
                : {}),
              sourceColumn: getAllMetricsReponse?.data?.find(
                (x) => x?.id === item?.metricId
              )?.sourceColumn,
              operator: item?.operator,
              value:
                item?.operator === 'BETWEEN'
                  ? [Number(item?.valueFrom), Number(item?.valueTo)]
                  : Number(item?.metricValue),
              period: metricOptions?.metrics[item.metricId]?.requiresTimePeriod
                ? Number(item?.metricPeriod)
                : null,
            })),
          }
        : {
            algorithmType: selectedAlgoType as AlgorithmType,
          }),
      filterScreen: SiftScreenEnum.SEGMENTS_DETAILS_SCREEN,
    });
  };

  const getMetricOperator = (val) => {
    switch (val) {
      case 'EQUAL':
        return 'Equal to (=)';
      case 'GREATER':
        return 'Greater Than (>)';
      case 'LESS':
        return 'Less Than (<)';
      case 'GREATER_EQUAL':
        return 'Greater Than or Equal to (>=)';
      case 'LESS_EQUAL':
        return 'Less Than or Equal to (<=)';
      case 'BETWEEN':
        return 'In Between (-)';
      default:
        return '';
    }
  };

  useEffect(() => {
    if (getAllMetricsReponse?.isSuccess && getAllMetricsReponse?.data) {
      const metricNames = getAllMetricsReponse?.data?.map((x) => ({
        value: x?.id,
        label: x?.name,
      }));

      let metrics = {};
      getAllMetricsReponse?.data?.map((item) => {
        const metricDays = item?.availableTimePeriods?.map((x) => ({
          label: `Last ${x} Days`,
          value: x,
        }));
        const metricOperator = item?.validOperators?.map((x) => ({
          label: getMetricOperator(x),
          value: x,
        }));
        metrics = {
          ...metrics,
          [item?.id]: {
            metricDays,
            metricOperator,
            requiresTimePeriod: item?.requiresTimePeriod,
          },
        };
      });
      setMetricOptions({
        metricNames,
        metrics,
      });
    }
  }, [getAllMetricsReponse]);

  const onCreateSegment = () => {
    createSegment({
      sellerWorkspaceId: workspaceId,
      body: {
        isActive: true,
        isDefaultLifeCycle: false,
        isAutomatic: true,
        automationType: selectedTab === 'Create Rule' ? 'RULE' : 'ALGO',
        ...(selectedTab === 'Algorithm'
          ? { algorithmType: selectedAlgoType as AlgorithmType }
          : {}),
        name: segmentDetailsState?.name,
        description: segmentDetailsState?.description,
        customerGroupType: 'DYNAMIC_SEGMENT',
        customerGroupRules:
          selectedTab === 'Create Rule'
            ? segmentDetailsState?.segmentRules?.map((item, index) => ({
                // id: item.id,
                metricId: item.metricId,
                metricPeriod:
                  metricOptions?.metrics &&
                  metricOptions?.metrics[item.metricId]?.requiresTimePeriod
                    ? item?.metricPeriod
                    : null,
                operator: item.operator,
                metricValue:
                  item?.metricValue && !_.isEmpty(item?.metricValue)
                    ? item?.metricValue
                    : `${item?.valueFrom},${item?.valueTo}`,
                ...(item.operator === 'BETWEEN'
                  ? { valueFrom: item?.metricValue }
                  : { metricValue: item?.metricValue }),
                sequence: index + 1,
                groupOperator:
                  segmentDetailsState?.segmentRules?.length === index + 1
                    ? segmentDetailsState?.segmentRules[index - 1]
                        ?.groupOperator
                    : item?.groupOperator,
              }))
            : [],
      },
    });
  };

  const onUpdateSegment = () => {
    updateSegment({
      sellerWorkspaceId: workspaceId,
      groupId: segmentId,
      body: {
        name: segmentDetailsState?.name,
        description: segmentDetailsState?.description,
        isActive: true,
        isDefaultLifeCycle: false,
        isAutomatic: true,
        automationType: selectedTab === 'Create Rule' ? 'RULE' : 'ALGO',
        ...(selectedTab === 'Algorithm'
          ? { algorithmType: selectedAlgoType as AlgorithmType }
          : {}),
        customerGroupType: 'DYNAMIC_SEGMENT',
        customerGroupRules:
          selectedTab === 'Create Rule'
            ? segmentDetailsState?.segmentRules?.map((item, index) => ({
                ...(getSegmentByIdReponse?.data?.customerGroupRules
                  ?.map((x) => x?.id)
                  .includes(item?.id)
                  ? { id: item?.id }
                  : {}),
                segmentId,
                metricPeriod: metricOptions?.metrics[item.metricId]
                  ?.requiresTimePeriod
                  ? item?.metricPeriod
                  : null,
                operator: item?.operator,
                metricValue:
                  item?.metricValue && !_.isEmpty(item?.metricValue)
                    ? item?.metricValue
                    : `${item?.valueFrom},${item?.valueTo}`,
                sequence: index + 1,
                groupOperator:
                  segmentDetailsState?.segmentRules?.length === index + 1
                    ? segmentDetailsState?.segmentRules[index - 1]
                        ?.groupOperator
                    : item?.groupOperator,
                metricId: item?.metricId,
              }))
            : [],
      },
    });
  };

  useEffect(() => {
    if (getSegmentByIdReponse?.data && getSegmentByIdReponse?.isSuccess) {
      const segmentRules = getSegmentByIdReponse?.data?.customerGroupRules?.map(
        (item) => ({
          id: item?.id,
          metricId: item?.metricId,
          metricPeriod: item?.metricPeriod,
          operator: item?.operator,
          ...(item?.operator === 'BETWEEN'
            ? {
                valueFrom: item?.metricValue?.split(',')?.[0],
                valueTo: item?.metricValue?.split(',')?.[1],
              }
            : { metricValue: item?.metricValue }),
          metricValue: item?.metricValue,
          metricName: metricOptions?.metricNames?.find(
            (x) => x?.value === item?.metricId
          )?.label,
          sequence: item?.sequence,
          groupOperator: item?.groupOperator ?? 'AND',
        })
      );
      console.log(getSegmentByIdReponse?.data?.automationType, 'check47');
      if (getSegmentByIdReponse?.data?.automationType) {
        setSelectedTab(
          getSegmentByIdReponse?.data?.automationType === 'RULE'
            ? 'Create Rule'
            : 'Algorithm'
        );
      }

      if (getSegmentByIdReponse?.data?.algorithmType) {
        setSelectedAlgoType(getSegmentByIdReponse?.data?.algorithmType);
      }

      setSegmentDetailsState({
        name: getSegmentByIdReponse?.data?.name,
        description: getSegmentByIdReponse?.data?.description,
        segmentRules: segmentRules,
      });

      fetchSegmentCustomers();
      // getSegmentFilterdCustomers({
      //   sellerWorkspaceId: workspaceId,
      //   pageNo: pageNo,
      //   pageSize: pageSize,
      //   rules: segmentRules?.map((item, index) => ({
      //     ...(index > 0 ? { groupOperator: item?.groupOperator } : {}),
      //     sourceColumn: getAllMetricsReponse?.data?.find(
      //       (x) => x?.id === item?.metricId
      //     )?.sourceColumn,
      //     operator: item?.operator,
      //     value:
      //       item?.operator === 'BETWEEN'
      //         ? //@ts-ignore
      //           [Number(item?.valueFrom), Number(item?.valueTo)]
      //         : Number(item?.metricValue),
      //     ...(item?.metricName !== 'Number of days since last order'
      //       ? { period: Number(item?.metricPeriod) }
      //       : { period: null }),
      //   })),
      // });
      getSegmentCustomersFilter({
        sellerWorkspaceId: workspaceId,
        ...(selectedTab === 'Create Rule'
          ? {
              rules: segmentRules?.map((item, index) => ({
                ...(index > 0 ? { groupOperator: item?.groupOperator } : {}),
                sourceColumn: getAllMetricsReponse?.data?.find(
                  (x) => x?.id === item?.metricId
                )?.sourceColumn,
                operator: item?.operator,
                value:
                  item?.operator === 'BETWEEN'
                    ? //@ts-ignore
                      [Number(item?.valueFrom), Number(item?.valueTo)]
                    : Number(item?.metricValue),
                period:
                  metricOptions?.metrics &&
                  metricOptions?.metrics[item.metricId]?.requiresTimePeriod
                    ? Number(item?.metricPeriod)
                    : null,
              })),
            }
          : {
              algorithmType: selectedAlgoType as AlgorithmType,
            }),

        filterScreen: SiftScreenEnum.SEGMENTS_DETAILS_SCREEN,
      });
    }
  }, [getSegmentByIdReponse, metricOptions]);

  useEffect(() => {
    if (groupMembersRes?.data && groupMembersRes?.isSuccess) {
      setTotalCount(
        groupMembersRes?.data?.totalCount ?? groupMembersRes?.data?.totalRecords
      );
      setStartRecord(groupMembersRes?.data?.startRecord);
      setEndRecord(groupMembersRes?.data?.endRecord);
    }
  }, [groupMembersRes]);

  useEffect(() => {
    if (
      getSegmentFilterdCustomersResponse?.data &&
      getSegmentFilterdCustomersResponse?.isSuccess
    ) {
      setTotalCount(getSegmentFilterdCustomersResponse?.data?.totalRecords);
      setStartRecord(getSegmentFilterdCustomersResponse?.data?.startRecord);
      setEndRecord(getSegmentFilterdCustomersResponse?.data?.endRecord);
    }
  }, [getSegmentFilterdCustomersResponse]);

  const getPrimaryButtonStatus = () => {
    return (
      !_.isEmpty(segmentDetailsState?.name) &&
      !_.isEmpty(segmentDetailsState?.description) &&
      ((selectedTab === 'Create Rule' &&
        segmentDetailsState?.segmentRules?.every(
          (item) =>
            !_.isEmpty(item?.metricId) &&
            (!_.isEmpty(item?.metricPeriod) ||
              !metricOptions?.metrics[item.metricId]?.requiresTimePeriod) &&
            (!_.isEmpty(item?.metricValue) ||
              (!_.isEmpty(item?.valueFrom) && !_.isEmpty(item?.valueTo))) &&
            !_.isEmpty(item?.operator)
        )) ||
        (selectedTab === 'Algorithm' && !_.isEmpty(selectedAlgoType)))
    );
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const columns = useReactTableCell(customersConfig);

  const segmentCustomersData = {
    data: groupMembersRes?.data?.customerGroupMembers,
    isLoading: groupMembersRes?.isLoading,
    isError: groupMembersRes?.isError,
  };

  const segmentFilterdCustomerData = {
    data: getSegmentFilterdCustomersResponse?.data?.customers,
    isLoading: getSegmentFilterdCustomersResponse?.isLoading,
    isError: getSegmentFilterdCustomersResponse?.isError,
  };

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      fetchFilteredSegmentCustomers(searchText);
      // fetchSegmentCustomers(searchText);
    }
  };

  const onClearSearch = () => {
    fetchFilteredSegmentCustomers();
    // fetchSegmentCustomers();
  };

  const applyFilterButttonStatus = segmentDetailsState?.segmentRules?.every(
    (item) =>
      !_.isEmpty(item?.metricId) &&
      (!_.isEmpty(item?.metricPeriod) ||
        !metricOptions?.metrics[item.metricId]?.requiresTimePeriod) &&
      (!_.isEmpty(item?.metricValue) ||
        (!_.isEmpty(item?.valueFrom) && !_.isEmpty(item?.valueTo))) &&
      !_.isEmpty(item?.operator)
  );

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const reorderedRules = Array.from(segmentDetailsState?.segmentRules);

    const groupOperators = reorderedRules.map((rule) => rule.groupOperator);

    const [removed] = reorderedRules.splice(result.source.index, 1);
    reorderedRules.splice(result.destination.index, 0, removed);

    const updatedRules = reorderedRules.map((rule, index) => ({
      ...rule,
      groupOperator: groupOperators[index],
    }));
    onChange('segmentRules', updatedRules);
  };

  const getAlgoDescription = (algoType: string) => {
    switch (algoType) {
      case 'NEXT_ORDER_DATE':
        return 'AI analyses past order behavior and buying cycles to intelligently estimate each customer’s next order date.';
      case 'NEXT_ORDER_DATE_FOR_PRODUCT':
        return 'AI learns from previous purchases to predict which product the customer may order next.';
      default:
        return '';
    }
  };

  return {
    fromSegmentCreation,
    onChange,
    segmentDetailsState,
    onCreateSegment,
    onUpdateSegment,
    metricOptions,
    goToSegmentList,
    isEdit,
    setIsEdit,
    getPrimaryButtonStatus,
    totalCount,
    startRecord,
    endRecord,
    pageNo,
    setPageNo,
    pageSize,
    onSelectPage,
    columns,
    segmentCustomersData,
    handleKeyEnter,
    onClearSearch,
    isSearchEntered: searchText?.length > 0,
    getMetricOperator,
    applyFilters,
    segmentFilterdCustomerData,
    applyFilterButttonStatus,
    handleDragEnd,
    selectedTab,
    setSelectedTab,
    tabs,
    algoOptions: getAlgorithmTypesResponse?.data ?? [],
    getAlgoDescription,
    selectedAlgoType,
    setSelectedAlgoType,
    actionToastData,
  };
};
