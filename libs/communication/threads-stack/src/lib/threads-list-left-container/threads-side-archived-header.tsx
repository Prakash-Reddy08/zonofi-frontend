import React, { useMemo } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import './styles.scss';
import {
  getIssueThreads,
  IssueStatus,
  useAppSelector,
  ChannelTypeEnum,
  getThreadTabNavigationValue,
} from '@zonofi/seller-rtk-store';

interface ThreadSideArchivedHeaderProps {
  onClickView: () => void;
}

export const ThreadSideArchivedHeader: React.FC<
  ThreadSideArchivedHeaderProps
> = ({ onClickView }) => {
  const { theme } = React.useContext(ThemeContext);
  const issueThreads = Object.values(useAppSelector(getIssueThreads));
  const hasClosedIssues = useMemo(
    () => issueThreads?.some((x) => x?.issueStatus === IssueStatus.CLOSED),
    [issueThreads]
  );
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  if (
    threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD &&
    hasClosedIssues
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
