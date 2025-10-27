import React, { ReactNode, useRef } from 'react';
import './detail-wrapper.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoSelect } from '@zonofi/zo-components';
import { ErpSystemsAppEnum } from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';
import { capitalize } from 'lodash';

interface DetailWrapperProps {
  title: string;
  subtitle: string;
  logoSrc: string;
  isInstallView: boolean;
  onGoBack: () => void;
  onInstall: () => void;
  children: ReactNode;
  showPrimaryButton?: boolean;
  showSecondaryButton?: boolean;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onSecondaryButtonClick?: () => void;
  isSecondaryButtonLoading?: boolean;
  showGenerateButton?: boolean;
  showGenerateZohoCredentials?: boolean;
  onGenerateButtonClick?: (app: string) => void;
  isGenerateLoading?: boolean;
  primaryButtonIcon?: string;
  generateButtonIcon?: string;
}

export const DetailWrapper: React.FC<DetailWrapperProps> = ({
  title,
  subtitle,
  logoSrc,
  isInstallView,
  onGoBack,
  onInstall,
  children,
  showPrimaryButton,
  showSecondaryButton,
  primaryButtonText,
  secondaryButtonText,
  onSecondaryButtonClick,
  isSecondaryButtonLoading,
  onGenerateButtonClick,
  showGenerateButton,
  isGenerateLoading,
  primaryButtonIcon,
  generateButtonIcon,
  showGenerateZohoCredentials,
}) => {
  const ref = useRef<PopupActions>(null);
  return (
    <div className="integration-detail-wrapper">
      <div className="integration-detail-wrapper__right">
        {!isInstallView && (
          <button
            className="integration-detail-wrapper__left"
            onClick={onGoBack}
          >
            <img src={SHARED_SVGS.BackArrowLT} alt="" />
          </button>
        )}
        <div className="integration-detail-wrapper__right-container">
          <div className="integration-detail-wrapper__header">
            <div className="integration-detail-wrapper__logo-container">
              <img
                src={logoSrc}
                alt={`${title} logo`}
                className="integration-detail-wrapper__logo"
              />
            </div>
            <div className="integration-detail-wrapper__title-container">
              <div className="integration-detail-wrapper__title primary-font-semibold">
                {title}
              </div>
              <div className="integration-detail-wrapper__subtitle primary-font-regular">
                {subtitle}
              </div>
            </div>
            <div className="integration-detail-wrapper__actions">
              {showPrimaryButton && (
                <ZoButton
                  className={`integration-detail-wrapper__install-button primary-font-semibold`}
                  variant="primary"
                  onClick={onInstall}
                  label={primaryButtonText || 'Install'}
                  startIcon={
                    primaryButtonIcon ? (
                      <img src={primaryButtonIcon} alt="" />
                    ) : undefined
                  }
                />
              )}
              {showSecondaryButton && (
                <ZoButton
                  className={`integration-detail-wrapper__install-button primary-font-semibold`}
                  variant="secondary"
                  onClick={() => onSecondaryButtonClick?.()}
                  label={secondaryButtonText || 'Uninstall'}
                  isLoading={isSecondaryButtonLoading}
                />
              )}
              {showGenerateButton && (
                // <ZoButton
                //   className={`integration-detail-wrapper__install-button generate-button primary-font-semibold`}
                //   onClick={() => onGenerateButtonClick?.()}
                //   label={'Generate Key'}
                //   startIcon={
                //     generateButtonIcon ? (
                //       <img src={generateButtonIcon} alt="" />
                //     ) : undefined
                //   }
                //   isLoading={isGenerateLoading}
                // />
                <Popup
                  on="click"
                  position={'bottom left'}
                  arrow={false}
                  ref={ref}
                  trigger={
                    <div
                      className={`integration-detail-wrapper__install-button generate-button primary-font-semibold`}
                      onClick={() => {}}
                    >
                      <img src={generateButtonIcon} alt="" /> Generate Key{' '}
                      <img
                        src={SHARED_SVGS.ArrowDownWhite}
                        width={20}
                        height={20}
                        alt=""
                      />
                    </div>
                  }
                >
                  <div className="system-apps-dropdown-container">
                    {Object.values(ErpSystemsAppEnum).map((app) => (
                      <div
                        className="system-apps-dropdown-container__item primary-font-regular seller-font-size-medium"
                        onClick={() => onGenerateButtonClick?.(app)}
                      >
                        {capitalize(app)}
                      </div>
                    ))}
                  </div>
                </Popup>
              )}
              {showGenerateZohoCredentials && (
                <ZoButton
                  className={`integration-detail-wrapper__install-button generate-button primary-font-semibold`}
                  onClick={() =>
                    onGenerateButtonClick?.(ErpSystemsAppEnum.ZOHO)
                  }
                  label={'Generate Key'}
                  startIcon={
                    generateButtonIcon ? (
                      <img src={generateButtonIcon} alt="" />
                    ) : undefined
                  }
                  isLoading={isGenerateLoading}
                />
              )}
            </div>
          </div>
          <div className="integration-detail-wrapper__content">{children}</div>
        </div>
      </div>
    </div>
  );
};
