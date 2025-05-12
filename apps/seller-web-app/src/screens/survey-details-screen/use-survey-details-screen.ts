import { useCallback, useEffect, useMemo, useState } from 'react';
import './survey-details-screen.scss';
import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazySurveyDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const useSurveyDetailsScreen = () => {
  const [params] = useSearchParams();
  const formId = params.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [openDrawer, setOpenDrawer] = useState(false);

  const [fetchSurveyDetailsAPI, fetchSurveyDetailsAPIResponse] =
    useLazySurveyDetailsQuery();

  const isLoading = useMemo(() => {
    return (
      fetchSurveyDetailsAPIResponse?.isFetching ||
      fetchSurveyDetailsAPIResponse?.isLoading
    );
  }, [fetchSurveyDetailsAPIResponse]);

  const dynamicColumnConfig = useMemo(() => {
    const allData = fetchSurveyDetailsAPIResponse?.data || [];

    const dynamicKeys = new Set<string>();
    allData.forEach((item) => {
      const answers = item.answers || {};
      Object.keys(answers).forEach((key) => dynamicKeys.add(key));
    });

    const config: Record<string, ColumnConfig> = {};
    dynamicKeys.forEach((key) => {
      config[key] = { name: key };
    });

    return config;
  }, [fetchSurveyDetailsAPIResponse]);

  const summary = useMemo(
    () => [
      {
        title: 'Type',
        value: '-',
      },
      {
        title: 'Total Responses',
        value: fetchSurveyDetailsAPIResponse?.data?.length,
      },
      {
        title: 'Created by',
        value: '-',
      },
      {
        title: 'Created on',
        value: '-',
      },
    ],
    [fetchSurveyDetailsAPIResponse]
  );

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S No.' },
    responseBy: { name: 'Response By', field: 'NavigateLink' },
    ...dynamicColumnConfig,
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = useCallback(() => {
    const allData = fetchSurveyDetailsAPIResponse?.data || [];

    return allData.map((item, index) => {
      const row: Record<string, any> = {
        sNo: index + 1,
        responseBy: {
          title: item?.customerId,
          isHyperLink: true,
          navigate: () => {
            setOpenDrawer(true);
          },
        },
      };

      const answers = item.answers || {};
      Object.entries(answers).forEach(([key, value]) => {
        row[key] = Array.isArray(value) ? value.join(', ') : value;
      });

      return row;
    });
  }, [fetchSurveyDetailsAPIResponse]);

  useEffect(() => {
    fetchSurveyDetailsAPI({
      formId: formId,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  }, [formId]);

  return {
    summary,
    isLoading,
    columns,
    getData,
    fetchSurveyDetailsAPIResponse,
    openDrawer,
    setOpenDrawer,
  };
};
