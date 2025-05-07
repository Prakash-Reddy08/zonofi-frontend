import React from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
// import 'survey-core/defaultV2.min.css';
// import 'survey-core/defaultV2.css';

export const SellerSurveyRenderer = () => {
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
  const survey = new Model(surveyJson);

  survey.onComplete.add((sender) => {
    // Access result data here
    console.log('Survey results:', sender.data);
  });

  return <Survey model={survey} />;
};
