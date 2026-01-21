import React from 'react';
import './message-bots-list.scss';
import { ListMessageBotsResponse } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { EmptyView } from '@zonofi/seller-design-system';
import { useMessageBotsList } from './use-message-bots-list';

interface MessageBotsListProps {
  isLoading: boolean;
  data: ListMessageBotsResponse;
  deleteMessageBot: (id: string) => void;
  selectedTab: number;
}

export const MessageBotsList: React.FC<MessageBotsListProps> = ({
  isLoading,
  data,
  deleteMessageBot,
  selectedTab,
}) => {
  const { columns, getData } = useMessageBotsList({
    deleteMessageBot,
    selectedTab,
  });
  return (
    <div className="message-bots-list">
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : data?.data?.length === 0 ? (
        <EmptyView
          header="No records found"
          image={SHARED_SVGS.InfoIcon}
          subHeader={<>No bots found</>}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getData(data) || []}
          wrapperClassName={'fixActionColumn botsList-data-table'}
        />
      )}
    </div>
  );
};
