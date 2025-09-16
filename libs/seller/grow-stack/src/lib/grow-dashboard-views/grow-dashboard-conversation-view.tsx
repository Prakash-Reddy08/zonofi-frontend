import React from 'react';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import {
  FunnelTypeEnum,
  useGrowDashboardView,
} from '../hooks/use-grow-dashboard-view';
import { LoadingSpinner } from '@zonofi/shared';
import { GrowDashboardCustomerCard } from '../grow-dashboard-customer-card/grow-dashboard-customer-card';
import { GrowFilters } from '../grow-filters/grow-filters';
import { useGrowDashboardDrawers } from '../hooks/use-grow-dashboard-drawers';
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

  const { setAddGroupDrawerData, setWorkFlowDrawerData } =
    useGrowDashboardDrawers({
      funnelId: id,
      funnelType: FunnelTypeEnum.MARKETING,
      setToastState,
    });
  if (!items.length) {
    return null;
  }

  return (
    <>
      <GrowFilters
        statuses={
          getGroupAPIResponse?.data?.data?.available_filters?.statuses || []
        }
        teamMembers={
          getGroupAPIResponse?.data?.data?.available_filters?.team_members || []
        }
        tags={getGroupAPIResponse?.data?.data?.available_filters?.tags || []}
        onAddGroup={() => {
          setAddGroupDrawerData({
            open: true,
            id: id,
          });
        }}
        onEditWorkflow={() => {
          setWorkFlowDrawerData({
            open: true,
            id,
          });
        }}
      />
      <div className="grow-dashboard-categories-container">
        {items.map((data, index) => (
          <GrowDashboardGroupContainer
            key={data.id}
            id={data.id}
            categoryName={data?.name}
            emoji={data?.icon}
            index={index}
            onLoadMore={loadMoreGroupMembers}
            isAutomatedGroup={data?.group_type === 'automatic'}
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
                {(groupMembersData[data.id] || []).length > 0 &&
                  groupMetadata[data.id]?.pageNo <
                    (groupMetadata[data.id]?.totalPages || 0) && (
                    <div
                      className="grow-dashboard-load-more-btn"
                      onClick={() => loadMoreGroupMembers(data.id)}
                    >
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
      </div>
    </>
  );
};
