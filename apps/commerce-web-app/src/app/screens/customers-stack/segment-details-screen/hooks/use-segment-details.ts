import {
  DynamicSegmentState,
  getWorkspaceId,
  useAppSelector,
  useCreateSegmentMutation,
  useLazyGetAllMetricsQuery,
  useLazyGetSegmentByIdQuery,
  useUpdateSegmentMutation,
  getNavigateFunctions,
  useGetSegmentCustomersMutation,
  getSearchKey,
  useGetSegmentFilterdCustomersMutation,
  useGetSegmentCustomersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { customersConfig } from '../../config/customers';

const segmentDetailsInitialState = {
  name: '',
  description: '',
  segmentRules: [],
};

interface MetricValueOptions {
  metricDays: { value: string; label: string }[];
  metricOperator: { value: string; label: string }[];
}

interface MetricOptions {
  metricNames: { value: string; label: string }[];
  metrics?: {
    [key: string]: MetricValueOptions;
  };
}
export const useSegmentDetails = () => {
  const [getSegmentById, getSegmentByIdReponse] = useLazyGetSegmentByIdQuery();
  const [getAllMetrics, getAllMetricsReponse] = useLazyGetAllMetricsQuery();
  const [segmentDetailsState, setSegmentDetailsState] =
    useState<DynamicSegmentState>(segmentDetailsInitialState);

  const [createSegment, createSegmentResponse] = useCreateSegmentMutation();
  const [updateSegment, updateSegmentResponse] = useUpdateSegmentMutation();
  const [getSegmentCustomer, getSegmentCustomerResponse] =
    useGetSegmentCustomersMutation();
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

  const [getSegmentFilterdCustomers, getSegmentFilterdCustomersResponse] =
    useGetSegmentFilterdCustomersMutation();
  const [getSegmentCustomersFilter, segmentCustomersFilterResponse] =
    useGetSegmentCustomersFiltersMutation();

  const fromSegmentCreation = _.isEmpty(segmentId);

  useEffect(() => {
    if (!_.isEmpty(segmentId)) {
      getSegmentById({
        sellerWorkspaceId: workspaceId,
        segmentId,
      });
      location?.pathname?.includes('segment/') && setIsEdit(true);
    } else if (_.isEmpty(segmentDetailsState?.segmentRules)) {
      onChange('segmentRules', [
        {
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

  const fetchSegmentCustomers = (searchKey?: string) => {
    getSegmentCustomer({
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      segmentIds: [segmentId],
      ...(searchKey ? { searchKey } : {}),
    });
  };

  useEffect(() => {
    if (!_.isEmpty(segmentId)) {
      fetchSegmentCustomers();
    }
  }, [pageNo, pageSize]);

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

      goToSegmentList();
    } else if (createSegmentResponse?.isError) {
      goToSegmentList();
      setSegmentDetailsState(segmentDetailsInitialState);
    }
  }, [createSegmentResponse]);

  useEffect(() => {
    if (updateSegmentResponse?.isSuccess && updateSegmentResponse?.data) {
      setSegmentDetailsState(segmentDetailsInitialState);
      goToSegmentList();
    } else if (createSegmentResponse?.isError) {
      goToSegmentList();
      setSegmentDetailsState(segmentDetailsInitialState);
    }
  }, [updateSegmentResponse]);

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
        metrics = { ...metrics, [item?.id]: { metricDays, metricOperator } };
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
        name: segmentDetailsState?.name,
        description: segmentDetailsState?.description,
        workspaceId,
        segmentRules: segmentDetailsState?.segmentRules?.map((item) => ({
          id: item.id,
          metricId: item.metricId,
          metricPeriod: item.metricPeriod,
          operator: item.operator,
          metricValue:
            item?.metricValue && !_.isEmpty(item?.metricValue)
              ? item?.metricValue
              : item?.valueFrom,
          ...(item.operator === 'BETWEEN'
            ? { valueFrom: item?.metricValue }
            : { metricValue: item?.metricValue }),
          sequence: item?.sequence,
          groupOperator: item.groupOperator,
        })),
      },
    });
  };

  const onUpdateSegment = () => {
    updateSegment({
      sellerWorkspaceId: workspaceId,
      segmentId: segmentId,
      body: {
        id: segmentId,
        // createdDate: '',
        // updatedDate: '',
        name: segmentDetailsState?.name,
        description: segmentDetailsState?.description,
        isActive: true,
        workspaceId,
        customerCount: 0,
        segmentRules: segmentDetailsState?.segmentRules?.map((item) => ({
          id: item?.id,
          segmentId,
          metricPeriod: item?.metricPeriod,
          operator: item?.operator,
          metricValue:
            item?.metricValue && !_.isEmpty(item?.metricValue)
              ? item?.metricValue
              : item?.valueFrom,
          sequence: item?.sequence,
          groupOperator: item?.groupOperator ?? 'AND',
          metricId: item?.metricId,
        })),
      },
    });
  };

  useEffect(() => {
    if (getSegmentByIdReponse?.data && getSegmentByIdReponse?.isSuccess) {
      setSegmentDetailsState({
        name: getSegmentByIdReponse?.data?.name,
        description: getSegmentByIdReponse?.data?.description,
        segmentRules: getSegmentByIdReponse?.data?.segmentRules?.map(
          (item) => ({
            id: item?.id,
            metricId: item?.metricId,
            metricPeriod: item?.metricPeriod,
            operator: item?.operator,
            metricValue: item?.metricValue,
            metricName: metricOptions?.metricNames?.find(
              (x) => x?.value === item?.metricId
            )?.label,
            sequence: item?.sequence,
            groupOperator: item?.groupOperator ?? 'AND',
          })
        ),
      });
    }
  }, [getSegmentByIdReponse, metricOptions]);

  useEffect(() => {
    if (
      getSegmentCustomerResponse?.data &&
      getSegmentCustomerResponse?.isSuccess
    ) {
      setTotalCount(getSegmentCustomerResponse?.data?.totalRecords);
      setStartRecord(getSegmentCustomerResponse?.data?.startRecord);
      setEndRecord(getSegmentCustomerResponse?.data?.endRecord);
    }
  }, [getSegmentCustomerResponse]);

  const getPrimaryButtonStatus = () => {
    return (
      !_.isEmpty(segmentDetailsState?.name) &&
      !_.isEmpty(segmentDetailsState?.description) &&
      segmentDetailsState?.segmentRules?.every(
        (item) =>
          !_.isEmpty(item?.metricId) &&
          !_.isEmpty(item?.metricPeriod) &&
          (!_.isEmpty(item?.metricValue) ||
            (!_.isEmpty(item?.valueFrom) && !_.isEmpty(item?.valueTo))) &&
          !_.isEmpty(item?.operator)
      )
    );
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const columns = useReactTableCell(
    customersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const segmentCustomersData = {
    data: getSegmentCustomerResponse?.data?.customers,
    isLoading: getSegmentCustomerResponse?.isLoading,
    isError: getSegmentCustomerResponse?.isError,
  };

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      fetchSegmentCustomers(searchText);
    }
  };

  const onClearSearch = () => {
    fetchSegmentCustomers();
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
  };
};
