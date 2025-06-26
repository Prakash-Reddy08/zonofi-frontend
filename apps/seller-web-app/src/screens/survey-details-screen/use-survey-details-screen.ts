import { useCallback, useEffect, useMemo, useState } from 'react';
import './survey-details-screen.scss';
import {
  ColumnConfig,
  Element,
  FormJson,
  ListSurveyFormType,
  SurveyDetailsResponseFormAnswer,
  getWorkspaceId,
  useAppSelector,
  useLazySurveyDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';

export const useSurveyDetailsScreen = () => {
  const [params] = useSearchParams();
  const formId = params.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [drawerInfo, setDrawerInfo] = useState<{
    isOpen: boolean;
    formJson: FormJson;
    formAnswers: SurveyDetailsResponseFormAnswer;
  }>({
    isOpen: false,
    formJson: undefined,
    formAnswers: undefined,
  });

  const [fetchSurveyDetailsAPI, fetchSurveyDetailsAPIResponse] =
    useLazySurveyDetailsQuery();

  const isLoading = useMemo(() => {
    return (
      fetchSurveyDetailsAPIResponse?.isFetching ||
      fetchSurveyDetailsAPIResponse?.isLoading
    );
  }, [fetchSurveyDetailsAPIResponse]);

  const dynamicColumnConfig = useMemo(() => {
    const allData = fetchSurveyDetailsAPIResponse?.data?.formAnswers || [];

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
        value:
          ListSurveyFormType[fetchSurveyDetailsAPIResponse?.data?.formType] ??
          '-',
      },
      {
        title: 'Created by',
        value: fetchSurveyDetailsAPIResponse?.data?.createdBy ?? '-',
      },
      {
        title: 'Created on',
        value:
          moment(fetchSurveyDetailsAPIResponse?.data?.createdOn).format(
            'DD-MM-YYYY'
          ) ?? '-',
      },
      {
        title: 'Total Responses',
        value: fetchSurveyDetailsAPIResponse?.data?.totalResponses ?? '-',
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

  const onClickNavigate = (index: number) => {
    setDrawerInfo({
      isOpen: true,
      formJson: fetchSurveyDetailsAPIResponse?.data?.formJson,
      formAnswers: fetchSurveyDetailsAPIResponse?.data?.formAnswers?.[index],
    });
  };

  const getData = useCallback(() => {
    const allData = fetchSurveyDetailsAPIResponse?.data?.formAnswers || [];

    return allData.map((item, index) => {
      let responseBy = '';
      console.log(item?.submittedBy, item?.teamMemberId, item?.customerId);
      if (item?.submittedBy !== null) {
        if (item?.submittedBy === item?.teamMemberId) {
          responseBy = item?.teamMemberName;
        } else {
          responseBy = item?.customerName;
        }
      } else {
        responseBy = item?.customerName;
      }
      const row: Record<string, any> = {
        sNo: index + 1,
        responseBy: {
          title: responseBy || '<NA>',
          isHyperLink: true,
          navigate: () => {
            onClickNavigate(index);
          },
        },
      };

      const answers = item.answers || {};
      Object.entries(answers).forEach(([key, value]) => {
        console.log(key, value);
        let formJsonObj: Element;
        for (
          let i = 0;
          i < fetchSurveyDetailsAPIResponse?.data?.formJson?.pages.length;
          i++
        ) {
          let page = fetchSurveyDetailsAPIResponse?.data?.formJson?.pages?.[i];
          let elements = page?.elements;
          formJsonObj = elements?.find((j) => j?.title === key);
        }
        let val = value;
        if (Array.isArray(value)) {
          val = value.join(', ');
        } else {
          if (formJsonObj?.choices && formJsonObj?.choices?.length) {
            val =
              formJsonObj?.choices &&
              formJsonObj?.choices?.find((j) => j?.value === value)?.text;
          } else {
            val = String(value);
          }
        }
        row[key] = val;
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
    drawerInfo,
    setDrawerInfo,
  };
};
