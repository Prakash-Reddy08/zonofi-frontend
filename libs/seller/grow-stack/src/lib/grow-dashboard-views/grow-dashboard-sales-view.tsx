import React from 'react';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import {
  FunnelTypeEnum,
  useGrowDashboardView,
} from '../hooks/use-grow-dashboard-view';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { LoadingSpinner, SHARED_PNGS, WarningModal } from '@zonofi/shared';
import { GrowDashboardCustomerCard } from '../grow-dashboard-customer-card/grow-dashboard-customer-card';
import { useGrowDashboardDrawers } from '../hooks/use-grow-dashboard-drawers';
import {
  CreateGroupDrawer,
  GroupsWorkflowsDrawer,
} from '@zonofi/commerce-groups-stack';
import { AddGroupDrawer } from '../grow-drawers/add-group-drawer';
import './grow-dashboard-views.scss';
interface GrowDashboardSalesViewProps {
  id: string;
}
export const GrowDashboardSalesView: React.FC<GrowDashboardSalesViewProps> = ({
  id,
}) => {
  const {
    getGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
  } = useGrowDashboardView({
    funnelId: id,
    funnelType: FunnelTypeEnum.MARKETING,
  });
  const {
    createGroupDrawerState,
    setCreateGroupDrawerState,
    folders,
    selectedParentFolderId,
    setSelectedParentFolderId,
    onCreateFolder,
    onCreateGroup,
    onUpdateGroup,
    workFlowDrawerData,
    setWorkFlowDrawerData,
    getKebabMenuOptions,
    setWarningModal,
    warningModal,
    addGroupDrawerData,
  } = useGrowDashboardDrawers({
    funnelId: id,
    funnelType: FunnelTypeEnum.MARKETING,
  });
  if (!items.length) {
    return null;
  }

  return (
    <>
      <div className="grow-dashboard-filters">
        <div className="grow-dashboard-filters-left">
          <div className="grow-dashboard-tag-filters">
            <div className="grow-dashboard-tag-filters-item selected">All</div>
            {getGroupAPIResponse?.data?.data?.available_filters?.statuses?.map(
              (tag) => (
                <div className="grow-dashboard-tag-filters-item">
                  {tag?.value}
                </div>
              )
            )}
          </div>
        </div>
      </div>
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
                  getKebabMenuOptions={getKebabMenuOptions}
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
                      <div className="grow-dashboard-load-more-btn">
                        {groupMetadata[data.id]?.isFetchingNew ? (
                          <LoadingSpinner size={'small'} />
                        ) : (
                          'Load more... (20 remaining)'
                        )}
                      </div>
                    </>
                  )}
                </GrowDashboardGroupContainer>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      {createGroupDrawerState?.open && (
        <CreateGroupDrawer
          createGroupDrawerState={createGroupDrawerState}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
          selectedCustomerGroupType={'CUSTOMER_LIFE_CYCLE'}
          folders={folders}
          onCreateFolder={onCreateFolder}
          onCreateGroup={onCreateGroup}
          onUpdateGroup={onUpdateGroup}
          selectedGroupId={selectedParentFolderId}
          setSelectedGroupId={setSelectedParentFolderId}
        />
      )}
      {workFlowDrawerData?.open && (
        <GroupsWorkflowsDrawer
          onCloseDrawer={() => {
            setWorkFlowDrawerData({
              open: false,
              id: '',
            });
          }}
          openWorkflowDrawer={workFlowDrawerData?.open}
          folders={folders}
          customerGroupId={workFlowDrawerData?.id}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
        />
      )}
      {warningModal?.open && (
        <WarningModal
          open={warningModal?.open}
          onClose={() => setWarningModal({ ...warningModal, open: false })}
          heading={warningModal?.heading}
          content={warningModal?.description}
          primaryButton={{
            text: 'Delete',
            onPress: () => {
              warningModal?.onClick && warningModal?.onClick();
              setWarningModal({ ...warningModal, open: false });
            },
          }}
          cancelButton={{
            text: 'Cancel',
            onPress: () => setWarningModal({ ...warningModal, open: false }),
          }}
          warningIcon={SHARED_PNGS.DeleteFolder}
        />
      )}
      {addGroupDrawerData?.open && <AddGroupDrawer onCloseDrawer={() => {}} />}
    </>
  );
};
