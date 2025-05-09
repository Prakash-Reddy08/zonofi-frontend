import React from 'react';

export const getSurveyScreenStatusTag = (status: boolean) => {
  if (!status) {
    return (
      <div className="survey-screen-status-tag survey-screen-status-tag-inactive">
        <span className="seller-font-size-small">Inactive</span>
      </div>
    );
  }
  return (
    <div className="survey-screen-status-tag survey-screen-status-tag-active">
      <span className="seller-font-size-small">Active</span>
    </div>
  );
};
