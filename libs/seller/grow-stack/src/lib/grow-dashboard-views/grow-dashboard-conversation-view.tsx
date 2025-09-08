import React from 'react';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import {
  FunnelTypeEnum,
  useGrowDashboardView,
} from '../hooks/use-grow-dashboard-view';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { LoadingSpinner } from '@zonofi/shared';
import { GrowDashboardCustomerCard } from '../grow-dashboard-customer-card/grow-dashboard-customer-card';
interface GrowDashboardConversationViewProps {
  id: string;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id }) => {
  const {
    getGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
  } = useGrowDashboardView({
    funnelId: id,
    funnelType: FunnelTypeEnum.CONVERSATION,
  });
  if (!items.length) {
    return null;
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="groups" type="GROUP" direction="horizontal">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="grow-dashboard-categories-container"
          >
            {items.map((data, index) => (
              <GrowDashboardGroupContainer
                key={data.groupId}
                id={data.groupId}
                categoryName={data?.name}
                index={index}
                onLoadMore={loadMoreGroupMembers}
              >
                {getGroupAPIResponse?.isFetching ||
                groupMetadata[data.groupId]?.isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  <>
                    {(groupMembersData[data.groupId] || [])?.map(
                      (data, index) => (
                        <GrowDashboardCustomerCard
                          key={data.id}
                          data={data}
                          index={index}
                        />
                      )
                    )}
                    {groupMetadata[data.groupId]?.isFetchingNew ? (
                      <LoadingSpinner size={'small'} />
                    ) : null}
                  </>
                )}
              </GrowDashboardGroupContainer>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};
