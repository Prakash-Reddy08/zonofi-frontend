import React, { useEffect, useMemo, useState } from 'react';
import {
  ColumnConfig,
  ListInputItem,
  ListSurveyFormType,
  ListSurveyFormsResponseData,
  getAppliedFilters,
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useLazyListSurveyFormsQuery,
  useLazyUpdateSurveyFormByIdQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { getSurveyScreenStatusTag } from './survey-screen-tag';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { KebabMenu } from '@zonofi/zo-components';
import { GlobalStyles } from '@mui/material';

export const useSurveyScreen = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [preview, setPreview] = useState<{
    isOpen: boolean;
    selectedForm: ListSurveyFormsResponseData;
  }>({
    isOpen: false,
    selectedForm: undefined,
  });
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const [listSurveyFormsAPI, listSurveyFormsAPIResponse] =
    useLazyListSurveyFormsQuery();
  const [updateSurveyFormAPI, updateSurveyFormAPIResponse] =
    useLazyUpdateSurveyFormByIdQuery();

  const columnConfig: Record<any, ColumnConfig> = {
    // sNo: { name: 'S No.' },
    title: {
      name: 'Title',
      // field: 'NavigateLink'
      field: 'component',
    },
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
        // sNo: listSurveyFormsAPIResponse?.data?.pagination?.startRecord + index,
        // title: {
        //   title: item?.title || '<NA>',
        //   isHyperLink: true,
        //   navigate: () => {
        //     navigate(
        //       `${ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path}?id=${item?.id}`
        //     );
        //   },
        // },
        title: (
          <div
            id="generic-table-cell-text"
            className="survey-title-container"
            onClick={() => {
              navigate(
                `${ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path}?id=${item?.id}`
              );
            }}
            title={item?.title || 'NA'}
          >
            <span className="survey-title-text primary-font-regular">
              {item?.title || 'NA'}
            </span>
          </div>
        ),

        type: ListSurveyFormType[item?.formType],
        totalResponses: item?.totalAnswers ?? 0,
        lastSubmitted: moment(item?.updatedAt).format('DD/MM/YYYY, hh:mm A'),
        createdBy: item?.createdBy,
        status: getSurveyScreenStatusTag(item?.isActive),
        action: (
          <div
            className="survey-screen-kebab custom-kebab"
            style={{ marginTop: '4px' }}
          >
            <KebabMenu
              options={[
                {
                  onClick: () => {
                    navigate(
                      `${ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path}?formId=${item?.id}`
                    );
                  },
                  text: 'Edit',
                  icon: SHARED_SVGS.EditIconNew,
                  size: 20,
                  className: 'custom-kabab-option',
                  nativeID: 'generic-table-cell-text',
                },
                {
                  onClick: () => {
                    setPreview({
                      isOpen: true,
                      selectedForm: item,
                    });
                  },
                  text: 'Preview',
                  icon: SHARED_SVGS.ViewEyeNew,
                  size: 20,
                  className: 'custom-kabab-option',
                  nativeID: 'generic-table-cell-text',
                },
                {
                  onClick: () => {
                    onDeactivate(item);
                  },
                  text: item?.isActive ? 'Deactivate' : 'Activate',
                  icon: item?.isActive
                    ? SHARED_SVGS.ToggleOffDeActive
                    : SHARED_SVGS.ToggleOnActive,
                  fontColor: item?.isActive ? '#DD360C' : '#000000',
                  size: 20,
                  className: item?.isActive
                    ? 'custom-kabab-option deactivate-item'
                    : 'custom-kabab-option activate-item',
                  nativeID: 'generic-table-cell-text',
                },
              ]}
              kebabMenuCustomStyles={{
                justifyContent: 'center !important',
                alignItems: 'center !important',
              }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              styles={{ marginTop: 5 }}
            />
          </div>
        ),
      };
    });
  };

  const isLoading = useMemo(() => {
    return (
      listSurveyFormsAPIResponse?.isFetching ||
      listSurveyFormsAPIResponse?.isLoading ||
      listSurveyFormsAPIResponse?.isUninitialized ||
      updateSurveyFormAPIResponse?.isLoading
    );
  }, [listSurveyFormsAPIResponse, updateSurveyFormAPIResponse]);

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

  const onDeactivate = (form: ListSurveyFormsResponseData) => {
    updateSurveyFormAPI({
      formId: form?.id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        isActive: !form?.isActive,
      },
    });
  };

  const callListAPI = () => {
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
  };

  useEffect(() => {
    callListAPI();
  }, [pageSize, pageNo, appliedFilters]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  useEffect(() => {
    if (
      updateSurveyFormAPIResponse?.isSuccess ||
      updateSurveyFormAPIResponse?.isError
    ) {
      callListAPI();
    }
  }, [updateSurveyFormAPIResponse]);

  return {
    columns,
    getData,
    isLoading,
    listSurveyFormsAPIResponse,
    pageSize,
    setPageSize,
    pageNo,
    setPageNo,
    setPreview,
    preview,
    onDeactivate,
    customMenuStyles: (
      <GlobalStyles
        styles={{
          '.custom-kabab-option.kebab-menu-option': {
            padding: '10px 16px !important',
          },
        }}
      />
    ),
  };
};
