import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  ListSurveyFormType,
  getWorkspaceId,
  useAppSelector,
  useLazyListSurveyFormsQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import './survey-screen.scss';
import { getSurveyScreenStatusTag } from './survey-screen-tag';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';

export const useSurveyScreen = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [listSurveyFormsAPI, listSurveyFormsAPIResponse] =
    useLazyListSurveyFormsQuery();

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S No.' },
    title: { name: 'Title', field: 'NavigateLink' },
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
    return listSurveyFormsAPIResponse?.data?.data?.map((item, index) => {
      return {
        sNo: '-',
        title: {
          title: item?.title,
          isHyperLink: true,
          navigate: () => {
            navigate(
              `${ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path}?id=${item?.id}`
            );
          },
        },
        type: ListSurveyFormType[item?.formType],
        totalResponses: '-',
        lastSubmitted: moment(item?.updatedAt).format('DD MM YYYY, hh:mm A'),
        createdBy: item?.createdBy,
        status: getSurveyScreenStatusTag(item?.isActive),
        action: '',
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

  return { columns, getData, isLoading, listSurveyFormsAPIResponse };
};
