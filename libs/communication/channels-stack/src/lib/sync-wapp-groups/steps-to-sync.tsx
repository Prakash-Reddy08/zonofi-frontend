import React, { useContext } from 'react';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

export const StepsToSync: React.FC<{
  openPreview: () => any;
}> = ({ openPreview }) => {
  const { theme } = useContext(ThemeContext);
  const accessToken = useAppSelector(getToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  return (
    <div className="sync-wapp-groups-main">
      <a
        href={`https://web.whatsapp.com?workspaceId=${workspaceId}`}
        target="_blank"
      >
        Click here to go to WhatsApp
      </a>
      <br />
      <br />
      <span style={{ ...theme.fontConfig.regular }} onClick={openPreview}>
        View last synced
      </span>
    </div>
  );
};
