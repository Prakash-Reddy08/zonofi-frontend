import React, { useCallback, useEffect, useMemo } from 'react';
import './survey-details-screen.scss';
import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazySurveyDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const SurveyDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const formId = params.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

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
    responseBy: { name: 'Response By' },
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
        responseBy: item.customerId,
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

  return (
    <div className="survey-details-screen">
      <div className="survey-details-screen-header">
        <div
          className="survey-details-screen-header-left primary-font-semibold"
          onClick={() => {
            navigate(ALL_ROUTES.SURVEYS_SCREEN.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="erp-product-details">
            <div>{'Survey Name'}</div>
          </div>
        </div>
        <div></div>
      </div>
      <div className="survey-details-screen-summary">
        {summary?.map((item) => {
          return (
            <div className="survey-details-screen-summary-item">
              <span className="primary-font-regular seller-font-size-small">
                {item?.title}
              </span>
              <span className="primary-font-regular seller-font-size-regular">
                {item?.value}
              </span>
            </div>
          );
        })}
      </div>
      <div className="survey-details-screen-body">
        <div className="survey-details-screen-body-header">
          <CustomHeader
            left={['heading']}
            right={[]}
            heading={{
              text: 'Responses',
              fontSize: 16,
            }}
          />
        </div>
        <div className="survey-details-screen-body-table">
          {isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : fetchSurveyDetailsAPIResponse?.data?.length === 0 ? (
            <EmptyView
              header="No responses found"
              image={SHARED_SVGS.InfoIcon}
            />
          ) : (
            <AllInclusiveTable columns={columns} data={getData() || []} />
          )}
        </div>
      </div>
    </div>
  );
};
