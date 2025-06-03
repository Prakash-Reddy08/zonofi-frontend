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
  getCurrentChannelId,
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  getAllConnectedWabaAccounts,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import { useSearchParams } from 'react-router-dom';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType } from '@zonofi/common';

import _ from 'lodash';
import { ThreadsRight } from './threads-right';
import { IdentificationConfirmationModal } from '@zonofi/comms-threads-stack/identify-customer';

export const ThreadsListScreen: React.FC = () => {
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const channel = useAppSelector(getCurrentChannelId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listRefGroupMessages = useRef<HTMLDivElement | null>(null);

  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
  const [getConnectedWabaWahaAccounts] = useLazyGetConnectedUsersDataApiQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [searchParams] = useSearchParams();
  const paramChannelId = searchParams.get('channelId');
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);
  const [identifyModal, setIdentifyModal] = useState(false);

  const onIdentifyPress = () => {
    setIdentifyModal(true);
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

  useEffect(() => {
    if (paramChannelId) {
      dispatch(updateCurrentChannel(paramChannelId));
    }
  }, [paramChannelId]);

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
      {((viewportWidth <= 766 && _.isUndefined(channel)) ||
        viewportWidth > 766) && <ThreadsListLeftContainer />}
      {(viewportWidth > 766 ||
        (!_.isEmpty(channel) &&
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
        onAddBusiness={() => setIdentifyModal(false)}
      />
    </div>
  );
};
