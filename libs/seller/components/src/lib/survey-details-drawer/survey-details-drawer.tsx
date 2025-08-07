import React from 'react';
import { Drawer } from '@mui/material';
import { Survey } from 'survey-react-ui';
import './survey-details-drawer.scss';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import {
  FormJson,
  SurveyDetailsResponseFormAnswer,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useSurveyDetailsDrawer } from './use-survey-details-drawer';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
interface SurveyDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFormJson: FormJson;
  selectedFormAnswers: SurveyDetailsResponseFormAnswer;
}

export const SurveyDetailsDrawer: React.FC<SurveyDetailsDrawerProps> = ({
  isOpen,
  onClose,
  selectedFormJson,
  selectedFormAnswers,
}) => {
  const { survey } = useSurveyDetailsDrawer(
    selectedFormJson,
    selectedFormAnswers
  );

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
          <div className="survey-details-drawer-header-left">
            <Avatar title={selectedFormAnswers?.customerName} size={40} />
            <div className="survey-details-drawer-header-left-title">
              <span className="primary-font-semibold seller-font-size-medium">
                {selectedFormAnswers?.customerName}
              </span>
              <span className="primary-font-regular seller-font-size-small">
                {selectedFormAnswers?.submittedAt
                  ? `Responded on ${moment(
                      selectedFormAnswers?.submittedAt
                    ).format('DD/MM/YYYY, hh:mm A')}`
                  : ''}
              </span>
            </div>
          </div>
          <div className="survey-details-drawer-header-right">
            <img
              src={SHARED_SVGS.CloseCrossIcon}
              onClick={onClose}
              style={{ cursor: 'pointer', height: 15, width: 15 }}
            />
          </div>
        </div>
        <Survey model={survey} />
      </div>
    </Drawer>
  );
};
