import React from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import { useGrowDashboardView } from '../hooks/use-grow-dashboard-view';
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
import './grow-dashboard-funnel-view.scss';
interface GrowDashboardFunnelViewProps {
  id: string;
  funnelsData: CustomerFunnelResponse['data']['funnels'];
  openFunnelSettings?: () => void;
}

export const GrowDashboardFunnelView: React.FC<
  GrowDashboardFunnelViewProps
> = ({ id, funnelsData, openFunnelSettings }) => {
  const {
    getGroupAPIResponse,
    funnelGroups,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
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
    searchText,
    setSearchText,
    areAllEmpty,
  } = useGrowDashboardView({
    funnelId: id,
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
    currentFunnelData,
    allGroupsResponse,
  } = useGrowDashboardDrawers({
    funnelId: id,
    fetchGroups,
    funnelsData,
    addNewGroupAPIResponse,
  });

  console.log('funnelId : ', id);

  if (getGroupAPIResponse?.isLoading) {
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
        searchKey={searchText}
        setSearchKey={setSearchText}
        openFunnelSettings={openFunnelSettings}
      />
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="groups" type="GROUP" direction="horizontal">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`grow-dashboard-categories-container ${
                areAllEmpty && (searchText?.length || 0) > 0 ? 'empty' : ''
              }`}
            >
              {funnelGroups?.map((data, index) => (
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
                  {getGroupAPIResponse?.isLoading ||
                  groupMetadata[data.id]?.isLoading ? (
                    <LoadingSpinner size={'small'} />
                  ) : groupMembersData[data.id]?.length === 0 &&
                    !(areAllEmpty && (searchText?.length || 0) > 0) ? (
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
                      {/* {groupMetadata[data.id]?.isUpdating && (
                        <div className="grow-dashboard-category-faded-overlay"></div>
                      )} */}
                      {(groupMembersData[data.id] || [])?.map(
                        (customerData, index) => (
                          <GrowDashboardCustomerCard
                            key={`${customerData.id}-card`}
                            data={customerData}
                            index={index}
                            groupId={data.id}
                            groupCustomerMetadata={groupCustomerMetadata}
                            isAutomatedGroup={data?.group_type === 'automatic'}
                            onMoveCustomerToDifferentGroup={
                              onMoveCustomerToDifferentGroup
                            }
                            fetchMoreConversations={fetchMoreConversations}
                            currentFunnelId={id}
                            funnelsData={funnelsData}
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
      {areAllEmpty && (searchText?.length || 0) > 0 && (
        <div className="grow-dashboard-empty-container primary-font-regular seller-font-size-medium">
          <img src={SHARED_SVGS.EmptySearchState} alt="" />
          No results found, Try a different keyword
        </div>
      )}
      {!allGroupsResponse?.isFetching &&
        allGroupsResponse?.isSuccess &&
        allGroupsResponse?.data &&
        createGroupDrawerState?.open && (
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
      {!allGroupsResponse?.isFetching &&
        allGroupsResponse?.isSuccess &&
        allGroupsResponse?.data &&
        workFlowDrawerData?.open && (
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
          funnelName={currentFunnelData?.name || ''}
          onCreateGroup={onCreateNewGroup}
          onAddGroup={onAddGroup}
          addNewGroupAPIResponse={addNewGroupAPIResponse}
        />
      )}
    </>
  );
};
