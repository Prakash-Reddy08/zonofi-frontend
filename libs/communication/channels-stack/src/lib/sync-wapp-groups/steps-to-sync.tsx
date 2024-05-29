import React, { useContext } from 'react';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_PNGS } from '@zonofi/communication-components';

export const StepsToSync: React.FC<{
  openPreview: () => any;
}> = ({ openPreview }) => {
  const { theme } = useContext(ThemeContext);
  const accessToken = useAppSelector(getToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  return (
    <div className="sync-wapp-groups-steps-main">
      <img
        src={COMMS_PNGS.SyncGroups}
        className="sync-wapp-groups-steps-icon"
      />
      <ol className="sync-wapp-groups-steps">
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          Install the plugin
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          <a
            href={`https://web.whatsapp.com?workspaceId=${workspaceId}`}
            target="_blank"
          >
            Click here to open WhatsApp
          </a>
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              textDecorationLine: 'underline',
              cursor: 'pointer',
            }}
            onClick={openPreview}
          >
            View last synced groups
          </span>
        </li>
      </ol>
    </div>
  );
};
