import {
  IssueTransactionType,
  getCurrentChannel,
  useAppSelector,
  IssueStatus as IssueStatusEnum,
} from '@zonofi/seller-rtk-store';
import { IssueThreadInfo } from '../issue-thread-info';

export const IssueHeaderComponent: React.FC = () => {
  const channel = useAppSelector(getCurrentChannel);

  const { companyName, channelName, issueStatus, transactionType, profilePic } =
    channel || {};

  return (
    <IssueThreadInfo
      companyName={companyName || ''}
      channelName={channelName}
      issueStatus={(issueStatus as IssueStatusEnum) || IssueStatusEnum.OPEN}
      transactionType={transactionType as IssueTransactionType}
      profilePic={profilePic || ''}
    />
  );
};
