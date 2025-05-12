import React from 'react';
import { Drawer } from '@mui/material';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import './survey-details-drawer.scss';
import { Avatar } from '@zonofi/shared';

interface SurveyDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurveyDetailsDrawer: React.FC<SurveyDetailsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const surveyJson = {
    pages: [
      {
        name: 'page1',
        elements: [
          {
            type: 'text',
            name: 'question1',
            title: 'Hi, what is your name?',
          },
          {
            type: 'text',
            name: 'question2',
            title: 'How old are you?',
          },
        ],
      },
    ],
    headerView: 'advanced',
  };

  const randomNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eli'];
  const randomAges = () => Math.floor(Math.random() * 60) + 18;

  const responseData = {
    question1: randomNames[Math.floor(Math.random() * randomNames.length)],
    question2: randomAges().toString(),
  };

  const survey = new Model(surveyJson);
  survey.data = responseData;
  survey.mode = 'display'; // Show in read-only mode

  if (responseData) {
    survey.data = responseData; // Pre-fill with previous answers
  }

  if (true) {
    survey.mode = 'display'; // This disables inputs and shows a read-only view
  }

  survey.onComplete.add((sender) => {
    // Access result data here
    console.log('Survey results:', sender.data);
  });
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
            <Avatar title="Ryan Bryant" size={38} />
            <div className="survey-details-drawer-header-left-title">
              <span className="primary-font-bold seller-font-size-medium">
                Ryan Bryant
              </span>
              <span className="primary-font-regular seller-font-size-small">
                Responded on 11/08/2025, 9:00 AM
              </span>
            </div>
          </div>
          <div className="survey-details-drawer-header-right"></div>
        </div>
        <Survey model={survey} />
      </div>
    </Drawer>
  );
};
