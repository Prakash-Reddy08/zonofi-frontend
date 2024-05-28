import {
  AllInclusiveTable,
  ListSkeleton,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Avatar } from '../avatar/avatar';
import {
  ColumnConfig,
  PreviewWhatsAppSyncCustomer,
  getWorkspaceId,
  useAppSelector,
  useCheckWhatsAppSyncStatusMutation,
  useLazyPreviewWhatsAppSyncQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { Skeleton } from '@mui/material';

export const PreviewTable: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedGroupCustomers, setSelectedGroupCustomers] =
    useState<PreviewWhatsAppSyncCustomer[]>();
  const [selectedGroup, setSelectedGroup] = useState<string>();
  const [selectedUsers, setSelectedUsers] = useState<
    PreviewWhatsAppSyncCustomer[]
  >([]);

  const [fetchWhatsAppSyncPreview, fetchWhatsAppSyncPreviewResponse] =
    useLazyPreviewWhatsAppSyncQuery();
  const [checkSyncStatus, checkSyncStatusResponse] =
    useCheckWhatsAppSyncStatusMutation();

  useEffect(() => {}, []);

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S.No.',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    customerName: {
      name: 'Customer Name',
    },
    mobileNumber: {
      name: 'Mobile Number',
    },
    status: {
      name: 'Status',
    },
  };

  const checkboxData = {
    checkboxIcon:
      selectedUsers?.length === selectedGroupCustomers?.length
        ? COMMS_SVGS.CheckboxCheckedSVG
        : selectedUsers?.length > 0
        ? COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedUsers?.length > 0) {
        setSelectedUsers([]);
      } else {
        setSelectedUsers(selectedGroupCustomers ?? []);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onCheck = (item: any) => {
    if (selectedUsers?.find((i) => i?.name === item?.id)) {
      setSelectedUsers((prevState) => {
        return [...(prevState?.filter((i) => i?.name !== item?.id) || [])];
      });
    } else {
      setSelectedUsers((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const getRowCellDataMap = (data: PreviewWhatsAppSyncCustomer[]) => {
    return data?.map((item, index) => {
      const isSelected = selectedUsers?.find(
        (user) => user?.name === item?.name
      );
      const statusColor = () => {
        if (item?.status === 'To Be Added') {
          return '#2ABB7F';
        }
        if (item?.status === 'To Be Removed') {
          return '#DD360C';
        }
        return '#626F86';
      };

      return {
        sNo: {
          title: (index + 1)?.toString(),
          image: (
            <div
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
              onClick={() => onCheck(item)}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              )}
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: item?.name,
        mobileNumber: `+${item?.mobileNumber}`,
        status: <span style={{ color: statusColor() }}>{item?.status}</span>,
      };
    });
  };

  useEffect(() => {
    fetchWhatsAppSyncPreview({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    const group = fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
      (item) => item?.name === selectedGroup
    );
    if (selectedGroup && group) {
      checkSyncStatus({
        groupName: group?.name,
        sellerWorkspaceId: workspaceId,
        members:
          group?.customers?.map((customer) => {
            return {
              mobile: customer?.mobileNumber,
              name: customer?.name,
            };
          }) || [],
        // customers: group?.customers || [],
      });
    }
  }, [selectedGroup]);

  useEffect(() => {
    if (
      fetchWhatsAppSyncPreviewResponse?.isSuccess &&
      fetchWhatsAppSyncPreviewResponse?.data?.groups?.length !== 0
    ) {
      setSelectedGroup(
        fetchWhatsAppSyncPreviewResponse?.data?.groups?.[0]?.name
      );

      setSelectedGroupCustomers(
        fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
          (item, index) => index === 0
        )?.customers
      );
    }
  }, [fetchWhatsAppSyncPreviewResponse]);

  useEffect(() => {
    if (checkSyncStatusResponse?.isSuccess) {
      console.log('checkSyncStatusResponse: ', checkSyncStatusResponse);
    }
  }, [checkSyncStatusResponse]);

  return (
    <div className="sync-wapp-groups-main">
      <div className="sync-wapp-groups-main-header">
        <div className="sync-wapp-groups-list-header">
          <span
            className="sync-wapp-groups-list-header-text comms-font-size-medium"
            style={{ ...theme.fontConfig.semiBold }}
          >
            {fetchWhatsAppSyncPreviewResponse?.isFetching ||
            fetchWhatsAppSyncPreviewResponse?.isLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 14 }}
                width={60}
              />
            ) : (
              `${fetchWhatsAppSyncPreviewResponse?.data?.groups?.length} Groups`
            )}
          </span>
          <span
            className="sync-wapp-groups-list-header-text comms-font-size-small"
            style={{
              ...theme.fontConfig.regular,
              color: '#6e6e6e',
              fontSize: 12,
            }}
          >
            {fetchWhatsAppSyncPreviewResponse?.isFetching ||
            fetchWhatsAppSyncPreviewResponse?.isLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 14 }}
                width={100}
              />
            ) : (
              `extracted from your WhatsApp`
            )}
          </span>
        </div>
        <div className="sync-wapp-groups-details-header">
          {fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading ? (
            <div>
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 14 }}
                width={90}
              />
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 14 }}
                width={60}
              />
            </div>
          ) : (
            <>
              <div className="sync-wapp-groups-details-title">
                <Avatar
                  title={
                    fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
                      (group) => group?.name === selectedGroup
                    )?.name
                  }
                />
                <div className="sync-wapp-groups-details-title-name">
                  <span
                    className="comms-font-size-medium"
                    style={{
                      ...theme.fontConfig.regular,
                    }}
                  >
                    {
                      fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
                        (group) => group?.name === selectedGroup
                      )?.name
                    }
                  </span>
                  <div
                    className="sync-wapp-groups-details-title-status comms-font-size-small"
                    style={{
                      ...theme.fontConfig.regular,
                    }}
                  >
                    <span
                      style={{
                        color: '#2ABB7F',
                      }}
                    >
                      14 New Customers
                    </span>
                    <div className="dot" />
                    <span>220 Existing Customers</span>
                  </div>
                </div>
              </div>
              <div></div>
            </>
          )}
        </div>
      </div>
      <div className="sync-wapp-groups-main-content">
        <div className="sync-wapp-groups-list">
          <div className="sync-wapp-groups-section">
            <span
              className="sync-wapp-groups-heading comms-font-size-small"
              style={{ ...theme.fontConfig.regular }}
            >
              New Groups
            </span>
            {fetchWhatsAppSyncPreviewResponse?.isFetching ||
            fetchWhatsAppSyncPreviewResponse?.isLoading ? (
              <div
                style={{
                  padding: 15,
                }}
              >
                <ListSkeleton rows={3} />
              </div>
            ) : (
              fetchWhatsAppSyncPreviewResponse?.data?.groups?.map((group) => {
                return (
                  <div
                    className={`sync-wapp-groups-list-item ${
                      group?.name === selectedGroup ? 'selected-group' : ''
                    }`}
                    onClick={() => {
                      setSelectedGroup(group?.name);
                      setSelectedUsers([]);
                      setSelectedGroupCustomers(group?.customers);
                    }}
                  >
                    <Avatar title={group?.name} />
                    <span
                      className="sync-wapp-groups-list-item-name comms-font-size-medium"
                      style={{ ...theme.fontConfig.regular }}
                    >
                      {group?.name}
                    </span>
                  </div>
                );
              })
            )}
          </div>
          <div className="sync-wapp-groups-section">
            <span
              className="sync-wapp-groups-heading"
              style={{ ...theme.fontConfig.regular }}
            >
              Existing Groups
            </span>
            {fetchWhatsAppSyncPreviewResponse?.isFetching ||
            fetchWhatsAppSyncPreviewResponse?.isLoading ? (
              <div
                style={{
                  padding: 15,
                }}
              >
                <ListSkeleton rows={3} />
              </div>
            ) : (
              <div
                className="sync-wapp-groups-list-item"
                onClick={() => {
                  setSelectedGroup('');
                  setSelectedUsers([]);
                  setSelectedGroupCustomers([]);
                }}
              >
                <Avatar title="Telangana" />
                <span
                  className="sync-wapp-groups-list-item-name"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Tamil Nadu
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="sync-wapp-groups-details">
          {fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : (
            <>
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(selectedGroupCustomers ?? [])}
              />
              <div className="sync-wapp-action-footer">
                <div className="sync-wapp-action-bar">
                  <span
                    className="sync-wapp-selected-text comms-font-size-regular"
                    style={theme.fontConfig.semiBold}
                  >
                    Mapping
                  </span>
                  <button
                    className="comms-font-size-regular"
                    style={theme.fontConfig.semiBold}
                    onClick={() => {}}
                    disabled={selectedUsers?.length === 0}
                  >
                    Sync Contacts
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
