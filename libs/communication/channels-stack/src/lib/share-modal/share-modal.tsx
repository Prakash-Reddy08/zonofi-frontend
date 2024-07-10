import { MultiToast } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActionToastData,
  updateActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
  MultiToastType,
  actionToastContent,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext } from 'react';

interface ShareModalProps {
  channelId: string;
  workspaceId: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  channelId,
  workspaceId,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionToastData = useAppSelector(getActionToastData);

  return (
    <div
      style={{
        background: theme.primary,
        border: '1px solid #C9CCD680',
        borderRadius: 4,
        padding: 24,
        position: 'fixed',
        top: 130,
        right: 270,
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          fontSize: 16,
        }}
      >
        SHARE INVITE
      </div>
      <div
        style={{
          ...theme.fontConfig.regular,
          color: colors.gray.primary,
          fontSize: 14,
          paddingTop: 24,
        }}
      >
        Send a invite link to you customers to join the channel.
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          ...globalStyles.borderRd8,
          ...globalStyles.p12,
          ...globalStyles.mT8,
          background: '#F5F5F5',
          border: '1px solid #DFE0E080',
          maxWidth: 400,
        }}
      >
        <span
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            fontSize: 16,
            whiteSpace: 'nowrap',
            overflow: 'auto',
          }}
        >
          {`${window.location.hostname === 'localhost' ? 'http' : 'https'}://${
            window.location.host
          }
          /channels/invite?channelId=${channelId}
          &principalWorkspaceId=${workspaceId}`}
        </span>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            const protocol =
              window.location.hostname === 'localhost' ? 'http' : 'https';
            const string = `${protocol}://${window.location.host}/channels/invite?channelId=${channelId}&principalWorkspaceId=${workspaceId}`;
            navigator.clipboard.writeText(string);
            const actionToastContentData = actionToastContent({
              actionPerformed: 'copied',
              entity: 'link',
            });
            dispatch(
              updateActionToastData({
                visibility: true,
                title: actionToastContentData.title,
                description: actionToastContentData.description,
                type: MultiToastType.SUCCESS,
              })
            );
          }}
        >
          <img src={SHARED_SVGS.CopyIcon} alt="" />
        </span>
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};
