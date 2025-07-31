import { useEffect, useMemo } from 'react';
import { Model } from 'survey-core';
import './survey-details-drawer.scss';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getWorkspaceId,
  useAppSelector,
  useLazyGetSurveyFormDetailsByIdQuery,
} from '@zonofi/seller-rtk-store';

export const useSurveyDetailsDrawer = () => {
  const chatActionData = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getSurveyFormDetailsAPI, getSurveyFormDetailsAPIResponse] =
    useLazyGetSurveyFormDetailsByIdQuery();
  const selectedFormJson = getSurveyFormDetailsAPIResponse?.data?.formJson;
  const selectedFormAnswers = getSurveyFormDetailsAPIResponse?.data?.answers;
  const formNameTitleMap = useMemo(() => {
    const res: any = {};

    selectedFormJson?.pages?.forEach((page) => {
      page?.elements?.forEach((element) => {
        res[element?.title] = element?.name;
      });
    });

    return res;
  }, [selectedFormJson]);

  const prefilledAnswers = useMemo(() => {
    const inputTitles: string[] = [];

    selectedFormJson?.pages?.forEach((page) => {
      page?.elements?.forEach((element) => {
        inputTitles?.push(element?.title);
      });
    });

    const answers: any = {};

    inputTitles?.forEach((inputTitle) => {
      answers[formNameTitleMap?.[inputTitle]] =
        selectedFormAnswers?.[inputTitle];
    });

    return answers;
  }, [selectedFormAnswers, selectedFormJson]);

  const survey = new Model(selectedFormJson);
  survey.data = prefilledAnswers;
  survey.mode = 'display';
  survey.showTitle = false;

  console.log('selectedFormAnswers: ', selectedFormAnswers);
  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  useEffect(() => {
    getSurveyFormDetailsAPI({
      answerId: chatActionData?.formAnswerId || '',
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  return {
    survey,
    chatActionData,
    onCloseDrawer,
    submittedAt: getSurveyFormDetailsAPIResponse?.data?.submittedAt,
    isLoading: getSurveyFormDetailsAPIResponse?.isFetching,
  };
};
