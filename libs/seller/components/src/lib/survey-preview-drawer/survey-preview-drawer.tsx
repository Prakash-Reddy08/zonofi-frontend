import React from 'react';
import { Drawer } from '@mui/material';
import { Survey } from 'survey-react-ui';
import './survey-preview-drawer.scss';
import { Model } from 'survey-core';
import { ListSurveyFormsResponseData } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface SurveyPreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedForm: ListSurveyFormsResponseData;
}

export const SurveyPreviewDrawer: React.FC<SurveyPreviewDrawerProps> = ({
  isOpen,
  onClose,
  selectedForm,
}) => {
  const survey = new Model(selectedForm?.formJson);
  survey.mode = 'display';
  survey.showTitle = false;

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
        },
      }}
    >
      <div className="survey-details-drawer">
        <div className="survey-details-drawer-header">
          <span className="primary-font-semibold seller-font-size-subheading">
            {selectedForm?.title}
          </span>
          <img
            src={SHARED_SVGS.CloseCrossIcon}
            onClick={onClose}
            style={{ cursor: 'pointer', height: 15, width: 15 }}
          />
        </div>
        <Survey model={survey} />
      </div>
    </Drawer>
  );
};
