import React, { useMemo } from 'react';
import { Drawer } from '@mui/material';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import './survey-details-drawer.scss';
import { Avatar } from '@zonofi/shared';
import {
  FormJson,
  SurveyDetailsResponseFormAnswer,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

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
  const formNameTitleMap = useMemo(() => {
    let res = {};

    selectedFormJson?.pages?.forEach((page) => {
      page?.elements?.forEach((element) => {
        res[element?.title] = element?.name;
      });
    });

    return res;
  }, [selectedFormJson]);

  const prefilledAnswers = useMemo(() => {
    let inputTitles: string[] = [];

    selectedFormJson?.pages?.forEach((page) => {
      page?.elements?.forEach((element) => {
        inputTitles?.push(element?.title);
      });
    });

    let answers = {};

    inputTitles?.forEach((inputTitle) => {
      answers[formNameTitleMap?.[inputTitle]] =
        selectedFormAnswers?.answers?.[inputTitle];
    });

    return answers;
  }, [selectedFormAnswers, selectedFormJson]);

  const survey = new Model(selectedFormJson);
  survey.data = prefilledAnswers;
  survey.mode = 'display';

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
            <Avatar title={'Sridhar Inc'} size={40} />
            <div className="survey-details-drawer-header-left-title">
              <span className="primary-font-bold seller-font-size-medium">
                {selectedFormAnswers?.customerId}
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
          <div className="survey-details-drawer-header-right"></div>
        </div>
        <Survey model={survey} />
      </div>
    </Drawer>
  );
};
