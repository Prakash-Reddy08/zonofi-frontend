import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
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
  ThreadActivities,
} from '@zonofi/comms-threads-stack';
import { globalStyles, SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import './styles.scss';
import { Toast, ToastType } from '@zonofi/seller-design-system';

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

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const channel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel?.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();
  const [tab, setTab] = React.useState(0);
  const tabs = [
    { tabName: 'Summary', tabIcon: SHARED_SVGS.otherInfoBlue },
    { tabName: 'Details', tabIcon: SHARED_SVGS.detailsBlue },
  ];

  React.useEffect(() => {
    setSelectedTab(SelectedTabEnum.DETAILS);
  }, [channel?.id]);

  useEffect(() => {
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [channel?.id]);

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

  return (
    <div className="threads-details-root">
      {tab === 0 ? (
        <>
          <ThreadHeader
            onClose={onClose}
            headerText={'Thread Details'}
            showTabs={
              ![
                SelectedTabEnum.MEDIA_LINKS_DOCS,
                SelectedTabEnum.ORDERS,
                SelectedTabEnum.INVOICES,
                SelectedTabEnum.PAYMENTS,
              ].includes(selectedTab)
            }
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
            isBackShow={
              [
                SelectedTabEnum.MEDIA_LINKS_DOCS,
                SelectedTabEnum.ORDERS,
                SelectedTabEnum.INVOICES,
                SelectedTabEnum.PAYMENTS,
              ].includes(selectedTab) || isBackShow
            }
          />
          <ThreadSummary />
        </>
      ) : (
        (() => {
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
            case SelectedTabEnum.ACTIVITIES:
              return <ThreadActivities />;
            default:
              return (
                <>
                  <ThreadHeader
                    onClose={onClose}
                    headerText={'Thread Details'}
                    showTabs
                    tabsData={{
                      tabs,
                      setSelectedTab: setTab,
                      selectedTab: tab,
                    }}
                    goBack={() => onClose(true)}
                    isBackShow={isBackShow}
                  />
                  <div
                    style={{
                      ...globalStyles.flexColumn,
                      overflowY: 'scroll',
                      overflowX: 'hidden',
                    }}
                  >
                    <ThreadListItem
                      userType={
                        !_.isUndefined(selectedCustomer)
                          ? 'customer'
                          : 'teamMember'
                      }
                      teamMember={selectedTeamMember}
                      setSelectedTeamMember={setSelectedTeamMember}
                      setSelectedCustomer={setSelctedCustomer}
                      customer={selectedCustomer}
                      setSelectedTab={setSelectedTab}
                      setToastMsg={setToastMsg}
                      isActive={!channel?.isLockedCustomer}
                    />
                    <Toast
                      open={toastMsg.toast}
                      setToast={() =>
                        setToastMsg({
                          ...toastMsg,
                          title: '',
                          msg: '',
                          toast: false,
                        })
                      }
                      title={toastMsg.title}
                      description={toastMsg.msg}
                      toastType={toastMsg.toastType}
                    />
                  </div>
                </>
              );
          }
        })()
      )}
    </div>
  );
};
