import React, { useEffect, useMemo, useState } from 'react';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';
import './survey-creator-screen.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useCreateSurveyFormMutation,
} from '@zonofi/seller-rtk-store';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';

export const SurveyCreateScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [creator] = useState(() => new SurveyCreator({}));
  const [formDetails, setFormDetails] = useState({
    surveyJson: undefined,
    title: '',
    description: '',
  });

  const [createFormAPI, createFormAPIResponse] = useCreateSurveyFormMutation();

  const isBtnDisabled = useMemo(() => {
    let temp = formDetails?.surveyJson;
    if (temp) {
      delete temp['headerView'];
    }

    console.log('temp: ', temp);
    return createFormAPIResponse?.isLoading || temp
      ? Object.keys(temp).length === 0
      : false;
  }, [formDetails, createFormAPIResponse]);

  const onSubmit = () => {
    createFormAPI({
      body: {
        title: formDetails?.title || '',
        description: formDetails?.description || '',
        formJson: formDetails?.surveyJson || {},
        formType: 'survey',
        workspaceId: workspaceId,
        isActive: true,
      },
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  useEffect(() => {
    const handleModified = () => {
      const surveyJson = creator.JSON;

      setFormDetails({
        title: surveyJson?.title || '',
        description: surveyJson?.description || '',
        surveyJson: surveyJson,
      });

      console.log('Survey JSON:', surveyJson);
      console.log('Title:', surveyJson?.title);
      console.log('Description:', surveyJson?.description);
    };

    creator.onModified.add(handleModified);

    // Call once on mount
    handleModified();

    return () => {
      creator.onModified.remove(handleModified);
    };
  }, [creator]);

  useEffect(() => {
    if (createFormAPIResponse?.isSuccess) {
      navigate(ALL_ROUTES.SURVEYS_SCREEN.path);
    }
  }, [createFormAPIResponse]);

  console.log(formDetails);

  return (
    <div className="survey-create-screen">
      <div className="survey-create-screen-header">
        <div
          className="survey-create-screen-header-left primary-font-semibold"
          onClick={() => {
            navigate(ALL_ROUTES.SURVEYS_SCREEN.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Create New Form
          </span>
        </div>
        <ZoButton
          onClick={onSubmit}
          label={'Create'}
          size="medium"
          isLoading={createFormAPIResponse?.isLoading}
          disabled={isBtnDisabled}
        />
      </div>
      <SurveyCreatorComponent creator={creator} />
    </div>
  );
};
