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

  if (type === ChannelTypeEnum.CUSTOMERTHREAD) {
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
