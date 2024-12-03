import React from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import './styles.scss';
import {
  useAppSelector,
  ChannelTypeEnum,
  getThreadTabNavigationValue,
  getClosedIssueThreads,
} from '@zonofi/seller-rtk-store';

interface ThreadSideArchivedHeaderProps {
  onClickView: () => void;
}

export const ThreadSideArchivedHeader: React.FC<
  ThreadSideArchivedHeaderProps
> = ({ onClickView }) => {
  const { theme } = React.useContext(ThemeContext);
  const closedIssues = Object.values(useAppSelector(getClosedIssueThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  if (
    threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD &&
    closedIssues.length > 0
  )
    return (
      <div className="thread-archived-header">
        <span
          style={{ ...theme.fontConfig.semiBold }}
          className="comms-font-size-regular"
        >
          View Closed Issues
        </span>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: colors.vividSkyBlue.color,
          }}
          className="comms-font-size-regular"
          onClick={onClickView}
        >
          View
        </span>
      </div>
    );
  return null;
};
