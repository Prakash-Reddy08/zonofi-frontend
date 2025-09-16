import { Drawer } from '@mui/material';
import { LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useMemo } from 'react';
import './add-group-drawer.scss';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAvailableGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
} from '@zonofi/seller-rtk-store';
interface AddGroupDrawerProps {
  onCloseDrawer: () => void;
  funnelId: string;
  onCreateGroup: () => void;
  onAddGroup: (groupIds: string[]) => void;
  addNewGroupAPIResponse: ReturnType<
    typeof useUpdateCustomerFunnelGroupMutation
  >[1];
}
export const AddGroupDrawer: React.FC<AddGroupDrawerProps> = ({
  onCloseDrawer,
  funnelId,
  onCreateGroup,
  onAddGroup,
  addNewGroupAPIResponse,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getGroupsAPI, getGroupsAPIResponse] = useLazyGetAvailableGroupsQuery();
  const [searchText, setSearchText] = React.useState('');
  const [selectedGroups, setSelectedGroups] = React.useState<string[]>([]);
  const filteredGroups = useMemo(() => {
    return (
      getGroupsAPIResponse.data?.data?.filter((group) => {
        return group.name.toLowerCase().includes(searchText.toLowerCase());
      }) || []
    );
  }, [getGroupsAPIResponse, searchText]);
  useEffect(() => {
    getGroupsAPI({
      funnelId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  useEffect(() => {
    if (addNewGroupAPIResponse.isSuccess) {
      onCloseDrawer();
    }
  }, [addNewGroupAPIResponse]);
  return (
    <Drawer
      open={true}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flex: '1',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
      onClose={onCloseDrawer}
      className="grow-dashboard-add-group"
    >
      <div className="grow-dashboard-add-group-header">
        <span className="grow-dashboard-add-group-header-title primary-font-semibold">
          Add Group to Marketing
        </span>
        <img
          src={SHARED_SVGS.CloseIconNew}
          className={`grow-dashboard-add-group-header-close-button`}
          onClick={() => {
            onCloseDrawer();
          }}
          alt=""
        />
      </div>
      <div className="grow-dashboard-add-group-body">
        {getGroupsAPIResponse.isFetching ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <ZoInputText
              inputFieldProps={{
                onChange: (e) => {
                  setSearchText(e.target.value);
                },
                value: searchText,
                placeholder: 'Search',
              }}
              name="search"
              onBlur={() => {}}
              startAdornment={<img src={SHARED_SVGS.SearchIcon} alt="" />}
            />
            <div className="grow-dashboard-add-group-body-list">
              {filteredGroups.map((group) => (
                <div
                  className="grow-dashboard-add-group-body-list-item"
                  onClick={() => {
                    if (selectedGroups.includes(group.id)) {
                      setSelectedGroups(
                        selectedGroups.filter((groupId) => groupId !== group.id)
                      );
                    } else {
                      setSelectedGroups([...selectedGroups, group.id]);
                    }
                  }}
                >
                  <div className="grow-dashboard-add-group-body-list-item-left primary-font-regular">
                    <img
                      src={
                        selectedGroups.includes(group.id)
                          ? SHARED_SVGS.CheckBoxZonoBlue
                          : SHARED_SVGS.CheckBoxDefault
                      }
                      alt=""
                    />
                    <div className="grow-dashboard-add-group-body-list-item-right-icon">
                      {group?.emojiId}
                    </div>
                    {group?.name}
                  </div>
                  <div className="grow-dashboard-add-group-body-list-item-right primary-font-regular">
                    <img src={SHARED_SVGS.CustomersIconNew} alt="" />
                    {group?.customerCount}
                    {'  '}
                    customers
                  </div>
                </div>
              ))}
            </div>
            <div
              className="grow-dashboard-add-group-body-footer primary-font-regular"
              onClick={onCreateGroup}
            >
              <img src={SHARED_SVGS.AddCircleBlueOutlined} alt="" width={20} />
              Create New Group
            </div>
          </>
        )}
      </div>
      <div className="grow-dashboard-add-group-footer">
        <ZoButton
          label={'Cancel'}
          variant="secondary"
          onClick={() => {
            onCloseDrawer();
          }}
        />
        <ZoButton
          label={'Add Group'}
          isLoading={addNewGroupAPIResponse?.isLoading}
          onClick={() => {
            onAddGroup(selectedGroups);
          }}
        />
      </div>
    </Drawer>
  );
};
