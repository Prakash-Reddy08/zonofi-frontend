import React, { useEffect, useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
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
  getCurrentChannel,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import {
  ChatActionViewInvoiceDrawer,
  ChatActionViewIssueThreadDrawer,
  ChatActionViewOrderDrawer,
  ChatActionViewPaymentDrawer,
} from '@zonofi/communication-chats-stack';
import { useSearchParams } from 'react-router-dom';
import { ThreadDetailsScreen } from '../thread-details-screen/thread-details-screen';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType } from '@zonofi/common';
import {
  AddChannelMembers,
  ChannelDetailsDrawer,
} from '@zonofi/comms-channels-stack';
import _ from 'lodash';

 const ThreadsListScreen: React.FC = () => {
   const { theme } = React.useContext(ThemeContext);
   const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
   const channel = useAppSelector(getCurrentChannelId);
   const currentChannel = useAppSelector(getCurrentChannel);
   const actionDrawer = useAppSelector(getChatActionDrawer);

   const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
   const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
   const [openModal, setOpenModal] = React.useState(false);
   const [tabSelection, setTabSelection] = React.useState('');

   const [searchParams] = useSearchParams();
   const paramChannelId = searchParams.get('channelId');

   const setDetailsDrawer = (val: boolean) => {
     setDetailsDrawerState(val);

     dispatch(
       updateChatActionDrawer({
         open: false,
         type: ChatActionType.DETAILS,
         suggestions: [],
         entityId: null,
         tab: 0,
         customerId: '',
         timetoken: '',
       })
     );
   };

   //  useEffect(() => {
   //    if (threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD) {
   //      if (viewportWidth > 766) {
   //        setDetailsDrawer(true);
   //      }
   //    } else {
   //      setDetailsDrawer(false);
   //    }
   //  }, [channel, threadTabNavigationValue]);

   const actionToastData = useAppSelector(getActionToastData);

   const showOrderDrawer = useMemo(() => {
     return (
       actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_ORDER
     );
   }, [actionDrawer]);

   const showInvoiceDrawer = useMemo(() => {
     return (
       actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_INVOICE
     );
   }, [actionDrawer]);

   const showPaymentDrawer = useMemo(() => {
     return (
       actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_PAYMENT
     );
   }, [actionDrawer]);

   const showIssueThread = useMemo(() => {
     return (
       actionDrawer?.open &&
       actionDrawer?.type === ChatActionType.VIEW_ISSUE_THREAD
     );
   }, [actionDrawer]);

   useEffect(() => {
     //  updating root css variables value  as per env
     document.documentElement.style.setProperty(
       '--chat--light__hover--1',
       theme.secondary
     );
     // setDetailsDrawer(true);
   }, []);

   //  useEffect(() => {
   //    if (paramChannelId) {
   //      dispatch(updateCurrentChannel(paramChannelId));
   //    }
   //  }, [paramChannelId]);

   useEffect(() => {
     const handleResize = () => {
       setViewportWidth(window.innerWidth);
     };

     window.addEventListener('resize', handleResize);
     return () => {
       window.removeEventListener('resize', handleResize);
     };
   }, []);
   //  return <></>;
   return (
     <>
       <div className="threads-root">
         {((viewportWidth <= 766 && _.isUndefined(currentChannel?.id)) ||
           viewportWidth > 766) && (
          
            <ThreadsListLeftContainer showOrderDrawer={showOrderDrawer} />
         )}
         {(viewportWidth > 766 ||
           (!_.isEmpty(currentChannel?.id) &&
             actionDrawer?.type === ChatActionType.NONE)) && (
           <div
             className={`threads-conversation-container  ${
               showOrderDrawer ? 'threads-conversation-collapse' : ''
             }`}
           >
             <ConversationView
               setDetailsDrawer={setDetailsDrawer}
               isBackShow={viewportWidth <= 766}
             />
           </div>
         )}

         {actionDrawer?.type === ChatActionType.VIEW_ORDER && (
           <div
             className={`threads-order-drawer ${
               showOrderDrawer ? 'threads-order-drawer-open' : ''
             } ${
               actionDrawer?.animations ? 'threads-order-drawer-animation' : ''
             }`}
             style={{
               minWidth:
                 showOrderDrawer && viewportWidth > 766 ? 600 : undefined,
             }}
           >
             <ChatActionViewOrderDrawer isWindowComponent={true} />
           </div>
         )}

         {actionDrawer?.type === ChatActionType.VIEW_INVOICE && (
           <div
             className={`threads-order-drawer ${
               showInvoiceDrawer ? 'threads-order-drawer-open' : ''
             } ${
               actionDrawer?.animations ? 'threads-order-drawer-animation' : ''
             }`}
             style={{
               minWidth:
                 showInvoiceDrawer && viewportWidth > 766 ? 600 : undefined,
             }}
           >
             <ChatActionViewInvoiceDrawer isWindowComponent={true} />
           </div>
         )}

         {actionDrawer?.type === ChatActionType.VIEW_PAYMENT && (
           <div
             className={`threads-order-drawer ${
               showPaymentDrawer ? 'threads-order-drawer-open' : ''
             }`}
             style={{
               minWidth:
                 showPaymentDrawer && viewportWidth > 766 ? 600 : undefined,
             }}
           >
             <ChatActionViewPaymentDrawer isWindowComponent={true} />
           </div>
         )}

         {detailsDrawerState &&
           actionDrawer.type === ChatActionType.DETAILS &&
           channel &&
           currentChannel?.channelType === 'C' && (
             <ThreadDetailsScreen
               onClose={(val) => {
                 dispatch(
                   updateChatActionDrawer({
                     open: false,
                     type: ChatActionType.NONE,
                     suggestions: [],
                     entityId: null,
                     tab: 0,
                     customerId: '',
                     timetoken: '',
                   })
                 );
                 setDetailsDrawerState(val);
               }}
               isBackShow={viewportWidth <= 766}
             />
           )}

         {showIssueThread ? <ChatActionViewIssueThreadDrawer /> : null}

         {actionToastData.visibility && (
           <MultiToast
             toastsInfoList={[
               {
                 open: actionToastData.visibility,
                 onClose: () =>
                   dispatch(updateActionToastDataVisibility(false)),
                 toastType: MultiToastType.SUCCESS,
                 title: actionToastData.title,
                 description: actionToastData.description,
                 showButton: false,
               },
             ]}
           />
         )}
       </div>
       {detailsDrawerState &&
         actionDrawer.type === ChatActionType.DETAILS &&
         channel &&
         threadTabNavigationValue !== ChannelTypeEnum.CUSTOMERTHREAD && (
           <>
             <AddChannelMembers
               open={openModal}
               onClose={() => {
                 setOpenModal(false);
                 setTabSelection('');
               }}
               isNewChannel={false}
               tabSelection={tabSelection}
               variant="thread"
             />
             <ChannelDetailsDrawer
               open={detailsDrawerState && !openModal}
               onClose={() => setDetailsDrawerState(false)}
               onOpenAddChannelMembers={(val: string) => {
                 setTabSelection(val);
                 setOpenModal(true);
               }}
             />
           </>
         )}
     </>
   );
 };

 //@ts-ignore
 ThreadsListScreen.whyDidYouRender = true;

 export { ThreadsListScreen };
