import {
  DynamicSegmentState,
  getWorkspaceId,
  useAppSelector,
  useCreateSegmentMutation,
  useLazyGetAllMetricsQuery,
  useLazyGetSegmentByIdQuery,
  useUpdateSegmentMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const segmentDetailsInitialState = {
  name: '',
  description: '',
  segmentRules: [],
};

export const useSegmentDetails = () => {
  const [getSegmentById, getSegmentByIdReponse] = useLazyGetSegmentByIdQuery();
  const [getAllMetrics, getAllMetricsReponse] = useLazyGetAllMetricsQuery();
  const [segmentDetailsState, setSegmentDetailsState] =
    useState<DynamicSegmentState>(segmentDetailsInitialState);

  const [createSegment, createSegmentResponse] = useCreateSegmentMutation();
  const [updateSegment, updateSegmentResponse] = useUpdateSegmentMutation();
  const [params] = useSearchParams();
  const segmentId = params?.get('id') || '';
  const workspaceId = useAppSelector(getWorkspaceId);

  const fromSegmentCreation = _.isEmpty(segmentId);

  useEffect(() => {
    if (!_.isEmpty(segmentId)) {
      getSegmentById({
        sellerWorkspaceId: workspaceId,
        segmentId,
      });
    }

    getAllMetrics({
      sellerWorkspaceId: workspaceId,
      isActive: false,
    });
  }, []);

  const onChange = (key: string, val: any) => {
    setSegmentDetailsState((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  useEffect(() => {
    if (getAllMetricsReponse?.isSuccess && getAllMetricsReponse?.data) {

    }
  }, [getAllMetricsReponse]);



  const onCreateSegment = () => {
    createSegment({
      sellerWorkspaceId: workspaceId,
      body: {
        name: segmentDetailsState?.name,
        description: segmentDetailsState?.description,
        workspaceId,
        segmentRules: segmentDetailsState?.segmentRules
      }
    })
  }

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
          metricValue: item?.metricValue,
          sequence: item?.sequence,
          groupOperator: item?.groupOperator,
          metricId: item?.metricId,
        })),
      }
    })
  }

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
            sequence: item?.sequence,
            groupOperator: item?.groupOperator,
          })
        ),
      });
    }
  }, [getSegmentByIdReponse]);


  return {
    fromSegmentCreation,
    onChange,
    segmentDetailsState,
    onCreateSegment,
    onUpdateSegment
  };
};
