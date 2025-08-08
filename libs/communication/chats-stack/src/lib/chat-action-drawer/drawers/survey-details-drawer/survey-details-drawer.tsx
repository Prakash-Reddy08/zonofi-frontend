import React from 'react';
import { Drawer } from '@mui/material';
import { Survey } from 'survey-react-ui';
import './survey-details-drawer.scss';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import moment from 'moment';
import { useSurveyDetailsDrawer } from './use-survey-details-drawer';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import { Spinner } from '@zonofi/seller-design-system';

export const SurveyDetailsDrawer: React.FC = () => {
  const { survey, chatActionData, onCloseDrawer, submittedAt, isLoading } =
    useSurveyDetailsDrawer();
  const currentChannel = useAppSelector(getCurrentChannel);
  return (
    <Drawer
      open={chatActionData?.open}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
        },
      }}
    >
      {isLoading ? (
        <div className="survey-details-drawer-loading">
          <Spinner size="medium" />
        </div>
      ) : (
        <div className="survey-details-drawer">
          <div className="survey-details-drawer-header">
            <div className="survey-details-drawer-header-left">
              <Avatar title={currentChannel?.channelName || 'NA'} size={40} />
              <div className="survey-details-drawer-header-left-title">
                <span className="primary-font-semibold seller-font-size-medium">
                  {currentChannel?.channelName}
                </span>
                <span className="primary-font-regular seller-font-size-small">
                  {submittedAt
                    ? `Responded on ${moment(submittedAt).format(
                        'DD/MM/YYYY, hh:mm A'
                      )}`
                    : ''}
                </span>
              </div>
            </div>
            <div className="survey-details-drawer-header-right">
              <img
                src={SHARED_SVGS.CloseCrossIcon}
                onClick={onCloseDrawer}
                style={{ cursor: 'pointer', height: 15, width: 15 }}
              />
            </div>
          </div>
          <Survey model={survey} />
        </div>
      )}
    </Drawer>
  );
};
