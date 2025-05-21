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

  return <Survey model={survey} />;
};
