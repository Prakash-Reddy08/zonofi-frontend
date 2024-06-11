import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ThreadListItem,
  ThreadHeader,
  TostMsg,
} from '@zonofi/comms-threads-stack';
import { globalStyles, SelectedTabEnum } from '@zonofi/shared';
import _ from 'lodash';
import './styles.scss';
import { ThreadMediaLinkDoc } from '../thread-media-link-doc/thread-media-link-doc';
import { Toast, ToastType } from '@zonofi/seller-design-system';

interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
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

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();


  useEffect(() => {
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
      },5000)
    }
  },[toastMsg])  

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
  }, [channel]); 

  const returnDetailsItems = () => {
    switch (selectedTab) {
      case SelectedTabEnum.MEDIA_LINKS_DOCS:
        return (
          <ThreadMediaLinkDoc
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      default:
        return (
          <>
            <ThreadHeader
              onClose={onClose}
              goBack={() => {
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
                    channel.customers?.find(
                      (item) => item?.inviteId === channel.customerId
                    )
                  );
                }
              }}
              isBackShow={_.isUndefined(selectedCustomer)}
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
                  !_.isUndefined(selectedCustomer) ? 'customer' : 'teamMember'
                }
                teamMember={selectedTeamMember}
                setSelectedTeamMember={setSelectedTeamMember}
                setSelectedCustomer={setSelctedCustomer}
                customer={selectedCustomer}
                setSelectedTab={setSelectedTab}
                setToastMsg={setToastMsg}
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

  return <div className="threads-details-root">{returnDetailsItems()}</div>;
};
