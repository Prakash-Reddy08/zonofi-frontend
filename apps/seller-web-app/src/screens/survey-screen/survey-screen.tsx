import React, { useEffect, useMemo } from 'react';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  ListSurveyFormType,
  getWorkspaceId,
  useAppSelector,
  useLazyListSurveyFormsQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './survey-screen.scss';
import { getSurveyScreenStatusTag } from './survey-screen-tag';
import moment from 'moment';

export const SurveyScreen: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [listSurveyFormsAPI, listSurveyFormsAPIResponse] =
    useLazyListSurveyFormsQuery();

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S No.' },
    title: { name: 'Title' },
    type: { name: 'Type' },
    totalResponses: { name: 'Total Responses' },
    lastSubmitted: { name: 'Last Submitted' },
    createdBy: { name: 'Created By' },
    status: { name: 'Status' },
    action: {
      name: 'Actions',
      field: 'component',
      alignment: 'center',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return listSurveyFormsAPIResponse?.data?.map((item, index) => {
      return {
        sNo: '-',
        title: item?.title,
        type: ListSurveyFormType[item?.formType],
        totalResponses: '-',
        lastSubmitted: moment(item?.updatedAt).format('DD MM YYYY, hh:mm A'),
        createdBy: item?.createdBy,
        status: getSurveyScreenStatusTag(item?.isActive),
        action: <></>,
      };
    });
  };

  const isLoading = useMemo(() => {
    return (
      listSurveyFormsAPIResponse?.isFetching ||
      listSurveyFormsAPIResponse?.isLoading
    );
  }, [listSurveyFormsAPIResponse]);

  useEffect(() => {
    listSurveyFormsAPI({
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  console.log('listSurveyFormsAPIResponse: ', listSurveyFormsAPIResponse?.data);

  return (
    <div className="survey-screen">
      <div className="survey-screen-header">
        <CustomHeader
          left={['heading']}
          right={[]}
          heading={{
            text: 'Surveys',
            fontSize: 16,
          }}
        />
      </div>
      <div className="survey-screen-table">
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : listSurveyFormsAPIResponse?.data?.length === 0 ? (
          <EmptyView header="No surveys found" image={SHARED_SVGS.InfoIcon} />
        ) : (
          <AllInclusiveTable columns={columns} data={getData() || []} />
        )}
      </div>
    </div>
  );
};
