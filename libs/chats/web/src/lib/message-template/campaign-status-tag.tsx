import React from 'react';
import { displayDateTime } from '@zonofi/common';
import { chatStyles } from '@zonofi/chats-common';
import styles from './campaign-status-tag.module.scss';

export interface CampaignStatusTagProps {
  status: 'impression' | 'engaged';
  statusText: string;
  timetoken: string | number;
  color: string;
}

export const CampaignStatusTag: React.FC<CampaignStatusTagProps> = ({
  statusText,
  timetoken,
}) => {
  return (
    <div className={`${styles.campaignStatusTag} comms-font-regular`}>
      <div>{'icon'}</div>
      <div className={`${styles.statusText}`}>
        {statusText}
      </div>
      <div className={`${styles.timeText}`}>
        {displayDateTime(timetoken?.toString() || '', 'time')}
      </div>
    </div>
  );
}; 