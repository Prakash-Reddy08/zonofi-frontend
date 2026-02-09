import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import './turnover-scheme-details.scss';

import type { TurnOverSchemeSummaryDetails } from './hooks/use-turnover-scheme-details';

export interface TurnoverSchemeDetailsHeaderProps {
  summaryDetails: TurnOverSchemeSummaryDetails;
  onBack?: () => void;
  onSchemeDetailsClick?: () => void;
}

const getStatusClassName = (status: TurnOverSchemeSummaryDetails['status']) => {
  switch (status) {
    case 'Active':
      return 'turnover-scheme-details-status turnover-scheme-details-status--active';
    case 'Upcoming':
      return 'turnover-scheme-details-status turnover-scheme-details-status--upcoming';
    case 'Expired':
      return 'turnover-scheme-details-status turnover-scheme-details-status--expired';
    case 'Disabled':
      return 'turnover-scheme-details-status turnover-scheme-details-status--disabled';
    default:
      return 'turnover-scheme-details-status';
  }
};

export const TurnoverSchemeDetailsHeader: React.FC<
  TurnoverSchemeDetailsHeaderProps
> = ({ summaryDetails, onBack, onSchemeDetailsClick }) => {
  return (
    <div className="turnover-scheme-details-header">
      <div className="turnover-scheme-details-header-left">
        <button
          type="button"
          className="turnover-scheme-details-back-btn"
          onClick={onBack}
        >
          <img
            src={SHARED_SVGS.LeftArrow}
            className="turnover-scheme-details-back-icon"
            alt=""
          />
        </button>

        <div className="turnover-scheme-details-header-title">
          <div className="turnover-scheme-details-title-row">
            <GetString
              text={summaryDetails.schemeName}
              fontSize="18px"
              fontStyle="semibold"
            />
            <span className={getStatusClassName(summaryDetails.status)}>
              <GetString
                text={summaryDetails.status}
                fontSize="12px"
                fontStyle="regular"
              />
            </span>
          </div>

          <div className="turnover-scheme-details-subtitle-row">
            <GetString
              text={`${summaryDetails.schemeCode} • ${summaryDetails.startDate} - ${summaryDetails.endDate}${summaryDetails.durationLabel}`}
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="turnover-scheme-details-scheme-details-btn"
        onClick={onSchemeDetailsClick}
      >
        <img
          src={SHARED_SVGS.EyeIconBlue}
          className="turnover-scheme-details-eye-icon"
          alt=""
        />
        <GetString
          text="Scheme Details"
          fontSize="14px"
          fontStyle="semibold"
          fontColor="#32A7E8"
        />
      </button>
    </div>
  );
};
