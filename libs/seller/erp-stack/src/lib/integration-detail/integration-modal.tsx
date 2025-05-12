import React from 'react';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './integration-modal.scss';
type ModalType = 'install' | 'success';

interface ModalConfig {
  title: string;
  subtitle?: string;
  showHeader: boolean;
  showSuccessIcon: boolean;
  primaryButtonText: string;
  primaryButtonIcon?: string;
  showSecondaryButton: boolean;
  secondaryButtonText?: string;
  secondaryButtonIcon?: string;
  bodyClass: string;
}

interface ModalConfigs {
  [key: string]: ModalConfig;
}

interface ModalProps {
  isOpen: boolean;
  integration:
    | Omit<IntegrationCardProps, 'onInstall' | 'onViewDetails'>
    | undefined;
  type: ModalType;
  onPrimaryAction: () => void;
  onSecondaryAction?: () => void;
  isLoading?: boolean;
}

export const IntegrationModal: React.FC<ModalProps> = ({
  isOpen,
  integration,
  type,
  onPrimaryAction,
  onSecondaryAction,
  isLoading,
}) => {
  if (!isOpen) return null;

  const config: ModalConfigs = {
    install: {
      title: 'Are you sure you want to install this app?',
      showHeader: true,
      showSuccessIcon: false,
      primaryButtonText: 'Install',
      primaryButtonIcon: SHARED_SVGS.DownloadWhiteIcon,
      showSecondaryButton: true,
      secondaryButtonText: 'Cancel',
      secondaryButtonIcon: SHARED_SVGS.CloseBlueIcon,
      bodyClass: '',
    },
    success: {
      title: 'App installed!',
      subtitle: `Your ${integration?.title} app has been installed successfully.`,
      showHeader: false,
      showSuccessIcon: true,
      primaryButtonText: 'Done',
      showSecondaryButton: false,
      bodyClass: 'integration-success',
    },
  };

  const modalConfig = config[type];

  return (
    <div className="integration-modal-overlay">
      <div className="integration-modal-content">
        {modalConfig.showHeader && (
          <div className="integration-modal-header">
            <div className="primary-font-semibold">{modalConfig.title}</div>
          </div>
        )}

        <div
          className={`integration-modal-body primary-font-regular ${modalConfig.bodyClass}`}
        >
          {modalConfig.showSuccessIcon && (
            <img
              src={SHARED_SVGS.SuccessTickMedium}
              alt=""
              className="success-icon"
            />
          )}

          {!modalConfig.showHeader && (
            <div className="primary-font-semibold">{modalConfig.title}</div>
          )}
          {modalConfig.subtitle && (
            <div className="primary-font-regular integration-modal-success-subtitle">
              {modalConfig.subtitle}
            </div>
          )}

          <div className="app-info">
            <div className="app-icon">
              <img src={integration?.logoSrc} alt={integration?.title} />
            </div>
            <div className="app-details">
              <div className="app-title primary-font-semibold">
                {integration?.title}
              </div>
              <div className="app-vendor primary-font-regular">
                {integration?.subtitle}
              </div>
            </div>
          </div>
        </div>

        <div className="integration-modal-footer">
          <ZoButton
            className={'integration-button primary-font-semibold'}
            onClick={onPrimaryAction}
            variant="primary"
            label={modalConfig.primaryButtonText}
            startIcon={
              modalConfig.primaryButtonIcon ? (
                <img src={modalConfig.primaryButtonIcon} />
              ) : undefined
            }
            isLoading={isLoading}
          />
          {modalConfig.showSecondaryButton && (
            <ZoButton
              className={'integration-button primary-font-semibold'}
              onClick={() => onSecondaryAction?.()}
              variant="secondary"
              startIcon={<img src={modalConfig.secondaryButtonIcon} />}
              label={modalConfig.secondaryButtonText}
            />
          )}
        </div>
      </div>
    </div>
  );
};
