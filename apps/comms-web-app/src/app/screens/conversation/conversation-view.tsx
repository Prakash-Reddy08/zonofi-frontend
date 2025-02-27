import React, { useEffect, useMemo, useState } from 'react';
import {
  ChatActionDrawer,
  ForwardMessage,
  AssignTeamMemberDropDown,
  OptInModal,
} from '@zonofi/communication-chats-stack';
import HeaderAssignTeamMember from './header-team-member';
import { isUndefined } from 'lodash';
import {
  useAppSelector,
  getSelectedMessage,
  actionToastContent,
  MultiToastType,
  updateActionToastData,
  dispatch,
  updateUnreadMessageCount,
  updateSelectedMessage,
  useGetLoggedInUserType,
  useUpdateThreadStateMutation,
  updateThreadTabNavigationValue,
  updateCurrentChannel,
  ChannelTypeEnum,
  useDownloadOrderInvoiceMutation,
  closeChatActionDrawer,
  PaymentActionMessage,
  updateChatActionDrawer,
  getChatActionDrawer,
  IssueStatus,
  getChannelUnreadMesssageCount,
  openCartModal,
  useCartSummaryMutation,
  useLazyListCartQuery,
  getPrincipalWorkspaceDetails,
  useGetTrackPODetailsMutation,
  useGetOrderDetailsMutation,
  OrderImportSourceEnum,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { Conversation } from '@zonofi/chats-web';
import {
  usePublishMessage,
  deleteMessage,
  useCreateIssueThread,
  useGetCurrentChannelData,
  useGetIssueThreadsByCustomer,
  ChatSVGS,
} from '@zonofi/chats-common';
import {
  ALL_ROUTES,
  CustomSvg,
  getDocumentAsync,
  globalStyles,
  SelectedTabEnum,
  SHARED_SVGS,
  ThemeContext,
  ToastType,
  TostMsg,
  WarningModal,
  colors,
  ResizeImages,
  Tooltip,
} from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { useNavigate } from 'react-router-dom';
import {
  ChatActionType,
  FileUploadOutput,
  InvoiceMessage,
  MessageActionType,
  MessageType,
  OrderMessage,
  OrderReceiptMessage,
  PaymentMessage,
} from '@zonofi/common';
import { Toast } from '@zonofi/seller-design-system';
import './coonverstion-view.scss';

interface ConversationProps {
  setDetailsDrawer: (val: boolean) => void;
  addCustomerModal?: () => void;
  isBackShow?: boolean;
}

export const ConversationView: React.FC<ConversationProps> = ({
  setDetailsDrawer,
  isBackShow,
}) => {
  const pubnub = usePubNub();
  const { publishBotMessage } = usePublishMessage();
  const { theme } = React.useContext(ThemeContext);
  const [fetch, response] = useCartSummaryMutation();
  const [listCartOfCustomer] = useLazyListCartQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const navigate = useNavigate();
  const {
    channelId,
    sellerWorkspaceId,
    type,
    customerId,
    channelName,
    issueStatus,
    optedOut,
    locked,
  } = useGetCurrentChannelData();
  const [updateThread, updateThreadResponse] = useUpdateThreadStateMutation();
  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();
  const [fetchOrderAPI, fetchOrderAPIResponse] = useGetOrderDetailsMutation();
  const [fetchPOFileAPI, fetchPOFileAPIResponse] =
    useGetTrackPODetailsMutation();
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [showOptInModal, setShowOptInModal] = useState(false);

  const onUpdateThread = () => {
    updateThread({
      sellerWorkspaceId,
      channelId,
      issueStatus:
        issueStatus === IssueStatus.CLOSED
          ? IssueStatus.OPEN
          : IssueStatus.CLOSED,
    });
  };

  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel, timetoken, message } = envelope || {};
  const { _id: messageId, data } = message || {};
  const unReadMessagesCount = useAppSelector(
    getChannelUnreadMesssageCount(channel)
  );
  const loggedInUser = useGetLoggedInUserType();

  const { unreadCount: unreadIssuesCount } = useGetIssueThreadsByCustomer({
    customerId: customerId ?? '',
  });

  const onCloseModal = () => {
    dispatch(
      updateSelectedMessage({
        action: null,
        envelope: undefined,
        isLoading: false,
      })
    );
    dispatch(closeChatActionDrawer());
  };
  const { issueByDistributor } = useCreateIssueThread(envelope, () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    onCloseModal();
  });

  const onDeleteMessage = () => {
    const onSuccess = () => {
      if (unReadMessagesCount !== 0) {
        dispatch(
          updateUnreadMessageCount({
            [channel]: {
              count: unReadMessagesCount - 1,
            },
          })
        );
      }
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.SUCCESS,
      });
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    const onError = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    deleteMessage(pubnub, envelope, onSuccess, onError);
  };

  useEffect(() => {
    if (!isUndefined(envelope)) {
      if (loggedInUser === 'distributor' && action === 'issue') {
        issueByDistributor();
      } else if (action === 'download_invoice') {
        downloadInvoiceAPI({
          workspaceId: sellerWorkspaceId,
          body: {
            invoiceIds: [(data as InvoiceMessage)?.invoiceId],
            downloadFormat: 'text/csv',
            includePayment: true,
            includeHeaders: true,
            startDate: '',
            endDate: '',
            downloadType: 'AIOCD',
          },
        });
      } else if (action === 'view_order') {
        if (envelope?.message?.type === MessageType.ORDER_RECEIPT) {
          const data = envelope?.message?.data as OrderReceiptMessage;

          fetchPOFileAPI({
            workspaceId: sellerWorkspaceId,
            body: {
              includeInvoice: true,
              includeTax: true,
              pofileId: data[0]?.poFileId,
              sortBy: 'sequence',
              sortDirection: 'ASC',
            },
          });
        } else {
          if (
            (envelope?.message?.data as OrderMessage)?.orderType !==
            OrderImportSourceEnum.MANUAL
          ) {
            fetchPOFileAPI({
              workspaceId: sellerWorkspaceId,
              body: {
                includeInvoice: true,
                includeTax: true,
                pofileId:
                  (envelope?.message?.data as OrderMessage)?.poFileId ||
                  (envelope?.message?.data as OrderMessage)?.poNumber,
                sortBy: 'sequence',
                sortDirection: 'ASC',
              },
            });
          } else {
            fetchOrderAPI({
              workspaceId: sellerWorkspaceId,
              orderId: (envelope?.message?.data as OrderMessage)?.orderId,
              dispatchFilters: false,
              body: {
                includeInvoice: true,
                includeTax: true,
                includeCustomer: true,
                includePromotions: true,
                customerId,
              },
            });
          }
        }
      }
    }
  }, [action, loggedInUser, envelope, sellerWorkspaceId]);

  const getCartSummary = () => {
    fetch({
      sellerWorkspaceId: sellerWorkspaceId,
      customerId,
    });
  };

  useEffect(() => {
    if (customerId) {
      getCartSummary();
      listCartOfCustomer({
        workspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: customerId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [channelId]);

  // ChatActionType.NONE
  useEffect(() => {
    if (
      downloadInvoiceAPIResponse?.isSuccess &&
      downloadInvoiceAPIResponse?.data
    ) {
      const blob = new Blob([downloadInvoiceAPIResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${(data as InvoiceMessage)?.invoiceNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
      onCloseModal();
    }
  }, [downloadInvoiceAPIResponse]);

  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const handleUploadMedia = async (
    onSuccess: (files: FileUploadOutput[]) => void
  ) => {
    const result = await getDocumentAsync({
      type: '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = await Promise.all(
          result?.output.map(async (f) => {
            const { file } = f;
            if (file.type.startsWith('image')) {
              const resizedPics: any = await ResizeImages([f]);
              f.uri = resizedPics[0].path;
            }
            return f;
          })
        );
        onSuccess(files);
      }
    }
  };

  const onPaymentAction = async (type: 'confirm' | 'reject', text: string) => {
    const botMsgData: PaymentActionMessage = {
      type,
      intent: 'payment',
      conversation: { id: customerId || '' },
      channelId: channelId,
      inviteId: customerId || '',
      workspaceId: sellerWorkspaceId,
      text,
      paymentId: (data as PaymentMessage).paymentTransactionId,
    };
    const onSuccess = () => {
      pubnub.addMessageAction(
        {
          channel: channelId,
          messageTimetoken: timetoken as string,
          action: {
            type: `${type}Payment`,
            value: messageId,
          },
        },
        function (status, response) {
          console.log(status, response);
        }
      );
    };
    await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);
    onCloseModal();
  };

  const MODAL_CONTENT: Partial<
    Record<
      MessageActionType,
      {
        heading: string;
        content: string;
        buttonText: string;
        onPress: () => void;
      }
    >
  > = {
    delete: {
      heading: 'Warning',
      content: 'Do you want to delete this message?',
      buttonText: 'Yes',
      onPress: onDeleteMessage,
    },
    accept_payment: {
      heading: 'Accept Payment',
      content:
        'Are you sure, you want to confirm payment? This action cannot be undone.',
      buttonText: 'Accept Payment',
      onPress: () => onPaymentAction('confirm', 'Confirm Payment'),
    },
    reject_payment: {
      heading: 'Reject Payment',
      content:
        'Are you sure, you want to reject payment? This action cannot be undone.',
      buttonText: 'Reject Payment',
      onPress: () => onPaymentAction('reject', 'Reject Payment'),
    },
  };

  const onOpenDetails = () => {
    setDetailsDrawer(true);
  };

  const onCartOpen = () => {
    if (locked) {
      onCustomerLocked();
      return;
    }
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: ChatActionType.CREATE_ORDER,
        customerId,
      })
    );
  };

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const onCustomerLocked = () => {
    setToastMsg({
      toast: true,
      toastType: ToastType.ERROR,
      msg: `${channelName || 'Customer'} is Locked`,
      title: `Error`,
    });
  };

  const [assignTeamPop, setAssignTeamPop] = useState(false);

  const isActiveActivities = useMemo(
    () => actionDrawer.subType === SelectedTabEnum.ACTIVITIES,
    [actionDrawer.subType]
  );

  const cartButtonStyle = theme.headerCartButton;
  const cartCount = response?.data?.totalSKUCount ?? 0;

  useEffect(() => {
    if (fetchPOFileAPIResponse?.isSuccess) {
      console.log('fetchPOFileApI');
      if (
        [
          OrderStatusEnum.ADDING_ITEMS,
          OrderStatusEnum.SUBMITTED,
          OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
        ]?.includes(fetchPOFileAPIResponse?.data?.orderState)
      ) {
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.CREATE_ORDER,
            customerId,
            entityId:
              (envelope?.message?.data as OrderMessage)?.poFileId ||
              (envelope?.message?.data as OrderMessage)?.poNumber,
            orderStatus: fetchPOFileAPIResponse?.data?.orderState,
          })
        );
      } else {
        console.log('fetchPOFileApI1');
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.VIEW_ORDER,
            customerId,
            entityId:
              (envelope?.message?.data as OrderMessage)?.poFileId ||
              (envelope?.message?.data as OrderMessage)[0]?.poFileId ||
              (envelope?.message?.data as OrderMessage)?.poNumber,
            orderStatus: fetchPOFileAPIResponse?.data?.orderState,
          })
        );
      }
    }
  }, [fetchPOFileAPIResponse]);

  useEffect(() => {
    if (fetchOrderAPIResponse?.isSuccess) {
      //   if (
      //     [
      //       OrderStatusEnum.ADDING_ITEMS,
      //       OrderStatusEnum.SUBMITTED,
      //       OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
      //     ]?.includes(fetchOrderAPIResponse?.data?.status as OrderStatusEnum)
      //   ) {
      //     dispatch(
      //       updateChatActionDrawer({
      //         open: true,
      //         type: ChatActionType.CREATE_ORDER,
      //         customerId,
      //         entityId: (
      //           envelope?.message?.data as OrderMessage
      //         )?.orderId?.toString(),
      //       })
      //     );
      //   } else {
      dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.VIEW_ORDER,
          customerId,
          entityId: (
            envelope?.message?.data as OrderMessage
          )?.orderId?.toString(),
        })
      );
    }
    // }
  }, [fetchOrderAPIResponse]);

  return (
    <>
      <Conversation
        onOpenDetails={onOpenDetails}
        navigateToIssueThread={navigateToIssueThread}
        isBackShow={isBackShow}
        headerRightSection={
          type === ChannelTypeEnum.ISSUETHREAD ? (
            <div style={{ display: 'flex' }}>
              {issueStatus !== IssueStatus.CLOSED ? (
                <div className="conversation-pn-header-right-action-button">
                  <span
                    className="button-text"
                    onClick={onUpdateThread}
                    style={theme.fontConfig.regular}
                  >
                    {updateThreadResponse?.isLoading
                      ? 'Please wait...'
                      : 'Mark as Resolved'}
                  </span>
                </div>
              ) : (
                <div className="conversation-pn-header-right-action-button2">
                  <span
                    className="button-text"
                    onClick={onUpdateThread}
                    style={theme.fontConfig.regular}
                  >
                    {updateThreadResponse?.isLoading
                      ? 'Please wait...'
                      : 'Reopen Issue'}
                  </span>
                </div>
              )}

              <button
                type="button"
                style={{
                  width: '189px',
                  height: '32px',
                  padding: '6px 12px',
                  color: '#EBF6FD',
                  borderRadius: 4,
                  marginLeft: 8,
                  background: assignTeamPop ? '#EBF6FD' : 'none',
                  border: '1px solid #32A7E8',
                  display: 'flex',
                  justifyContent: 'center',
                  alignContent: 'center',
                  gap: 4,
                }}
                onClick={() => {
                  setAssignTeamPop(!assignTeamPop);
                }}
              >
                <span style={{ color: '#32A7E8', fontSize: 14 }}>
                  Assign Team Member
                </span>
                <img
                  src={SHARED_SVGS?.BlueArrowDown}
                  alt=""
                  width={20}
                  height={20}
                  style={{ paddingLeft: '2.5px' }}
                />
              </button>

              {assignTeamPop && (
                <div
                  style={{
                    width: '361px',
                    height: '483px',
                    padding: 16,
                    gap: 12,
                    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                    background: '#FFFFFF',
                    position: 'fixed',
                    top: '70px',

                    right: '20px',
                    borderRadius: '8px',

                    zIndex: 1000,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'Segoe-UI',
                        fontWeight: 600,
                        fontSize: '12px',
                        lineHeight: '12px',
                        color: '#000000',
                      }}
                    >
                      Assign team member to issue
                    </div>
                    <p
                      style={{
                        fontFamily: 'Segoe-UI',
                        fontWeight: 400,
                        fontSize: 12,
                        marginTop: 10,
                      }}
                    >
                      Assigned team member will have access to respond and solve
                      the issue
                    </p>
                    <HeaderAssignTeamMember />
                  </div>
                </div>
              )}

              {/* <CustomPopUp
                popupRef={popupRef}
                open={assignTeamPop}
                onOpen={() => setAssignTeamPop(true)}
                onClose={() => setAssignTeamPop(false)}
                icon={
                  <button
                    type="button"
                    style={{
                      width: '189px',
                      height: '32px',
                      padding: '6px 12px',
                      color: '#32A7E8',
                      background: '#EBF6FD',
                      borderRadius: 4,
                      marginLeft: 8,
                      border: '1px solid',
                      display: 'flex',
                      justifyContent: 'center',
                      alignContent: 'center',
                      gap: 4,
                    }}
                    onClick={() => {}}
                  >
                    <span>Assign Team Member</span>
                    <img src={SHARED_SVGS?.BlueArrowDown} alt="" />
                  </button>
                }
                content={
                  <div
                    style={{
                      width: '361px',
                      height: '380px',
                      padding: 16,
                      gap: 12,
                      boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                      background: '#FFFFFF',
                    }}
                  >
                    <div>
                      <span>Assign team member</span>
                      <HeaderAssignTeamMember />
                    </div>
                  </div>
                }
                event={'hover'}
              /> */}
            </div>
          ) : type === ChannelTypeEnum.CUSTOMERTHREAD ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              {loggedInUser !== 'distributor' && (
                <Tooltip title="Cart">
                  <div
                    className="conversation-view-cart-container"
                    onClick={() => {
                      onCartOpen();
                    }}
                  >
                    <CustomSvg
                      svg={ChatSVGS.CartIcon}
                      colors={{
                        fill: '#3E3C3C',
                      }}
                    />
                    <div
                      className="conversation-view-cart-bubble"
                      style={{ backgroundColor: colors.vividSkyBlue.color }}
                    >
                      <span
                        className="conversation-view-cart-count"
                        style={{
                          color: cartButtonStyle.textColor,
                        }}
                      >
                        {response?.isLoading
                          ? '...'
                          : cartCount > 999
                          ? '999+'
                          : cartCount}
                      </span>
                    </div>
                  </div>
                </Tooltip>
              )}

              <AssignTeamMemberDropDown />
              <Tooltip title="Activities">
                <div
                  style={{
                    backgroundColor: isActiveActivities
                      ? '#E8F4FA'
                      : 'transparent',
                    borderColor: isActiveActivities ? '#32A7E8' : 'transparent',
                  }}
                  className="conversation-icon-hover-view"
                  onClick={() => {
                    if (isActiveActivities) {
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
                    } else {
                      dispatch(
                        updateChatActionDrawer({
                          open: true,
                          type: ChatActionType.DETAILS,
                          subType: SelectedTabEnum.ACTIVITIES,
                          entityId: null,
                          tab: 1,
                        })
                      );
                    }
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.Notification}
                    colors={{
                      fill: isActiveActivities ? '#33A7E8' : '#808285',
                    }}
                  />
                  {unreadIssuesCount > 0 && (
                    <div
                      className="conversation-view-unread-dot comms-font-size-mini"
                      style={theme.fontConfig.regular}
                    >
                      {unreadIssuesCount}
                    </div>
                  )}
                </div>
              </Tooltip>
              {loggedInUser === 'principal' && optedOut && (
                <Tooltip title="Share">
                  <div
                    className="conversation-icon-hover-view"
                    onClick={() => {
                      setShowOptInModal(true);
                    }}
                  >
                    <img
                      src={ChatSVGS.Share}
                      className="conversation-header-share-icon"
                      alt=""
                    />
                  </div>
                </Tooltip>
              )}
            </div>
          ) : null
        }
        handleUploadMedia={handleUploadMedia}
        onCustomerLocked={onCustomerLocked}
      />
      <ChatActionDrawer />
      <ForwardMessage
        openModal={action === 'forward'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <AddThreadMembers
        open={loggedInUser !== 'distributor' && action === 'issue'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <WarningModal
        open={action in MODAL_CONTENT}
        heading={MODAL_CONTENT[action]?.heading}
        content={MODAL_CONTENT[action]?.content}
        cancelButton={{
          text: 'Cancel',
          onPress: onCloseModal,
        }}
        primaryButton={{
          text: MODAL_CONTENT[action]?.buttonText,
          onPress: MODAL_CONTENT[action]?.onPress,
        }}
        onClose={onCloseModal}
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
      <OptInModal
        open={showOptInModal}
        onClickClose={() => setShowOptInModal(false)}
      />
    </>
  );
};
