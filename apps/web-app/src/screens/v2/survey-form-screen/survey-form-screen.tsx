import React, { useEffect } from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import './survey-form-screen.scss';
import testForm from './test-form';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useParams } from 'react-router-dom';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import {
  getCustomerInvite,
  useLazyGetSurveyFormByIdQuery,
} from '@zonofi/zono-money-store';

export const SurveyFormScreen: React.FC = () => {
  const params = useParams();

  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;
  const customerId = inviteData?.inviteId;

  const { formId } = params;

  const [fetchSurveyFormAPI, fetchSurveyFormAPIResponse] =
    useLazyGetSurveyFormByIdQuery();

  const survey = new Model(testForm);

  survey.onComplete.add((sender) => {
    // Access result data here
    console.log('Survey results:', sender.data);
  });

  useEffect(() => {
    fetchSurveyFormAPI({
      formId: formId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [formId]);

  console.log('fetchSurveyFormAPIResponse: ', fetchSurveyFormAPIResponse);

  return (
    <div className="survey-form-screen">
      <div className="survey-form-screen-header">
        <div></div>
        <img src={SVGS.ZotokLogoGreen} />
      </div>
      <div className="survey-form-screen-body">
        <Survey model={survey} />
      </div>
    </div>
  );
};
