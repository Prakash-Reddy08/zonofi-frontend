import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getToken,
  getRefreshToken,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { DrawerWrapperNew, GetString, ZoButton } from '@zonofi/zo-components';
import './typebot-preview-drawer.scss';
import { getConfigValue } from '@zonofi/common';
import { useAppSelector } from '@zonofi/seller-rtk-store';

interface TypebotPreviewDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  botName: string;
  botDescription: string;
  botId: string;
  onUseTemplate?: () => void;
}

export const TypebotPreviewDrawer: React.FC<TypebotPreviewDrawerProps> = ({
  drawerOpen,
  onClose,
  botName,
  botDescription,
  botId,
  onUseTemplate,
}) => {
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const workspaceId = useAppSelector(getWorkspaceId);

  const renderColseIcon = () => (
    <div className="typebot-preview-drawer-closeIcon">
      <SHARED_SVGS.CrossIconComponent
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  const iframeUrl = `https://botbuilder${
    getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
  }.zotok.ai/typebots/${botId}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&isGuest=true`;

  return (
    <DrawerWrapperNew
      open={drawerOpen}
      onClose={onClose}
      variant="default"
      width={'70%'}
    >
      <div className="typebot-preview-drawer">
        <div className="typebot-preview-drawer-header">
          <div className="typebot-preview-drawer-header-left">
            <GetString text={botName} fontSize="16px" fontStyle="semibold" />
            <GetString
              text={botDescription}
              fontSize="14px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
          </div>
          <div className="typebot-preview-drawer-header-right">
            <ZoButton
              variant="secondary"
              label="Use This Template"
              className="typebot-preview-drawer-use-template-btn"
              onClick={() => {
                onUseTemplate && onUseTemplate();
              }}
            />
            {renderColseIcon()}
          </div>
        </div>

        <div className="typebot-preview-drawer-body">
          <iframe
            src={iframeUrl}
            width="100%"
            height="100%"
            className="typebot-preview-drawer-iframe"
          />
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
