import {
  CustomerFunnelGroups,
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useLazyGetCustomerFunnelsQuery,
  useMoveGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { MoveLifecycleModal } from '../components';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerDetailsLedgerLifecycle: React.FC<{
  customerData: CustomerSearchResponse;
  refreshCustomerData: () => void;
}> = ({ customerData, refreshCustomerData }) => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [funnelGroups, setFunnelGroups] = useState<
    Record<string, CustomerFunnelGroups[]>
  >({});
  const [selectedGroup, setSelectedGroup] = useState<CustomerFunnelGroups>();
  const [showWarning, setShowWarning] = useState(false);
  const [currentGroup, setCurrentGroup] = useState({
    id: '',
    name: '',
  });
  const [fetchFunnelsAPI, fetchFunnelsAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
  const [fetchFunnelGroupsAPI, fetchFunnelGroupsAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();
  const [
    moveCustomerToDifferentGroupAPI,
    moveCustomerToDifferentGroupAPIResponse,
  ] = useMoveGroupMembersMutation();

  const onSelectGroup = (group: CustomerFunnelGroups, key: string) => {
    funnelGroups[key]?.forEach((group) => {
      const found = customerData?.customerLifeCycleGroups?.find(
        (i) => i?.id === group?.id
      );
      if (found) {
        setCurrentGroup({
          name: found?.name,
          id: found?.id,
        });
        return;
      }
    });
    setSelectedGroup(group);
    setShowWarning(true);
  };

  const fetchAllGroups = async () => {
    if (!fetchFunnelsAPIResponse?.data?.data?.funnels) return;

    const appReqs = await Promise.all(
      fetchFunnelsAPIResponse.data.data.funnels.map((funnel) =>
        fetchFunnelGroupsAPI({
          sellerWorkspaceId: workspaceId,
          params: {
            funnel_id: funnel.id,
            sellerWorkspaceId: workspaceId,
          },
        }).unwrap()
      )
    );

    // Example of storing them in state
    const groupsByFunnel = fetchFunnelsAPIResponse?.data?.data?.funnels?.reduce(
      (acc, funnel, idx) => {
        acc[funnel?.name] = appReqs[idx]?.data?.groups;
        return acc;
      },
      {} as Record<string, any[]>
    );

    delete groupsByFunnel['Conversations'];

    setFunnelGroups(groupsByFunnel);
  };

  useEffect(() => {
    fetchFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (fetchFunnelsAPIResponse?.isSuccess) {
      fetchAllGroups();
    }
  }, [fetchFunnelsAPIResponse]);

  useEffect(() => {
    if (moveCustomerToDifferentGroupAPIResponse.isSuccess) {
      setShowWarning(false);
      refreshCustomerData();
    }
  }, [moveCustomerToDifferentGroupAPIResponse]);

  console.log('funnelGroups: ', funnelGroups);

  //TODO : add the highlight for selected funnel group

  return (
    <>
      <div className="grow-customer-details-ledger-lifecycle">
        {Object?.keys(funnelGroups)?.map((key, idx) => {
          const funnelGroup = funnelGroups?.[key]?.filter(
            (g) => g?.group_type !== 'automatic'
          );
          return funnelGroup && funnelGroup?.length > 0 ? (
            <div
              className="grow-customer-details-ledger-lifecycle-container"
              key={idx}
            >
              <span className="grow-customer-details-ledger-lifecycle-container-span seller-font-size-regular font-14-regular-tertiary">
                {key}
              </span>
              <div className="grow-customer-details-ledger-lifecycle-groups seller-font-size-regular primary-font-regular">
                {funnelGroup?.map((group) => {
                  let isActive = false;
                  if (
                    customerData?.customerLifeCycleGroups?.find(
                      (i) => i?.id === group?.id
                    )
                  ) {
                    isActive = true;
                  }
                  return (
                    <div
                      className={`grow-customer-details-ledger-lifecycle-group ${
                        isActive
                          ? 'grow-customer-details-ledger-lifecycle-group-active'
                          : ''
                      }`}
                      key={group?.id}
                      onClick={() => onSelectGroup(group, key)}
                    >
                      <div>{group?.icon}</div>
                      <span>{group?.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null;
        })}
      </div>
      <MoveLifecycleModal
        open={showWarning}
        onClose={() => {
          setShowWarning(false);
        }}
        onMoveClick={() => {
          moveCustomerToDifferentGroupAPI({
            body: {
              customerIds: [customerId || customerData?.inviteId],
              fromGroupId: currentGroup.id,
              toGroupId: selectedGroup?.id || '',
            },
            sellerWorkspaceId: workspaceId,
          });
        }}
        oldGroup={currentGroup.name ?? ''}
        newGroup={selectedGroup?.name ?? ''}
        isLoading={moveCustomerToDifferentGroupAPIResponse.isLoading}
      />
    </>
  );
};
