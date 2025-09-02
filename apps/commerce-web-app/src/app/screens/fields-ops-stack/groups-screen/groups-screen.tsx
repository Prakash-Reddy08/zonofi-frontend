import React from 'react';
import { useGroups } from './hooks/use-groups-screen';
import {
  GroupsHeader,
  GroupsCustomerList,
  GroupsSideBar,
  CreateGroupDrawer,
  GroupsWorkflowsDrawer,
  SearchSelectCustomersDrawer,
} from '@zonofi/commerce-groups-stack';
import './groups-screen.scss';
import { SHARED_PNGS, WarningModal, globalStyles } from '@zonofi/shared';
import { ToastNew } from '@zonofi/shared';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';

import {
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export const GroupsScreen: React.FC = () => {
  const {
    tabs,
    selectedTab,
    setSelectedTab,
    createGroupDrawerState,
    setCreateGroupDrawerState,
    selectedGroupId,
    setSelectedGroupId,
    selectedCustomerGroupType,
    setSelectedCustomerGroupType,
    onCreateGroup,
    onUpdateGroup,
    createGroupResponse,
    folders,
    onCreateFolder,
    selectedMember,
    setSelectedMember,
    searchSelectCustomerDrawer,
    setSearchSelectCustomerDrawer,
    customersListResponse,
    selectedIds,
    setSelectedIds,
    columns,
    setSearchAddPageSize,
    setSearchAddPageNo,
    searchAddPageNo,
    searchAddPageSize,
    searchAddCustomers,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
    onAddGroupMember,
    addGroupMemberResponse,
    warningModal,
    setWarningModal,
    actionToastData,
    fetchAllGroups,
    lastPath,
    openWorkflowDrawer,
    setOpenWorkflowDrawer,
    foldersData,
  } = useGroups();

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        overflow: 'hidden',
        flex: 1,
      }}
    >
      {lastPath === 'routes' && <FieldsOpsHeader />}

      <div className="groups-module-screen">
        {lastPath === 'segments' && (
          <GroupsHeader
            setSelectedTab={setSelectedTab}
            selectedTab={selectedTab}
            tabs={tabs}
          />
        )}

        <div
          className="groups-module-content"
          style={{
            ...(lastPath === 'segments' ? { borderRadius: 8 } : {}),
          }}
        >
          <GroupsSideBar
            createGroupDrawerState={createGroupDrawerState}
            setCreateGroupDrawerState={setCreateGroupDrawerState}
            selectedGroupId={selectedGroupId}
            setSelectedGroupId={setSelectedGroupId}
            setSelectedCustomerGroupType={setSelectedCustomerGroupType}
            selectedCustomerGroupType={selectedCustomerGroupType}
            createGroupResponse={createGroupResponse}
            setSelectedMember={setSelectedMember}
            setWarningModal={setWarningModal}
            selectedMember={selectedMember}
            lastPath={lastPath}
            setOpenWorkflowDrawer={setOpenWorkflowDrawer}
            foldersData={foldersData}
          />
          <GroupsCustomerList
            selectedGroupId={selectedGroupId}
            selectedMember={selectedMember}
            createGroupDrawerState={createGroupDrawerState}
            setCreateGroupDrawerState={setCreateGroupDrawerState}
            selectedCustomerGroupType={selectedCustomerGroupType}
            setSearchSelectCustomerDrawer={setSearchSelectCustomerDrawer}
            addGroupMemberResponse={addGroupMemberResponse}
            fetchAllGroups={fetchAllGroups}
            folders={folders}
            setOpenWorkflowDrawer={setOpenWorkflowDrawer}
          />
        </div>
        <CreateGroupDrawer
          selectedCustomerGroupType={selectedCustomerGroupType}
          createGroupDrawerState={createGroupDrawerState}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
          onCreateGroup={onCreateGroup}
          onUpdateGroup={onUpdateGroup}
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          folders={folders}
          onCreateFolder={onCreateFolder}
        />

        <GroupsWorkflowsDrawer
          onCloseDrawer={() => {
            setOpenWorkflowDrawer({
              open: false,
              id: '',
            });
          }}
          openWorkflowDrawer={openWorkflowDrawer?.open}
          folders={folders}
          customerGroupId={
            !_.isEmpty(openWorkflowDrawer?.id)
              ? openWorkflowDrawer?.id
              : undefined
          }
          setCreateGroupDrawerState={setCreateGroupDrawerState}
        />

        <SearchSelectCustomersDrawer
          drawerOpen={searchSelectCustomerDrawer}
          onClose={() => setSearchSelectCustomerDrawer(false)}
          columns={columns}
          customersListResponse={customersListResponse}
          setPageNo={setSearchAddPageNo}
          selectedMember={selectedMember}
          pageNo={searchAddPageNo}
          pageSize={searchAddPageSize}
          setPageSize={setSearchAddPageSize}
          setSelectedIds={setSelectedIds}
          onAddGroupMember={onAddGroupMember}
          customersIds={selectedIds}
          selectedCustomerGroupType={selectedCustomerGroupType}
          searchAddCustomers={searchAddCustomers}
          isMappingLoading={addGroupMemberResponse?.isLoading}
          onSearchSelectEnter={onSearchSelectEnter}
          handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
          isSearchAddCustomersLoading={
            customersListResponse?.isLoading ||
            customersListResponse?.isFetching
          }
        />

        {actionToastData.visibility && (
          <ToastNew
            open={actionToastData.visibility}
            type={actionToastData.type}
            onClose={() => dispatch(updateActionToastDataVisibility(false))}
            message={actionToastData.title}
          />
        )}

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
      </div>
    </div>
  );
};
