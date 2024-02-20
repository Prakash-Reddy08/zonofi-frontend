import React, { useMemo } from 'react';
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

  const subText = useMemo(
    () =>
      loggedInUserType === 'distributor'
        ? `Company Users - ${teamMembers?.length || 0}`
        : `Customers - ${customers?.length || 0}, Company Users - ${
            teamMembers?.length || 0
          }`,
    [customers?.length, loggedInUserType, teamMembers?.length]
  );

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

  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar size="small" title={title} id={id} emoji={emojiId} />
        <div>
          <div className="pn-header__left__text">{title}</div>
          {/* {isApp && <div className="pn-header__left__about">{subText}</div>} */}
          {isApp && (
            <div
              style={
                {
                  // textOverflow: 'ellipsis',
                }
              }
              className="pn-header__left__about__2"
            >
              {typeof (namesString + namesString2) === 'string' && (
                <CustomEllipsis
                  content={namesString + namesString2}
                  maxLength={160}
                  disableHoverText={true}
                  customTextStyle={{
                    fontSize: 12,
                    color: 'var(--chat--light__color--2)',
                    fontWeight: 400,
                    marginTop: 4,
                  }}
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
          {/* <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.MEMBERS);
            }}
            className="pn-header__right__button"
          > */}
          {/* <Tooltip title="Members"> */}
          {/* <Icon
              name="options-vertical"
              type="simple-line-icon"
              color="#676769"
              size={16}
            /> */}
          {/* <COMMS_SVGS.MemberIcon /> */}
          {/* </Tooltip> */}
          {/* </span> */}
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.ABOUT);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Info">
              <COMMS_SVGS.InfoIcon />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};
