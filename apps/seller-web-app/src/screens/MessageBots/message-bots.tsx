import React from 'react';
import './message-bots.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { MessageBotsList } from '@zonofi/seller-components';
import { useMessageBots } from './use-message-bots';

export const MessageBots: React.FC = () => {
  const {
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
  } = useMessageBots();

  return (
    <div className="message-bots">
      <div className="message-bots-header">
        <CustomHeader
          left={['heading']}
          right={['other', 'break', 'pagination']}
          heading={{
            text: 'Message Bots',
          }}
          pagination={{
            startRecord: listBotsAPIResponse?.data?.meta?.skip + 1 ?? 0,
            endRecord: endRecord ?? 0,
            totalRecords: listBotsAPIResponse?.data?.meta?.total ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              listBotsAPIResponse?.data?.meta?.total / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
        />
      </div>
      <MessageBotsList
        isLoading={
          listBotsAPIResponse?.isLoading || listBotsAPIResponse?.isFetching
        }
        data={listBotsAPIResponse?.data}
      />
    </div>
  );
};
