import React, { useEffect, useMemo, useState } from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import './survey-form-screen.scss';
import { LoadingSpinner, SVGS } from '@zonofi/seller-hub';
import { useParams } from 'react-router-dom';
import {
  getCustomerInvite,
  getSellerWorkspaceId,
  getTeamMemberId,
  useAppSelector,
  useLazyGetSurveyFormByIdQuery,
  useSubmitSurveyFormMutation,
} from '@zonofi/zono-money-store';
import { SurveySuccessful } from './survey-successful';

export const SurveyFormScreen: React.FC = () => {
  const params = useParams();

  const inviteData = useAppSelector(getCustomerInvite);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const teamMemberId = useAppSelector(getTeamMemberId);
  const customerId = inviteData?.inviteId;

  const [formJson, setFormJson] = useState({});
  const { formId } = params;

  const [fetchSurveyFormAPI, fetchSurveyFormAPIResponse] =
    useLazyGetSurveyFormByIdQuery();
  const [submitSurveyFormAPI, submitSurveyFormAPIResponse] =
    useSubmitSurveyFormMutation();

  const survey = useMemo(() => {
    const model = new Model(formJson);
    model.showCompletedPage = false;
    model.showTitle = false;
    return model;
  }, [formJson]);

  useEffect(() => {
    if (formId)
      fetchSurveyFormAPI({
        formId: formId,
        params: {
          sellerWorkspaceId: sellerWorkspaceId,
          teamMemberId: teamMemberId,
        },
      });
  }, [formId, sellerWorkspaceId, teamMemberId]);

  useEffect(() => {
    if (fetchSurveyFormAPIResponse?.isSuccess) {
      setFormJson(fetchSurveyFormAPIResponse?.data?.formJson);
    }
  }, [fetchSurveyFormAPIResponse]);

  useEffect(() => {
    if (!survey) return;

    const handleComplete = (sender: any, options: any) => {
      console.log('typeof:', typeof sender.data);
      options.showSaveInProgress();
      if (formId)
        submitSurveyFormAPI({
          formId: formId,
          params: {
            sellerWorkspaceId: sellerWorkspaceId,
          },
          body: {
            customerId: customerId,
            teamMemberId: teamMemberId,
            typebotId: '',
            resultId: '',
            answers: sender.data,
          },
        });
    };

    survey.onComplete.add(handleComplete);

    return () => {
      survey.onComplete.remove(handleComplete);
    };
  }, [survey]);

  console.log('formJson: ', formJson);

  return (
    <div className="survey-form-screen font-primary">
      <div className="survey-form-screen-header">
        <div></div>
        <img src={SVGS.ZotokLogo} alt="" />
      </div>
      <div className="survey-form-screen-body">
        {fetchSurveyFormAPIResponse?.isLoading ||
        fetchSurveyFormAPIResponse?.isFetching ||
        submitSurveyFormAPIResponse?.isLoading ? (
          <LoadingSpinner />
        ) : (fetchSurveyFormAPIResponse?.isSuccess &&
            Object.keys(formJson)?.length === 0) ||
          fetchSurveyFormAPIResponse?.isError ? (
          <span className="">Something went wrong!</span>
        ) : submitSurveyFormAPIResponse?.isSuccess ? (
          <SurveySuccessful />
        ) : (
          <Survey model={survey} />
        )}
      </div>
    </div>
  );
};
