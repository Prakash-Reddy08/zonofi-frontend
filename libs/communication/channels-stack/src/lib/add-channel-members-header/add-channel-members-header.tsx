import { getChannelPath, getChannelPathMetaData } from '@zonofi/comms-helpers';
import {
  ChannelTypeEnum,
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
import { Emoji } from 'emoji-picker-react';
import { useContext } from 'react';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { colorShadeConfig } from '../channel-side-panel-list/colorConfig';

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

  const channelPathMetaData = getChannelPathMetaData(
    folderList,
    channel?.folderId
  );

  const renderPath = () => {
    return (
      <>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: colors.gray.primary,
            letterSpacing: '0.4px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {channelPathMetaData?.map((item) => {
            if (item?.parentId) {
              return (
                <>
                  <Icon
                    name="folder"
                    size={18}
                    color={
                      colorShadeConfig[channelPathMetaData?.[0]?.colorCode]?.[
                        Number(item?.shadeVariation)
                      ]
                    }
                    type="ionicon"
                  />
                  &nbsp;{`${item?.name} /`}&nbsp;
                </>
              );
            }
            return (
              <>
                <Icon
                  name="megaphone"
                  size={18}
                  color={item.colorCode ? item.colorCode : '#5995C7'}
                  type="foundation"
                />
                &nbsp;{`${item?.name} /`}&nbsp;
              </>
            );
          })}
        </span>
        <Emoji unified={channel?.emojiId} size={16} />
        &nbsp;
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: colors.gray.primary,
            letterSpacing: '0.4px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {channel?.channelName}
        </span>
      </>
    );
  };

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
            marginBottom: 5,
          }}
        >
          {channel?.channelSubType === ChannelTypeEnum.ISSUETHREAD
            ? 'Add team members to Thread'
            : 'Add Customers to Channel'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {renderPath()}
          {/* {`${getChannelPath(folderList, channel?.folderId || '').join(' / ')}`}
          <Emoji unified={channel?.emojiId} size={10} /> {channel?.channelName} */}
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
              cursor: 'pointer',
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
