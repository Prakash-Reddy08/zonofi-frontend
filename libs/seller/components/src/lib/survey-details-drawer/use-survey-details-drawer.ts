import { useMemo } from 'react';
import { Model } from 'survey-core';
import './survey-details-drawer.scss';

export const useSurveyDetailsDrawer = (
  selectedFormJson,
  selectedFormAnswers
) => {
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
  survey.showTitle = false;

  console.log('selectedFormAnswers: ', selectedFormAnswers);

  return {
    survey,
  };
};
