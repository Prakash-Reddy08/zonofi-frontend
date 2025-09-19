import React from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import {
  FunnelTypeEnum,
  useGrowDashboardView,
} from '../hooks/use-grow-dashboard-view';
import {
  LoadingSpinner,
  SHARED_PNGS,
  SHARED_SVGS,
  WarningModal,
} from '@zonofi/shared';
import { GrowDashboardCustomerCard } from '../grow-dashboard-customer-card/grow-dashboard-customer-card';
import {
  CreateGroupDrawer,
  GroupsWorkflowsDrawer,
} from '@zonofi/commerce-groups-stack';
import { useGrowDashboardDrawers } from '../hooks/use-grow-dashboard-drawers';
import { AddGroupDrawer } from '../grow-drawers/add-group-drawer';
import { GrowFilters } from '../grow-filters/grow-filters';
import { CustomerFunnelResponse } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import _ from 'lodash';
interface GrowDashboardMarketingViewProps {
  id: string;
  currentTab: string;
  funnelsData: CustomerFunnelResponse['data']['funnels'];
}

export const GrowDashboardMarketingView: React.FC<
  GrowDashboardMarketingViewProps
> = ({ id, currentTab, funnelsData }) => {
  const {
    getGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
    remainingFunnelGroups,
    fetchMoreConversations,
    groupCustomerMetadata,
    onAddGroup,
    addNewGroupAPIResponse,
    fetchGroups,
    onMoveCustomerToDifferentGroup,
    metricOptions,
    getMetricOperator,
    appliedFilters,
    setAppliedFilters,
  } = useGrowDashboardView({
    funnelId: id,
    funnelType: FunnelTypeEnum.MARKETING,
    funnelsData,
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
    setAddGroupDrawerData,
    onCreateNewGroup,
  } = useGrowDashboardDrawers({
    funnelId: id,
    funnelType: FunnelTypeEnum.MARKETING,
    fetchGroups,
    funnelsData,
    addNewGroupAPIResponse,
  });

  console.log('funnelId : ', id);

  if (getGroupAPIResponse?.isFetching) {
    return (
      <div
        style={{
          alignSelf: 'center',
          justifySelf: 'center',
        }}
      >
        <LoadingSpinner size={'large'} />
      </div>
    );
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
            id: '',
          });
        }}
        appliedFilters={appliedFilters}
        setAppliedFilters={setAppliedFilters}
      />
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="groups" type="GROUP" direction="horizontal">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="grow-dashboard-categories-container"
            >
              {items?.map((data, index) => (
                <GrowDashboardGroupContainer
                  key={`${data.id}-container`}
                  id={data.id}
                  categoryName={data?.name}
                  index={index}
                  emoji={data?.icon}
                  onLoadMore={loadMoreGroupMembers}
                  getKebabMenuOptions={getKebabMenuOptions}
                  isAutomatedGroup={data?.group_type === 'automatic'}
                >
                  {getGroupAPIResponse?.isFetching ||
                  groupMetadata[data.id]?.isLoading ? (
                    <LoadingSpinner size={'small'} />
                  ) : groupMembersData[data.id]?.length === 0 ? (
                    <div className="grow-dashboard-category-empty-state primary-font-regular seller-font-size-medium">
                      <img src={SHARED_SVGS.InfoIcon} alt="" />
                      {data.group_type === 'automatic' &&
                      data?.customer_group_rules?.length > 0
                        ? data?.customer_group_rules?.map((rules, index) => (
                            <>
                              <GetString
                                key={`${rules?.id}-info`}
                                text={`Customers with ${
                                  metricOptions?.metricNames?.find(
                                    (x) => x?.value === rules?.metricId
                                  )?.label
                                } ${getMetricOperator(rules.operator)} ${
                                  rules.metricValue
                                }${
                                  rules?.metricName ===
                                  'Number of days since last order'
                                    ? ''
                                    : rules.metricPeriod &&
                                        !_.isNull(rules.metricPeriod)
                                      ? ` in last ${rules.metricPeriod} days`
                                      : ''
                                }`}
                                style={{ color: 'inherit' }}
                                className="seller-font-size-medium"
                                fontSize="unset"
                              />
                              {data?.customer_group_rules?.length !==
                                index + 1 && (
                                <GetString
                                  key={`${rules?.id}-groupOperator`}
                                  text={rules.groupOperator}
                                  style={{ color: 'inherit' }}
                                  className="seller-font-size-medium"
                                />
                              )}
                            </>
                          ))
                        : data?.description ||
                          'No customers in this group yet. Move relevant customers to this group.'}
                    </div>
                  ) : (
                    <>
                      {(groupMembersData[data.id] || [])?.map(
                        (customerData, index) => (
                          <GrowDashboardCustomerCard
                            key={`${customerData.id}-card`}
                            data={customerData}
                            index={index}
                            groupsData={
                              getGroupAPIResponse?.data?.data?.groups || []
                            }
                            remainingFunnelGroups={remainingFunnelGroups}
                            groupId={data.id}
                            groupCustomerMetadata={groupCustomerMetadata}
                            isAutomatedGroup={data?.group_type === 'automatic'}
                            onMoveCustomerToDifferentGroup={
                              onMoveCustomerToDifferentGroup
                            }
                            fetchMoreConversations={fetchMoreConversations}
                          />
                        )
                      )}
                      {(groupMembersData[data.id] || []).length > 0 &&
                        groupMetadata[data.id]?.pageNo <
                          (groupMetadata[data.id]?.totalPages || 0) && (
                          <div
                            className="grow-dashboard-load-more-btn seller-font-size-semibold primary-font-semibold"
                            onClick={() => loadMoreGroupMembers(data.id)}
                            key={`${data?.id}-pagination`}
                          >
                            {groupMetadata[data.id]?.isFetchingNew ? (
                              <LoadingSpinner size={'small'} />
                            ) : (
                              `Load ${
                                (groupMetadata[data.id]?.totalCount || 0) -
                                (groupMetadata[data.id]?.endRecord || 0)
                              } more`
                            )}
                          </div>
                        )}
                    </>
                  )}
                </GrowDashboardGroupContainer>
              ))}
              {provided.placeholder}
              <div
                className="grow-dashboard-categories-container-add-group primary-font-semibold seller-font-size-medium"
                onClick={() => {
                  setAddGroupDrawerData({
                    open: true,
                    id: id,
                  });
                }}
              >
                <img src={SHARED_SVGS.AddCircleIcon} alt="" /> Add New Group
              </div>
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
            text: 'Remove',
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
      {addGroupDrawerData?.open && (
        <AddGroupDrawer
          onCloseDrawer={() => {
            setAddGroupDrawerData({ open: false, id: '' });
          }}
          funnelId={id}
          funnelName={currentTab}
          onCreateGroup={onCreateNewGroup}
          onAddGroup={onAddGroup}
          addNewGroupAPIResponse={addNewGroupAPIResponse}
        />
      )}
    </>
  );
};
