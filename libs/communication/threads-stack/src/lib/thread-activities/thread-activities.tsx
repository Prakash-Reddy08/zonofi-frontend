import React, { useMemo } from 'react';

import { ThemeContext, globalStyles } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  getAllThreads,
  updateThreadTabNavigationValue,
  useAppSelector,
  dispatch,
  updateChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { ThreadsTab } from '../threads-list-left-container/threads-tab';
import './styles.scss';
import { ChatActionType } from '@zonofi/common';
interface ThreadActivitiesProps {}

export const ThreadActivities: React.FC<ThreadActivitiesProps> = () => {
  const allThreads = Object.values(useAppSelector(getAllThreads));
  const { theme } = React.useContext(ThemeContext);
  const nonArchivedIssueThreads = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread?.type === ChannelTypeEnum.ISSUETHREAD)
        ?.filter((x) => x?.isActive),
    [allThreads]
  );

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
        <div className="thread-activities-items-ul">
          {nonArchivedIssueThreads.map((tab, index) => (
            <div
              onClick={() => {
                dispatch(
                  updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD)
                );
                dispatch(closeChatActionDrawer());
              }}
            >
              <ThreadsTab key={tab.id} tab={tab as any} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
