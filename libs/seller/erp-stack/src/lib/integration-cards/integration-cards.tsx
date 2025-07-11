import React from 'react';
import './integration-cards.scss';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { AppListCodes } from '@zonofi/seller-rtk-store';

export interface IntegrationCardProps {
  id: AppListCodes;
  title: string;
  subtitle?: string;
  description: string;
  logoSrc: string;
  isInstalled: boolean;
  isVisible?: boolean;
  isAvailable?: boolean;
  version?: string;
  onInstall: (id: AppListCodes) => void;
  onViewDetails: (id: AppListCodes) => void;
}

export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  id,
  title,
  subtitle,
  description,
  logoSrc,
  isInstalled,
  onInstall,
  onViewDetails,
  isAvailable,
}) => {
  const handleInstall = () => {
    onInstall(id);
  };

  return (
    <div
      className={`integration-card ${!isAvailable ? 'card-disable' : ''} ${
        id === AppListCodes.ZOTOKAPIS ? 'special' : ''
      }`}
    >
      <div className="integration-card__header">
        <div className="integration-card__logo-container">
          <img
            src={logoSrc}
            alt={`${title} logo`}
            className="integration-card__logo"
          />
        </div>
        <div className="integration-card__title-container">
          <div className="integration-card__title primary-font-semibold">
            {title}
          </div>
          {subtitle && (
            <div className="integration-card__subtitle primary-font-regular">
              {subtitle}
            </div>
          )}
        </div>
      </div>
      <div className="integration-card__description primary-font-regular">
        {description}
      </div>
      {!isInstalled ? (
        <ZoButton
          className={`integration-card__button`}
          onClick={handleInstall}
          label={'Install'}
          disabled={!isAvailable}
          startIcon={<img src={SHARED_SVGS.DownloadWhiteIcon} alt="" />}
        />
      ) : (
        <div className="integration-card__installed-wrapper">
          <div className="integration-card__installed-wrapper-left primary-font-semibold">
            <img src={SHARED_SVGS.SuccessTick} alt="" width={20} height={20} />
            Installed
          </div>
          <div
            className="integration-card__installed-wrapper-right primary-font-semibold"
            onClick={() => {
              if (!isAvailable) return;
              onViewDetails(id);
            }}
          >
            View Details
            <img src={SHARED_SVGS.ExternalLinkBlueIcon} alt="" />
          </div>
        </div>
      )}
    </div>
  );
};
