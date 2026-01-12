import React, { useContext, useEffect, useState } from 'react';
import HeaderAssignTeamMember from './header-team-member';
import { AssignTeamMemberDropDown } from '@zonofi/communication-chats-stack';
import {
  CustomSvg,
  SHARED_SVGS,
  globalStyles,
  colors,
  Tooltip,
  ThemeContext,
  SelectedTabEnum,
} from '@zonofi/shared';
import {
  ChannelTypeEnum,
  dispatch,
  GroupSubTypeEnum,
  IssueStatus,
  updateChatActionDrawer,
  updateSelectedCustomerDetails,
  useCartSummaryMutation,
  useGetLoggedInUserType,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatSVGS,
  useGetCurrentChannelData,
  useGetIssueThreadsByCustomer,
} from '@zonofi/chats-common';
import { ChatActionType } from '@zonofi/common';

interface ConversationHeaderRightSectionProps {
  onCustomerLocked: () => void;
  isActiveActivities: boolean;
  setShowOptInModal: (val: boolean) => void;
}

export const ConversationHeaderRightSection: React.FC<
  ConversationHeaderRightSectionProps
> = ({ onCustomerLocked, isActiveActivities, setShowOptInModal }) => {
  const { theme } = useContext(ThemeContext);
  const {
    channelId,
    sellerWorkspaceId,
    type,
    customerId,
    customerName,
    issueStatus,
    optedOut,
    locked,
    channelSubType,
  } = useGetCurrentChannelData();
  const [assignTeamPop, setAssignTeamPop] = useState(false);
  const loggedInUser = useGetLoggedInUserType();
  const [updateThread, updateThreadResponse] = useUpdateThreadStateMutation();
  const [fetchCartSummary, cartSummaryResponse] = useCartSummaryMutation();
  const cartButtonStyle = theme.headerCartButton;
  const cartCount = cartSummaryResponse?.data?.totalSKUCount ?? 0;
  const { unreadCount: unreadIssuesCount } = useGetIssueThreadsByCustomer({
    customerId: customerId ?? '',
  });

  const [isCartIconHover, setIsCartIconHover] = React.useState(false);
  const [isNotifyIconHover, setIsNotifyIconHover] = React.useState(false);

  const onUpdateThread = () => {
    updateThread({
      sellerWorkspaceId,
      channelId,
      issueStatus:
        issueStatus === IssueStatus.CLOSED
          ? IssueStatus.OPEN
          : IssueStatus.CLOSED,
      isActive: issueStatus !== IssueStatus.CLOSED,
    });
  };

  const onCartOpen = () => {
    if (locked) {
      onCustomerLocked();
      return;
    }
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: ChatActionType.CREATE_ORDER,
        customerId,
      })
    );
    dispatch(
      updateSelectedCustomerDetails({
        id: customerId || '',
        name: customerName || '',
      })
    );
  };

  const getCartSummary = React.useCallback(() => {
    fetchCartSummary({
      sellerWorkspaceId: sellerWorkspaceId,
      customerId,
    });
  }, [fetchCartSummary, sellerWorkspaceId, customerId]);

  useEffect(() => {
    if (customerId) {
      getCartSummary();
    }
  }, [channelId]);

  if (type === ChannelTypeEnum.ISSUETHREAD) {
    return (
      <div style={{ display: 'flex' }}>
        {issueStatus !== IssueStatus.CLOSED ? (
          <div className="conversation-pn-header-right-action-button">
            <span
              className="button-text"
              onClick={onUpdateThread}
              style={theme.fontConfig.regular}
            >
              {updateThreadResponse?.isLoading
                ? 'Please wait...'
                : 'Mark as Resolved'}
            </span>
          </div>
        ) : (
          <div className="conversation-pn-header-right-action-button2">
            <span
              className="button-text"
              onClick={onUpdateThread}
              style={theme.fontConfig.regular}
            >
              {updateThreadResponse?.isLoading
                ? 'Please wait...'
                : 'Reopen Issue'}
            </span>
          </div>
        )}
        <button
          type="button"
          style={{
            width: '189px',
            height: '32px',
            padding: '6px 12px',
            color: '#EBF6FD',
            borderRadius: 4,
            marginLeft: 8,
            background: assignTeamPop ? '#EBF6FD' : 'none',
            border: '1px solid #32A7E8',
            display: 'flex',
            justifyContent: 'center',
            alignContent: 'center',
            gap: 4,
          }}
          onClick={() => {
            setAssignTeamPop(!assignTeamPop);
          }}
        >
          <span style={{ color: '#32A7E8', fontSize: 14 }}>
            Assign Team Member
          </span>
          <img
            src={SHARED_SVGS?.BlueArrowDown}
            alt=""
            width={20}
            height={20}
            style={{ paddingLeft: '2.5px' }}
          />
        </button>
        {assignTeamPop && (
          <div
            style={{
              width: '361px',
              height: '483px',
              padding: 16,
              gap: 12,
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
              background: '#FFFFFF',
              position: 'fixed',
              top: '70px',
              right: '20px',
              borderRadius: '8px',
              zIndex: 1000,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'Segoe-UI-VF',
                  fontWeight: 600,
                  fontSize: '12px',
                  lineHeight: '12px',
                  color: '#000000',
                }}
              >
                Assign team member to issue
              </div>
              <p
                style={{
                  fontFamily: 'Segoe-UI-VF',
                  fontWeight: 400,
                  fontSize: 12,
                  marginTop: 10,
                }}
              >
                Assigned team member will have access to respond and solve the
                issue
              </p>
              <HeaderAssignTeamMember />
            </div>
          </div>
        )}
      </div>
    );
  } else if (type === ChannelTypeEnum.CUSTOMERTHREAD) {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          gap: '2px',
        }}
      >
        {loggedInUser !== 'distributor' && (
          <Tooltip title="Cart (Ctrl + l)" arrow>
            <div
              className="conversation-view-cart-container"
              onMouseEnter={() => setIsCartIconHover(true)}
              onMouseLeave={() => setIsCartIconHover(false)}
              onClick={onCartOpen}
            >
              <CustomSvg
                svg={SHARED_SVGS.CartNewIcon}
                colors={{
                  fill: isCartIconHover ? '#33A7E8' : '#454545',
                }}
                width={28}
                height={28}
              />
              <div
                className="conversation-view-cart-bubble"
                style={{ backgroundColor: '#DD360C' }}
              >
                <span
                  className="conversation-view-cart-count"
                  style={{
                    color: cartButtonStyle.textColor,
                  }}
                >
                  {cartSummaryResponse?.isLoading
                    ? '...'
                    : cartCount > 999
                      ? '999+'
                      : cartCount}
                </span>
              </div>
            </div>
          </Tooltip>
        )}
        <AssignTeamMemberDropDown />
        <Tooltip title="Activities" arrow>
          <div
            // style={{
            //   backgroundColor: isActiveActivities ? '#E8F4FA' : 'transparent',
            //   borderColor: isActiveActivities ? '#32A7E8' : 'transparent',
            // }}
            className="conversation-icon-hover-view"
            onMouseEnter={() => setIsNotifyIconHover(true)}
            onMouseLeave={() => setIsNotifyIconHover(false)}
            onClick={() => {
              if (isActiveActivities) {
                dispatch(
                  updateChatActionDrawer({
                    open: false,
                    type: ChatActionType.NONE,
                    suggestions: [],
                    entityId: null,
                    tab: 0,
                    customerId: '',
                    timetoken: '',
                  })
                );
              } else {
                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: ChatActionType.DETAILS,
                    subType: SelectedTabEnum.ACTIVITIES,
                    entityId: null,
                    tab: 1,
                  })
                );
              }
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.NotificationNewIcon}
              colors={{
                fill:
                  isActiveActivities || isNotifyIconHover
                    ? '#33A7E8'
                    : '#454545',
              }}
              width={24}
              height={24}
            />
            {unreadIssuesCount > 0 && (
              <div
                className="conversation-view-unread-dot comms-font-size-mini"
                style={theme.fontConfig.regular}
              >
                {unreadIssuesCount}
              </div>
            )}
          </div>
        </Tooltip>
        {loggedInUser === 'principal' && optedOut && (
          <Tooltip title="Share">
            <div
              className="conversation-icon-hover-view"
              onClick={() => {
                setShowOptInModal(true);
              }}
            >
              <img
                src={ChatSVGS.Share}
                className="conversation-header-share-icon"
                alt=""
              />
            </div>
          </Tooltip>
        )}
      </div>
    );
  } else if (
    type === ChannelTypeEnum.GROUPTHREAD &&
    channelSubType === GroupSubTypeEnum.CUST &&
    customerId
  ) {
    return (
      <Tooltip title="Cart (Ctrl + l)">
        <div className="conversation-view-cart-container" onClick={onCartOpen}>
          <CustomSvg
            svg={ChatSVGS.CartIcon}
            colors={{
              fill: '#3E3C3C',
            }}
          />
          <div
            className="conversation-view-cart-bubble"
            style={{ backgroundColor: colors.vividSkyBlue.color }}
          >
            <span
              className="conversation-view-cart-count"
              style={{
                color: cartButtonStyle.textColor,
              }}
            >
              {cartSummaryResponse?.isLoading
                ? '...'
                : cartCount > 999
                  ? '999+'
                  : cartCount}
            </span>
          </div>
        </div>
      </Tooltip>
    );
  }
  return null;
};
