import React, { useContext, useMemo } from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChannelDetailsTabs,
  titleTruncate,
  ChannelTypeEnum,
  ThemeContext,
} from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { Tooltip } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface ChatHeaderProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
}

function toTitleCase(str = '') {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  openDetailsDrawer,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const channel = useAppSelector(getCurrentChannel);
  const uuid = useAppSelector(getUserData).id;
  const {
    id,
    isActive,
    emojiId,
    channelName,
    type,
    customers,
    teamMembers,
    ownerId,
  } = channel;
  const title = titleTruncate(channelName, 50);
  const isApp = type !== ChannelTypeEnum.APP;
  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isThread = threadTypes.includes(type);

  const namesString = customers
    ?.map((obj, index, array) =>
      index === array.length - 1 && teamMembers?.length === 0
        ? toTitleCase(obj?.companyName?.toLowerCase())
        : toTitleCase(obj?.companyName?.toLowerCase()) + ', '
    )
    .join('');

  const namesString2 = teamMembers
    ?.map((obj, index, array) =>
      index === array.length - 1
        ? toTitleCase(obj?.employeeName?.toLowerCase())
        : toTitleCase(obj?.employeeName?.toLowerCase()) + ', '
    )
    .join('');

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const [updateThread] = useUpdateThreadStateMutation();

  const onPress = () => {
    updateThread({
      sellerWorkspaceId,
      channelId: id,
      isActive: !isActive,
    });
  };

  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="pn-header"
      onClick={
        isApp
          ? () => {
              openDetailsDrawer(ChannelDetailsTabs.ABOUT);
            }
          : null
      }
    >
      <div className="pn-header__left">
        <Avatar size="small" title={title} id={id} emoji={emojiId} />
        <div>
          <div
            style={theme.fontConfig.semiBold}
            className="pn-header__left__text comms-font-size-regular"
          >
            {title}
          </div>
          {isApp && (
            <div
              style={theme.fontConfig.regular}
              className="pn-header__left__about"
            >
              {typeof (namesString + namesString2) === 'string' && (
                <CustomEllipsis
                  content={namesString + namesString2}
                  maxLength={160}
                  disableHoverText={true}
                  customTextStyle={{
                    color: 'var(--chat--light__color--2)',
                    fontWeight: 400,
                    marginTop: 4,
                  }}
                  customClass={'comms-font-size-small'}
                />
              )}
            </div>
          )}
        </div>
      </div>
      {isApp && (
        <div className="pn-header__right">
          {isThread && uuid === ownerId && (
            <span className="pn-header__right__action" onClick={onPress}>
              {isActive ? 'End Thread' : 'Re-open Thread'}
            </span>
          )}
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.ABOUT);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Info">
              <COMMS_SVGS.InfoIcon style={{ transform: 'translateY(2px)' }} />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};
