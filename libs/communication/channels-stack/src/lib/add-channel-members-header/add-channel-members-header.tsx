import { getChannelPath } from '@zonofi/comms-helpers';
import {
  getAllFolders,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { useContext } from 'react';
import React from 'react';

interface AddChannelMembersHeaderProps {
  onClose: () => void;
  isNewChannel: boolean;
  openSkipModal: () => void;
}

export const AddChannelMembersHeader: React.FC<
  AddChannelMembersHeaderProps
> = ({ onClose, isNewChannel, openSkipModal }) => {
  const { theme } = useContext(ThemeContext);
  const channel = useAppSelector(getCurrentChannel);
  const folderList = useAppSelector(getAllFolders);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.mB12,
      }}
    >
      <div>
        <div
          style={{
            ...theme.fontConfig.bold,
            fontSize: 20,
            color: theme.text.primary,
          }}
        >
          Add Customers to Channel
        </div>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: colors.gray.primary,
          }}
        >
          {`${getChannelPath(folderList, channel?.folderId || '').join(
            ' / '
          )} / ${channel?.channelName}`}
        </div>
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        {isNewChannel && (
          <div
            style={{
              border: `1px solid ${theme.secondary}`,
              borderRadius: 74,
              ...globalStyles.pT6,
              ...globalStyles.pB6,
              ...globalStyles.pL20,
              ...globalStyles.pR20,
              ...globalStyles.mR12,
              cursor: 'pointer'
            }}
            onClick={openSkipModal}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: 14,
                color: theme.secondary,
              }}
            >
              Skip
            </span>
          </div>
        )}
        <div style={{ cursor: 'pointer' }} onClick={onClose}>
          <CustomSvg
            svg={SHARED_SVGS.CloseIcon}
            colors={{ fill: theme.closeIcon }}
          />
        </div>
      </div>
    </div>
  );
};
