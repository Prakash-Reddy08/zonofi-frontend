import {
  CustomerFunnelGroups,
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useLazyGetCustomerFunnelsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';

export const GrowCustomerDetailsLedgerLifecycle: React.FC<{
  customerData: CustomerSearchResponse;
}> = ({ customerData }) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [funnelGroups, setFunnelGroups] = useState<
    Record<string, CustomerFunnelGroups[]>
  >({});
  const [selectedGroup, setSelectedGroup] = useState<CustomerFunnelGroups>();
  const [showWarning, setShowWarning] = useState(false);

  const [fetchFunnelsAPI, fetchFunnelsAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
  const [fetchFunnelGroupsAPI, fetchFunnelGroupsAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();

  const onSelectGroup = (group: CustomerFunnelGroups) => {
    setSelectedGroup(group);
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

  console.log('funnelGroups: ', funnelGroups);
  console.log('selectedGroup: ', selectedGroup);

  return (
    <div className="grow-customer-details-ledger-lifecycle">
      {Object?.keys(funnelGroups)?.map((key, idx) => {
        return (
          <div
            className="grow-customer-details-ledger-lifecycle-container"
            key={idx}
          >
            <span className="grow-customer-details-ledger-lifecycle-container-span seller-font-size-regular primary-font-semibold">
              {key}
            </span>
            <div className="grow-customer-details-ledger-lifecycle-groups seller-font-size-regular primary-font-regular">
              {funnelGroups?.[key]
                ?.filter((g) => g?.group_type !== 'automatic')
                ?.map((group) => {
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
                      onClick={() => onSelectGroup(group)}
                    >
                      <span>{group?.name}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
