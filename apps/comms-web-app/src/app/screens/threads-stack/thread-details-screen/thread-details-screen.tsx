import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getChatActionDrawer,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
  updateSelectedThreadCustomer,
  dispatch,
} from '@zonofi/seller-rtk-store';
import {
  ThreadListItem,
  ThreadHeader,
  TostMsg,
  ThreadOrders,
  ThreadInvoices,
  ThreadSummary,
  ThreadMediaLinkDoc,
  ThreadPayments,
} from '@zonofi/comms-threads-stack';
import { globalStyles, SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import './styles.scss';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';

interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
  isBackShow: boolean;
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
  isBackShow,
}) => {
  const [selectedTab, setSelectedTab] = useState<SelectedTabEnum>(
    SelectedTabEnum.DETAILS
  );
  const workspaceId = useAppSelector(getWorkspaceId);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();

  const channel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel?.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();
  const [tab, setTab] = React.useState(0);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const tabs = [
    { tabName: 'Summary', tabIcon: SHARED_SVGS.otherInfoBlue },
    { tabName: 'Details', tabIcon: SHARED_SVGS.detailsBlue },
  ];

  React.useEffect(() => {
    const customerPayload = {
      workspaceId: selectedPrincipal.sellerId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      searchKey: '',
      inviteIds: [channel?.customerId],
      includeTeamCustomersMapping: true,
    };
    fetchCustomerSearchList(customerPayload);
    setSelectedTab(SelectedTabEnum.DETAILS);
  }, [channel?.id]);

  useEffect(() => {
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [channel?.id]);

  // useEffect(() => {
  //   if (tab === 1) {
  //     setSelectedTab(SelectedTabEnum.DETAILS);
  //   }
  // }, [tab]);

  useEffect(() => {
    actionDrawer?.subType &&
      setSelectedTab(actionDrawer?.subType as SelectedTabEnum);
    setTab(actionDrawer?.tab ?? 0);
  }, [actionDrawer]);

  useEffect(() => {
    if (!_.isEmpty(channel?.customers)) {
      if (
        channel?.customers?.some(
          (item) => item?.inviteId === channel?.customerId
        )
      ) {
        const data = channel?.customers?.find(
          (item) => item?.inviteId === channel?.customerId
        );
        setSelctedCustomer({
          name: channel?.channelName,
          inviteId: channel?.customerId,
          distributorCode: data?.distributorCode,
          companyName: channel?.channelName,
        });
      } else {
        setSelctedCustomer(undefined);
        setSelectedTeamMember({
          inviteId: channel?.customerId,
          employeeName: channel?.channelName,
          isActive: channel?.isActive,
          //@ts-ignore
          role: channel?.role ?? 'Admin',
        });
      }
    } else {
      setSelectedTeamMember({
        inviteId: channel?.customerId,
        employeeName: channel?.channelName,
        isActive: channel?.isActive,
        //@ts-ignore
        role: channel?.role ?? 'Admin',
      });
    }
  }, [channel?.id]);

  useEffect(() => {
    if (
      customerSearchListRes?.data?.customers &&
      customerSearchListRes?.isSuccess
    ) {
      if (
        customerSearchListRes?.data?.customers?.[0] &&
        customerSearchListRes?.data?.customers?.[0].id === channel?.customerId
      ) {
        dispatch(
          updateSelectedThreadCustomer({
            data: customerSearchListRes?.data?.customers?.[0],
            isLoading: false,
          })
        );
      }
    }
  }, [customerSearchListRes]);

  const backShow = () => {
    switch (selectedTab) {
      case SelectedTabEnum.MEDIA_LINKS_DOCS:
      case SelectedTabEnum.ORDERS:
      case SelectedTabEnum.INVOICES:
      case SelectedTabEnum.PAYMENTS:
        return true;
      default:
        return false;
    }
  };

  const renderThreadHeader = () => (
    <ThreadHeader
      onClose={onClose}
      headerText={'Thread Details'}
      showTabs={!backShow()}
      tabsData={{
        tabs,
        setSelectedTab: setTab,
        selectedTab: tab,
      }}
      goBack={() => {
        if (selectedTab === SelectedTabEnum.DETAILS) {
          onClose(true);
        } else {
          if (
            _.isEmpty(channel?.customers) ||
            !channel?.customers?.some(
              (item) => item?.inviteId === channel?.customerId
            )
          ) {
            setSelectedTeamMember({
              inviteId: channel?.customerId,
              employeeName: channel?.channelName,
              isActive: channel?.isActive,
              role: 'ADMIN',
            });
          } else {
            setSelctedCustomer(
              channel?.customers?.find(
                (item) => item?.inviteId === channel?.customerId
              )
            );
          }
        }
      }}
      isBackShow={backShow() || isBackShow}
    />
  );

  const returnDetailsItems = () => {
    switch (selectedTab) {
      case SelectedTabEnum.MEDIA_LINKS_DOCS:
        return (
          <ThreadMediaLinkDoc
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      case SelectedTabEnum.ORDERS:
        return (
          <ThreadOrders
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      case SelectedTabEnum.INVOICES:
        return (
          <ThreadInvoices
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      case SelectedTabEnum.PAYMENTS:
        return (
          <ThreadPayments
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      default:
        return (
          <>
            {renderThreadHeader()}
            <div
              style={{
                ...globalStyles.flexColumn,
                overflowY: 'scroll',
                overflowX: 'hidden',
              }}
            >
              <ThreadListItem
                userType={
                  !_.isUndefined(selectedCustomer) ? 'customer' : 'teamMember'
                }
                teamMember={selectedTeamMember}
                setSelectedTeamMember={setSelectedTeamMember}
                setSelectedCustomer={setSelctedCustomer}
                customer={selectedCustomer}
                setSelectedTab={setSelectedTab}
                setToastMsg={setToastMsg}
                isActive={
                  customerSearchListRes?.data?.customers?.[0]
                    ? customerSearchListRes?.data?.customers?.[0].isActive === 1
                      ? true
                      : false
                    : true
                }
              />
              <Toast
                open={toastMsg.toast}
                setToast={() =>
                  setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
                }
                title={toastMsg.title}
                description={toastMsg.msg}
                toastType={toastMsg.toastType}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="threads-details-root">
      {tab === 0 ? (
        <>
          {renderThreadHeader()}
          <ThreadSummary
            customers={customerSearchListRes?.data?.customers}
            isCustomerLoading={
              customerSearchListRes?.isLoading ||
              customerSearchListRes?.isFetching
            }
          />
        </>
      ) : (
        returnDetailsItems()
      )}
    </div>
  );
};
