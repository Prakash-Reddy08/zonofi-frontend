import React from 'react';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';

export const SurveyCreateScreen: React.FC = () => {
  const options = {};
  const creator = new SurveyCreator(options);

  return (
    <div
      style={{
        margin: 8,
        borderRadius: 6,
        flex: 1,
      }}
    >
      <SurveyCreatorComponent creator={creator} />
    </div>
  );
};
