import React from 'react';
import { useGroups } from './hooks/use-groups-screen';
import {
  GroupsHeader,
  GroupsCustomerList,
  GroupsSideBar,
  CreateGroupDrawer,
  SearchSelectCustomersDrawer,
} from '@zonofi/commerce-groups-stack';
import './groups-screen.scss';
import { SHARED_PNGS, WarningModal } from '@zonofi/shared';
import { ToastNew } from '@zonofi/shared';
import {
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';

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
  } = useGroups();

  return (
    <div className="groups-module-screen">
      <GroupsHeader
        setSelectedTab={setSelectedTab}
        selectedTab={selectedTab}
        tabs={tabs}
      />
      <div className="groups-module-content">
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
          onCreateGroup={onCreateGroup}
        />
        <GroupsCustomerList
          selectedGroupId={selectedGroupId}
          selectedMember={selectedMember}
          setCreateGroupDrawerState={setCreateGroupDrawerState}
          selectedCustomerGroupType={selectedCustomerGroupType}
          setSearchSelectCustomerDrawer={setSearchSelectCustomerDrawer}
          addGroupMemberResponse={addGroupMemberResponse}
          fetchAllGroups={fetchAllGroups}
        />
      </div>
      <CreateGroupDrawer
        selectedCustomerGroupType={selectedCustomerGroupType}
        createGroupDrawerState={createGroupDrawerState}
        setCreateGroupDrawerState={setCreateGroupDrawerState}
        onCreateGroup={onCreateGroup}
        selectedGroupId={selectedGroupId}
        setSelectedGroupId={setSelectedGroupId}
        folders={folders}
        onCreateFolder={onCreateFolder}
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
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={addGroupMemberResponse?.isLoading}
        onSearchSelectEnter={onSearchSelectEnter}
        handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
        isSearchAddCustomersLoading={
          customersListResponse?.isLoading || customersListResponse?.isFetching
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
  );
};
