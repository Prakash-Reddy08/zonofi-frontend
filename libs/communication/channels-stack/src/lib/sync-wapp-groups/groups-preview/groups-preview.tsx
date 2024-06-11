import React, { useEffect, useMemo, useState } from 'react';
import { TableSkeleton } from '@zonofi/shared';
import {
  NotificationTypeEnum,
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  WhatsAppSyncCustomerStatus,
  WhatsAppSyncCustomerType,
  getWorkspaceId,
  useAppSelector,
  useCheckWhatsAppSyncStatusMutation,
  useLazyPreviewWhatsAppSyncQuery,
  useSyncWhatsAppGroupsMutation,
} from '@zonofi/seller-rtk-store';
import { PreviewHeader } from './preview-header';
import { PreviewList } from './preview-list';
import { PreviewTable } from './preview-table';
import { isUndefined } from 'lodash';
import { triggerToast } from '@zonofi/seller-design-system';

export const GroupsPreview: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedGroupCustomers, setSelectedGroupCustomers] =
    useState<PreviewWhatsAppSyncCustomer[]>();
  const [selectedGroupName, setSelectedGroupName] = useState<string>('');
  const [selectedUsers, setSelectedUsers] = useState<
    PreviewWhatsAppSyncCustomer[]
  >([]);

  const [fetchWhatsAppSyncPreview, fetchWhatsAppSyncPreviewResponse] =
    useLazyPreviewWhatsAppSyncQuery();
  const [checkSyncStatus, checkSyncStatusResponse] =
    useCheckWhatsAppSyncStatusMutation();
  const [syncGroups, syncGroupsResponse] = useSyncWhatsAppGroupsMutation();

  const checkSyncStatusAPICall = (group: PreviewWhatsAppSyncGroup) => {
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
    });
  };

  const onGroupSelected = (group: PreviewWhatsAppSyncGroup) => {
    setSelectedGroupName(group?.name);
    setSelectedUsers([]);
    setSelectedGroupCustomers(
      group?.customers?.map((item) => {
        return {
          title: item?.name,
          mobileNumber: item?.mobileNumber,
          status: '',
        };
      })
    );
    if (selectedGroupName) {
      checkSyncStatusAPICall(group);
    }
  };

  const onCheck = (item: PreviewWhatsAppSyncCustomer) => {
    if (selectedUsers?.find((i) => i?.mobileNumber === item?.mobileNumber)) {
      setSelectedUsers((prevState) => {
        return [
          ...(prevState?.filter(
            (i) => i?.mobileNumber !== item?.mobileNumber
          ) || []),
        ];
      });
    } else {
      setSelectedUsers((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const onSubmit = () => {
    syncGroups({
      sellerWorkspaceId: workspaceId,
      groupName: selectedGroupName,
      members: selectedUsers?.map((customer) => {
        return {
          mobile: customer?.mobileNumber,
          name: customer?.title,
        };
      }),
    });
  };

  const newCustomerCount = useMemo(() => {
    if (checkSyncStatusResponse?.isSuccess) {
      return checkSyncStatusResponse?.data?.members?.filter(
        (customer) =>
          customer?.status === WhatsAppSyncCustomerStatus.NEW_USER ||
          customer?.status === WhatsAppSyncCustomerStatus.NOT_IN_GROUP
      )?.length;
    }
    return 0;
  }, [checkSyncStatusResponse]);

  const existingCustomerCount = useMemo(() => {
    if (checkSyncStatusResponse?.isSuccess) {
      return checkSyncStatusResponse?.data?.members?.filter(
        (customer) =>
          customer?.status === WhatsAppSyncCustomerStatus.ALREADY_IN_GROUP
      )?.length;
    }
    return 0;
  }, [checkSyncStatusResponse]);

  const updateName = (name: string, rowIndex: number) => {
    setSelectedGroupCustomers((prevState) => {
      return prevState?.map((item, index) => {
        if (index === rowIndex) {
          return {
            ...item,
            title: name,
          };
        }
        return {
          ...item,
        };
      });
    });
  };

  useEffect(() => {
    fetchWhatsAppSyncPreview({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (
      fetchWhatsAppSyncPreviewResponse?.isSuccess &&
      fetchWhatsAppSyncPreviewResponse?.data?.groups?.length !== 0
    ) {
      setSelectedGroupName(
        fetchWhatsAppSyncPreviewResponse?.data?.groups?.[0]?.name
      );

      setSelectedGroupCustomers(
        fetchWhatsAppSyncPreviewResponse?.data?.groups
          ?.find((item, index) => index === 0)
          ?.customers?.map((item) => {
            return {
              title: item?.name,
              mobileNumber: item?.mobileNumber,
              status: '',
            };
          })
      );

      const temp = fetchWhatsAppSyncPreviewResponse?.data?.groups?.[0];
      if (temp) {
        checkSyncStatusAPICall(temp);
      }
    }
  }, [fetchWhatsAppSyncPreviewResponse]);

  useEffect(() => {
    if (checkSyncStatusResponse?.isSuccess) {
      let tempState: PreviewWhatsAppSyncCustomer[] = selectedGroupCustomers
        ? [...selectedGroupCustomers]
        : [];

      checkSyncStatusResponse?.data?.members?.forEach((customer) => {
        tempState = tempState?.map((x) => {
          if (`0${x?.mobileNumber}` === customer?.mobile) {
            return {
              ...x,
              status: customer?.status,
              type: customer?.type,
              subTitle:
                customer?.companyName ??
                customer?.employeeName ??
                customer?.name,
            };
          }
          return x;
        });
      });

      setSelectedGroupCustomers(tempState);

      setSelectedUsers(
        tempState?.filter((item) => {
          return (
            !isUndefined(item?.title) ||
            item?.type === WhatsAppSyncCustomerType.TEAM
          );
        })
      );
    }
  }, [checkSyncStatusResponse]);

  useEffect(() => {
    if (syncGroupsResponse?.isSuccess) {
      const selectedGroup =
        fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
          (group) => group?.name === selectedGroupName
        );

      const title = selectedGroup?.isNew
        ? 'Channel Created!'
        : 'Channel Synced!';

      const message = selectedGroup?.isNew
        ? 'A new channel has been created in the WhatsApp folder.'
        : 'Channel has been synced/updated';

      triggerToast({
        title: title,
        body: message,
        orderId: '',
        inviteId: '',
        notificationType: NotificationTypeEnum.WAPPGROUPSYNCED,
        channelId: '',
        poFileId: '',
        orderType: '',
      });

      if (selectedGroup) {
        checkSyncStatusAPICall(selectedGroup);
      }
    }
  }, [syncGroupsResponse]);

  return (
    <div className="sync-wapp-groups-main">
      <PreviewHeader
        groups={fetchWhatsAppSyncPreviewResponse?.data?.groups || []}
        selectedGroupName={selectedGroupName}
        newCustomerCount={newCustomerCount}
        existingCustomerCount={existingCustomerCount}
        isMapping={checkSyncStatusResponse?.isLoading}
        isLoading={
          fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading
        }
      />
      <div className="sync-wapp-groups-main-content">
        <PreviewList
          groups={fetchWhatsAppSyncPreviewResponse?.data?.groups || []}
          selectedGroupName={selectedGroupName}
          isLoading={
            fetchWhatsAppSyncPreviewResponse?.isFetching ||
            fetchWhatsAppSyncPreviewResponse?.isLoading
          }
          onGroupSelected={onGroupSelected}
        />
        <div className="sync-wapp-groups-details">
          {fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : (
            <PreviewTable
              isMapping={checkSyncStatusResponse?.isLoading}
              onCheck={onCheck}
              selectedGroupCustomers={selectedGroupCustomers || []}
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
              onSubmit={onSubmit}
              isSyncing={syncGroupsResponse?.isLoading}
              updateName={updateName}
            />
          )}
        </div>
      </div>
    </div>
  );
};
