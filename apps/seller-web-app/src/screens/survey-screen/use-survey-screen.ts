import { useEffect, useMemo, useState } from 'react';
import {
  ColumnConfig,
  ListInputItem,
  ListSurveyFormType,
  getAppliedFilters,
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useLazyListSurveyFormsQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ALL_ROUTES } from '@zonofi/shared';
import { getSurveyScreenStatusTag } from './survey-screen-tag';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

export const useSurveyScreen = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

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
        sNo: listSurveyFormsAPIResponse?.data?.pagination?.startRecord + index,
        title: {
          title: item?.title || '<NA>',
          isHyperLink: true,
          navigate: () => {
            navigate(
              `${ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path}?id=${item?.id}`
            );
          },
        },
        type: ListSurveyFormType[item?.formType],
        totalResponses: item?.totalAnswers ?? 0,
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

  const mapFiltersToParams = (
    filters: ListInputItem
  ): Record<string, string | string[]> => {
    const paramMap = {
      Type: 'type',
      Status: 'status',
      Customer: 'createdBy',
    };

    const result: Record<string, string | string[]> = {};

    Object.entries(filters || {}).forEach(([key, items]) => {
      const paramKey = paramMap[key];
      items?.forEach((item) => {
        if (item.selected) {
          result[paramKey] = item.id;
        }
      });
    });

    return result;
  };

  useEffect(() => {
    const filterParams = mapFiltersToParams(appliedFilters?.listInputItem);

    listSurveyFormsAPI({
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        ...filterParams,
      },
    });
  }, [pageSize, pageNo, appliedFilters]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  return {
    columns,
    getData,
    isLoading,
    listSurveyFormsAPIResponse,
    pageSize,
    setPageSize,
    pageNo,
    setPageNo,
  };
};
