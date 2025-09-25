import React, { useEffect, useMemo, useState } from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import './survey-form-screen.scss';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { useParams } from 'react-router-dom';
import {
  getCustomerInvite,
  useAppSelector,
  useContinueChatMutation,
  useLazyGetSurveyFormByIdQuery,
  useSubmitSurveyFormMutation,
} from '@zonofi/zono-money-store';
import { SurveySuccessful } from './survey-successful';

export const SurveyFormScreen: React.FC = () => {
  const params = useParams();

  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;
  const customerId = inviteData?.inviteId;

  const [formJson, setFormJson] = useState({});
  const { formId } = params;

  const [fetchSurveyFormAPI, fetchSurveyFormAPIResponse] =
    useLazyGetSurveyFormByIdQuery();
  const [submitSurveyFormAPI, submitSurveyFormAPIResponse] =
    useSubmitSurveyFormMutation();
  const [continueChatAPI] = useContinueChatMutation();
  const survey = useMemo(() => {
    const model = new Model(formJson);
    model.showCompletedPage = false;
    model.showTitle = false;
    return model;
  }, [formJson]);

  useEffect(() => {
    fetchSurveyFormAPI({
      formId: formId,
      params: {
        sellerWorkspaceId: workspaceId,
        customerId: customerId,
      },
    });
  }, [formId]);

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
      submitSurveyFormAPI({
        formId: formId,
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          customerId: customerId,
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

  useEffect(() => {
    if (submitSurveyFormAPIResponse?.isSuccess) {
      continueChatAPI({
        sessionId: inviteData?.buyer?.waSessionId,
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          prefilledVariables: {
            formAnswerId: submitSurveyFormAPIResponse?.data?.id,
          },
        },
      });
    }
  }, [submitSurveyFormAPIResponse]);
  console.log('formJson: ', formJson);

  return (
    <div className="survey-form-screen font-primary">
      <div className="survey-form-screen-header">
        <div className="catalog-header-seller">
          <div className="catalog-header-seller-logo-container">
            {inviteData?.seller?.profileImg ? (
              <img
                src={inviteData?.seller?.profileImg}
                className="catalog-header-seller-logo-container-img"
              />
            ) : (
              <img src={SVGS.UserProfileIcon} />
            )}
          </div>
          <div className="catalog-header-seller-info">
            <span className="catalog-header-seller-info-name font-primary-semibold">
              {inviteData?.seller?.name}
            </span>
            <span className="catalog-header-seller-info-subtitle font-primary">
              {fetchSurveyFormAPIResponse?.data?.title}
            </span>
          </div>
        </div>
        <div />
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
