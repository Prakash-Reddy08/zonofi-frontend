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
  setToastState: React.Dispatch<
    React.SetStateAction<{
      isOpen: boolean;
      message: string;
      type: 'success' | 'failure';
    }>
  >;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id, setToastState }) => {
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
    setToastState,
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
                key={data.id}
                id={data.id}
                categoryName={data?.name}
                index={index}
                onLoadMore={loadMoreGroupMembers}
              >
                {getGroupAPIResponse?.isFetching ||
                groupMetadata[data.id]?.isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  <>
                    {(groupMembersData[data.id] || [])?.map((data, index) => (
                      <GrowDashboardCustomerCard
                        key={data.id}
                        data={data}
                        index={index}
                      />
                    ))}
                    {(groupMembersData[data.id] || []).length > 0 && (
                      <div className="grow-dashboard-load-more-btn">
                        {groupMetadata[data.id]?.isFetchingNew ? (
                          <LoadingSpinner size={'small'} />
                        ) : (
                          'Load more... (20 remaining)'
                        )}
                      </div>
                    )}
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
