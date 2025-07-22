import React from 'react';
import './campaign-jtbd-creation.scss';

export const CampaignJTBDCreation: React.FC = () => {
  return (
    <div className="campaign-jtbd-creation">
      <div className="seller-font-size-sub-heading campaign-jtbd-creation-header primary-font-bold">
        <span>Seems no plan is active.</span>
        <span>
          Let us still publish the test campaign and review the customer
          experience here{' '}
          <span role="img" aria-label="rocket">
            🚀
          </span>
        </span>
      </div>
      <div className="campaign-jtbd-creation-body">
        <div className="campaign-jtbd-creation-body-form">
          <div className="campaign-jtbd-creation-body-form-header campaign-jtbd-creation-body-form-container"></div>
          <div className="campaign-jtbd-creation-body-form-body  campaign-jtbd-creation-body-form-container"></div>
        </div>
        <div className="campaign-jtbd-creation-body-preview"></div>
      </div>
    </div>
  );
};
