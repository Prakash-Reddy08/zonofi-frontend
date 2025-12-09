import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import {
  ThreadListItem,
  ThreadHeader,
  TostMsg,
  ThreadSummary,
  TabContent,
  GroupThreadDetails,
} from '@zonofi/comms-threads-stack';
import { SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import './styles.scss';
import { Toast, ToastType } from '@zonofi/seller-design-system';
interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
  isBackShow: boolean;
  onIdentifyPress: () => void;
  channelType?: ChannelTypeEnum;
  channelSubType?: string;
  openSalesTeamMemberDrawer?: (
    displayName: string,
    phoneNumber: string
  ) => void;
  onAddCustomer?: (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => void;
  onAddMembersClick?: () => void;
  setTagCustomerWarningData?: ({
    open,
    content,
    isLoading,
    onConfirm,
  }: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  }) => void;
  setOpenAddMembersDrawer?: (args: { open: boolean; type: string }) => void;
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  tagCustomerWarningData: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  };
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
  isBackShow,
  onIdentifyPress,
  channelType,
  channelSubType,
  openSalesTeamMemberDrawer,
  onAddCustomer,
  onAddMembersClick,
  setTagCustomerWarningData,
  setOpenAddMembersDrawer,
  setGroupCreationToast,
  tagCustomerWarningData,
}) => {
  const [selectedTab, setSelectedTab] = useState<SelectedTabEnum>(
    SelectedTabEnum.DETAILS
  );
  const [openTabContent, setOpenTabContent] = useState<boolean>(false);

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
  const [tab, setTab] = React.useState(
    channelType === ChannelTypeEnum.CUSTOMERTHREAD ? 0 : 1
  );
  const tabs =
    channelType === ChannelTypeEnum.CUSTOMERTHREAD
      ? [
          { tabName: 'Summary', tabIcon: SHARED_SVGS.otherInfoBlue },
          { tabName: 'Details', tabIcon: SHARED_SVGS.detailsBlue },
        ]
      : [
          { tabName: 'Group Details', tabIcon: '' },
          // { tabName: 'Details', tabIcon: SHARED_SVGS.detailsBlue },
        ];

  React.useEffect(() => {
    setSelectedTab(SelectedTabEnum.DETAILS);
  }, [channel?.id]);

  React.useEffect(() => {
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
      setTab(0);
    } else {
      setTab(1);
      setSelectedTab(SelectedTabEnum.DETAILS);
    }
  }, [channelType]);

  useEffect(() => {
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [channel?.id]);

  useEffect(() => {
    // actionDrawer?.subType &&
    //   setSelectedTab(actionDrawer?.subType as SelectedTabEnum);
    // setTab(actionDrawer?.tab ?? 0);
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
          role: channel?.channelRole ?? 'Admin',
        });
      }
    } else {
      setSelectedTeamMember({
        inviteId: channel?.customerId,
        employeeName: channel?.channelName,
        isActive: channel?.isActive,
        role: channel?.channelRole ?? 'Admin',
      });
    }
  }, [channel?.id]);

  // Go back function
  const goBack = () => {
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
  };

  console.log(tab, 'tab');
  console.log(channelType, 'channelType');
  console.log(selectedTab, 'selectedTab');

  return (
    <div className="threads-details-root">
      {channelType !== ChannelTypeEnum.CUSTOMERTHREAD ||
      channelSubType === 'CUST' ? (
        <>
          {openTabContent ? (
            <TabContent
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
              onBack={() => setOpenTabContent(false)}
            />
          ) : (
            <GroupThreadDetails
              onAddCustomer={onAddCustomer}
              setOpenAddMembersDrawer={setOpenAddMembersDrawer}
              onAddMembersClick={onAddMembersClick}
              onClose={onClose}
              onIdentifyPress={onIdentifyPress}
              openSalesTeamMemberDrawer={openSalesTeamMemberDrawer}
              selectedTab={selectedTab}
              setOpenTabContent={setOpenTabContent}
              setSelectedTab={setSelectedTab}
              setTagCustomerWarningData={setTagCustomerWarningData}
              setGroupCreationToast={setGroupCreationToast}
              tagCustomerWarningData={tagCustomerWarningData}
            />
          )}
        </>
      ) : tab === 0 ? (
        <>
          <ThreadHeader
            onClose={onClose}
            headerText={'Thread Details'}
            showTabs={
              !(
                selectedTab === SelectedTabEnum.MEDIA_LINKS_DOCS ||
                selectedTab === SelectedTabEnum.ORDERS ||
                selectedTab === SelectedTabEnum.INVOICES ||
                selectedTab === SelectedTabEnum.PAYMENTS
              )
            }
            tabsData={{
              tabs,
              setSelectedTab: setTab,
              selectedTab: tab,
            }}
            goBack={goBack}
            isBackShow={
              selectedTab === SelectedTabEnum.MEDIA_LINKS_DOCS ||
              selectedTab === SelectedTabEnum.ORDERS ||
              selectedTab === SelectedTabEnum.INVOICES ||
              selectedTab === SelectedTabEnum.PAYMENTS ||
              isBackShow
            }
          />
          <ThreadSummary onIdentifyPress={onIdentifyPress} />
        </>
      ) : (
        <>
          <TabContent
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
          {selectedTab === SelectedTabEnum.DETAILS && (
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
                goBack={goBack}
                isBackShow={isBackShow}
              />
              <div className="scrollable-container">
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
                  isActive={!channel?.isLockedCustomer}
                  channelType={channelType}
                  openSalesTeamMemberDrawer={openSalesTeamMemberDrawer}
                  onAddCustomer={onAddCustomer}
                  onAddMembersClick={onAddMembersClick}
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
          )}
        </>
      )}
    </div>
  );
};
