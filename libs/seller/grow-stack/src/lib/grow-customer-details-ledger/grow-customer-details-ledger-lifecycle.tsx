import {
  CustomerFunnelGroups,
  CustomerSearchResponse,
  getWorkspaceId,
  useAddGroupMemberMutation,
  useAppSelector,
  useGetCustomerFunnelGroupsMutation,
  useLazyGetCustomerFunnelsQuery,
  useMoveGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import { MoveLifecycleModal } from '../components';
import { useSearchParams } from 'react-router-dom';
import { triggerToastMessage } from '../utils/toast-utils';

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
    useGetCustomerFunnelGroupsMutation();
  const [
    moveCustomerToDifferentGroupAPI,
    moveCustomerToDifferentGroupAPIResponse,
  ] = useMoveGroupMembersMutation();
  const [addGroupMember, addGroupMemberResponse] = useAddGroupMemberMutation();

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
    if (
      moveCustomerToDifferentGroupAPIResponse.isSuccess ||
      addGroupMemberResponse.isSuccess
    ) {
      setShowWarning(false);
      refreshCustomerData();
    }
  }, [moveCustomerToDifferentGroupAPIResponse, addGroupMemberResponse]);

  console.log('funnelGroups: ', funnelGroups);
  const isCustomerNotInGroups = useMemo(() => {
    if (customerData?.customerLifeCycleGroups?.length === 0) {
      return true;
    }
    return false;
  }, [customerData]);
  const isCustomerInAutomaticGroup = useMemo(() => {
    const groups: CustomerFunnelGroups[] = [];
    if (customerData?.customerLifeCycleGroups?.find((i) => !i.id)) {
      return true;
    }
    Object.keys(funnelGroups)?.forEach((key) => {
      funnelGroups[key]?.forEach((group) => {
        const found = customerData?.customerLifeCycleGroups?.find(
          (i) => i?.id === group?.id
        );
        if (found) {
          groups.push(group);
        }
      });
    });
    if (groups?.find((group) => group?.group_type === 'automatic')) {
      return true;
    }
    return false;
  }, [funnelGroups, customerData]);
  //TODO : add the highlight for selected funnel group
  console.log('isCustomerInAutomaticGroup', isCustomerInAutomaticGroup);
  return (
    <>
      <div className="grow-customer-details-ledger-lifecycle">
        {Object?.keys(funnelGroups)?.map((key, idx) => {
          const funnelGroup = funnelGroups?.[key];
          return funnelGroup && funnelGroup?.length > 0 ? (
            <div
              className="grow-customer-details-ledger-lifecycle-container"
              key={idx}
            >
              <span className="grow-customer-details-ledger-lifecycle-container-span seller-font-size-regular font-14-regular-tertiary primary-font-semibold">
                {key}
              </span>
              <div className="grow-customer-details-ledger-lifecycle-groups seller-font-size-regular primary-font-regular">
                {funnelGroup?.map((group) => {
                  let isActive = false;
                  const foundCustomer =
                    customerData?.customerLifeCycleGroups?.find(
                      (i) => i?.id === group?.id || i?.name === group?.name
                    );
                  if (foundCustomer) {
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
                      onClick={() => {
                        if (isCustomerInAutomaticGroup) {
                          triggerToastMessage({
                            type: 'error',
                            message:
                              'Cannot move customer from automatic group',
                          });
                          return;
                        }
                        if (group?.group_type === 'automatic') {
                          triggerToastMessage({
                            type: 'error',
                            message: isCustomerNotInGroups
                              ? 'Cannot add to automatic group'
                              : 'Cannot move to automatic group',
                          });
                          return;
                        }
                        onSelectGroup(group, key);
                      }}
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
          if (isCustomerNotInGroups) {
            addGroupMember({
              sellerWorkspaceId: workspaceId,
              groupId: selectedGroup?.id || '',
              body: {
                customerIds: [customerId || customerData?.inviteId],
              },
            });
            return;
          }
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
        isLoading={
          moveCustomerToDifferentGroupAPIResponse.isLoading ||
          addGroupMemberResponse.isLoading
        }
        isAddToGroup={isCustomerNotInGroups}
      />
    </>
  );
};
