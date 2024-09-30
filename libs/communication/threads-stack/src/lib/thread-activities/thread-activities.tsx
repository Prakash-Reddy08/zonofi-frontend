import React from 'react';

import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  updateThreadTabNavigationValue,
  useAppSelector,
  dispatch,
  updateChatActionDrawer,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import { ThreadsTab } from '../threads-list-left-container/threads-tab';
import './styles.scss';
import { ChatActionType } from '@zonofi/common';
import { useGetIssueThreadsByCustomer } from '@zonofi/chats-common';
interface ThreadActivitiesProps {}

export const ThreadActivities: React.FC<ThreadActivitiesProps> = () => {
  const channel = useAppSelector(getCurrentChannel);
  const { theme } = React.useContext(ThemeContext);

  const selectedCustomerIssueThread = useGetIssueThreadsByCustomer({
    customerId: channel?.customerId ?? '',
  })?.issueThreads;

  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header">
        <div className="pn-header__left">
          <div
            className="pn-header__left__text comms-font-size-regular"
            style={{ ...globalStyles.mL8 }}
          >
            Activities
          </div>
        </div>
        <div className="pn-header__right">
          <div
            onClick={() => {
              dispatch(
                updateChatActionDrawer({
                  open: false,
                  type: ChatActionType.NONE,
                  suggestions: [],
                  entityId: '',
                  tab: 0,
                  customerId: '',
                  timetoken: '',
                })
              );
            }}
            style={{ cursor: 'pointer' }}
          >
            <Icon
              type={'antdesign'}
              name={'close'}
              size={24}
              style={{ marginHorizontal: 16 }}
            />
          </div>
        </div>
      </div>

      <div className="thread-activities-items-list-container">
        {selectedCustomerIssueThread?.length > 0 ? (
          selectedCustomerIssueThread.map((tab, index) => (
            <div className="thread-activities-items-ul">
              <div
                onClick={() => {
                  dispatch(closeChatActionDrawer());
                  setTimeout(() => {
                    dispatch(
                      updateThreadTabNavigationValue(
                        ChannelTypeEnum.ISSUETHREAD
                      )
                    );
                  }, 500);
                }}
              >
                <ThreadsTab
                  key={tab.id}
                  tab={tab as any}
                  index={index}
                  fromActivites={true}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="thread-activities-items-ul">
            <div className="no-thread-activities-view">
              <img
                src={SHARED_SVGS.NoProducts}
                alt=""
                style={{ width: 40, height: 40 }}
              />
              <h1
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                No Issue Thread Found.
              </h1>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
