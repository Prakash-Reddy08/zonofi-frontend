import React, { useEffect, useState } from 'react';
import { TableSkeleton } from '@zonofi/shared';
import {
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  getWorkspaceId,
  useAppSelector,
  useCheckWhatsAppSyncStatusMutation,
  useLazyPreviewWhatsAppSyncQuery,
} from '@zonofi/seller-rtk-store';
import { PreviewHeader } from './preview-header';
import { PreviewList } from './preview-list';
import { PreviewTable } from './preview-table';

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

  const onGroupSelected = (group: PreviewWhatsAppSyncGroup) => {
    setSelectedGroupName(group?.name);
    setSelectedUsers([]);
    setSelectedGroupCustomers(group?.customers);
    const temp = fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
      (item) => item?.name === selectedGroupName
    );
    if (selectedGroupName && temp) {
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

  useEffect(() => {
    fetchWhatsAppSyncPreview({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    const group = fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
      (item) => item?.name === selectedGroupName
    );
    if (selectedGroupName && group) {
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
    }
  }, [selectedGroupName]);

  useEffect(() => {
    if (
      fetchWhatsAppSyncPreviewResponse?.isSuccess &&
      fetchWhatsAppSyncPreviewResponse?.data?.groups?.length !== 0
    ) {
      setSelectedGroupName(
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
      let tempState = selectedGroupCustomers ? [...selectedGroupCustomers] : [];

      checkSyncStatusResponse?.data?.members?.forEach((customer) => {
        tempState = tempState?.map((x) => {
          if (`0${x?.mobileNumber}` === customer?.mobile) {
            return {
              ...x,
              status: customer?.status,
              type: customer?.type,
            };
          }
          return x;
        });
      });

      setSelectedGroupCustomers(tempState);
    }
  }, [checkSyncStatusResponse]);

  return (
    <div className="sync-wapp-groups-main">
      <PreviewHeader
        groups={fetchWhatsAppSyncPreviewResponse?.data?.groups || []}
        selectedGroupName={selectedGroupName}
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
              isLoading={checkSyncStatusResponse?.isLoading}
              onCheck={onCheck}
              selectedGroupCustomers={selectedGroupCustomers || []}
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
            />
          )}
        </div>
      </div>
    </div>
  );
};
