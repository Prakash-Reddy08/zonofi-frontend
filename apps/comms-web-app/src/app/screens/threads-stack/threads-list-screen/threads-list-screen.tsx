import React, { useEffect, useRef, useState } from 'react';
import { ConversationView } from '../../conversation/conversation-view';
import { ThreadsListLeftContainer } from '@zonofi/comms-threads-stack';
import {
  useAppSelector,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  getChatActionDrawer,
  updateCurrentChannel,
  updateChatActionDrawer,
  MultiToastType,
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  getAllConnectedWabaAccounts,
  isOpenDrawerProps,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
// import { useSearchParams } from 'react-router-dom';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType } from '@zonofi/common';
import { isEmpty, isUndefined } from 'lodash';
import { ThreadsRight } from './threads-right';
import { IdentificationConfirmationModal } from '@zonofi/comms-threads-stack/identify-customer';
import { CustomerAddDrawerV2 } from '@zonofi/commerce-customers-stack';

export const ThreadsListScreen: React.FC = () => {
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listRefGroupMessages = useRef<HTMLDivElement | null>(null);

  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
  const [getConnectedWabaWahaAccounts] = useLazyGetConnectedUsersDataApiQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  // const [searchParams] = useSearchParams();
  // const paramChannelId = searchParams.get('channelId');
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);
  const [identifyModal, setIdentifyModal] = useState(false);
  const [addCustomerModal, setAddCustomerModal] = useState<isOpenDrawerProps>({
    open: false,
    type: 'edit',
  });

  const onIdentifyPress = () => {
    setIdentifyModal(true);
  };

  const onAddCustomer = () => {
    setIdentifyModal(false);
    setAddCustomerModal({ open: true, type: 'edit' });
  };

  const setDetailsDrawer = (val: boolean) => {
    setDetailsDrawerState(val);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: val ? ChatActionType.DETAILS : ChatActionType.NONE,
        suggestions: [],
        entityId: null,
        tab: 0,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const actionToastData = useAppSelector(getActionToastData);

  React.useEffect(() => {
    if (connectedWabaAccounts.length === 0) {
      getConnectedWabaWahaAccounts({ sellerWorkspaceId });
    }
  }, []);

  // useEffect(() => {
  //   if (paramChannelId) {
  //     dispatch(updateCurrentChannel(paramChannelId));
  //   }
  // }, [paramChannelId]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="threads-root">
      {((viewportWidth <= 766 && isUndefined(channelId)) ||
        viewportWidth > 766) && <ThreadsListLeftContainer />}
      {(viewportWidth > 766 ||
        (!isEmpty(channelId) &&
          actionDrawer?.type === ChatActionType.NONE)) && (
        <div className={`threads-conversation-container`}>
          <ConversationView
            setDetailsDrawer={setDetailsDrawer}
            isBackShow={viewportWidth <= 766}
            listRef={listRef}
            listRefGroupMessages={listRefGroupMessages}
            onIdentifyPress={onIdentifyPress}
          />
        </div>
      )}
      <ThreadsRight
        viewportWidth={viewportWidth}
        detailsDrawerState={detailsDrawerState}
        setDetailsDrawer={setDetailsDrawer}
        listRef={listRef}
        listRefGroupMessages={listRefGroupMessages}
        onIdentifyPress={onIdentifyPress}
      />
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type || MultiToastType.SUCCESS,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      <IdentificationConfirmationModal
        open={identifyModal}
        onClose={() => setIdentifyModal(false)}
        onAddCustomer={onAddCustomer}
      />
      <CustomerAddDrawerV2
        getCustomers={() => {}}
        isOpenDrawer={addCustomerModal}
        setIsOpenDrawer={setAddCustomerModal}
        customerDetailsResponse={channel?.customerInfo}
        editOpenedFromList={false}
        getCustomerDetailsIsLoading={false}
        setIsOpenDeatilsDrawer={() => {}}
      />
    </div>
  );
};
