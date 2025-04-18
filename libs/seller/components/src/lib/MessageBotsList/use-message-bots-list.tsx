import {
  ColumnConfig,
  ListMessageBotsResponse,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ALL_ROUTES } from '@zonofi/shared';
import { KebabMenu } from '@zonofi/zo-components';
import moment from 'moment';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const useMessageBotsList = () => {
  const navigate = useNavigate();

  const columnConfig: Record<any, ColumnConfig> = {
    botName: {
      name: 'Bot Name & Trigger',
      isComponent: true,
    },
    trigger: {
      name: 'Triggers',
    },
    totalSessions: {
      name: 'Total Sessions',
    },
    completedSessions: {
      name: 'Completed Sessions',
    },
    status: {
      name: 'Status',
    },
    lastUpdated: {
      name: 'Last Updated On',
    },
    action: {
      name: 'Actions',
      field: 'component',
      alignment: 'center',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getStatusTag = (status: boolean) => {
    if (status) {
      return (
        <div>
          <span>Inactive</span>
        </div>
      );
    }
    return (
      <div>
        <span>Active</span>
      </div>
    );
  };

  const DefaultTag = () => {
    return (
      <div>
        <span className="message-bots-list-default-tag seller-font-size-mini">
          Default
        </span>
      </div>
    );
  };

  const onClickSettings = (id: string) => {
    navigate(`${ALL_ROUTES.MESSAGE_BOTS_SETTING.path}?id=${id}`);
  };

  const getData = (data: ListMessageBotsResponse) => {
    return data?.data?.map((item, index) => {
      return {
        botName: (
          <div className="message-bots-list-name">
            <span className="primary-font-regular">{item?.name}</span>{' '}
            {item?.isPlatForm && <DefaultTag />}
          </div>
        ),
        trigger:
          item?.additionalSettings?.[0]?.settings?.welcomeMessage?.en || '-',
        totalSessions: '-',
        completedSessions: '-',
        status: getStatusTag(item?.isArchived),
        lastUpdated: moment(item?.updatedAt).fromNow(),
        action: (
          <KebabMenu
            options={[
              {
                text: 'Settings',
                onClick: () => onClickSettings(item?.id),
              },
            ]}
          />
        ),
      };
    });
  };

  return {
    columns,
    getData,
  };
};
