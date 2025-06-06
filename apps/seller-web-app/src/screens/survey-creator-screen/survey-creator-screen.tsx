import React from 'react';
import { SurveyCreatorComponent } from 'survey-creator-react';
import './survey-creator-screen.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useSurveyCreatorScreen } from './use-survey-creator-screen';
import { TailSpin } from 'react-loader-spinner';
import "survey-core/survey-core.css";
import "survey-creator-core/survey-creator-core.css";

export const SurveyCreateScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    onSubmit,
    isBtnDisabled,
    creator,
    createFormAPIResponse,
    isLoading,
    onUpdate,
    fetchSurveyDetailsAPIResponse,
    updateSurveyFormAPIResponse,
  } = useSurveyCreatorScreen();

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
            {!fetchSurveyDetailsAPIResponse?.isLoading &&
              (fetchSurveyDetailsAPIResponse?.data?.title
                ? fetchSurveyDetailsAPIResponse?.data?.title
                : 'Create New Form')}
          </span>
        </div>

        <ZoButton
          onClick={
            fetchSurveyDetailsAPIResponse?.data?.formId ? onUpdate : onSubmit
          }
          label={
            fetchSurveyDetailsAPIResponse?.data?.formId ? 'Update' : 'Create'
          }
          size="medium"
          isLoading={
            createFormAPIResponse?.isLoading ||
            updateSurveyFormAPIResponse?.isLoading
          }
          disabled={isBtnDisabled}
        />
      </div>
      {isLoading ? (
        <div className="survey-create-screen-loading">
          <TailSpin height={40} width={40} />
        </div>
      ) : (
        <SurveyCreatorComponent creator={creator} />
      )}
    </div>
  );
};
