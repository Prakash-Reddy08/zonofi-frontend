import React from 'react';
import { MessageEnvelope } from '@zonofi/common';
import {
  useGetMessageData,
  useGetTagActions,
  isOrderSubTag,
  isPaymentSubTag,
  isSupportSubTag,
  ChatSVGS,
} from '@zonofi/chats-common';
import { CustomSvg } from '@zonofi/shared';
import {
  dispatch,
  getCurrentChannel,
  GroupSubTypeEnum,
  updateChatActionDrawer,
  updateSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/common';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  ActionButtonOnMessage,
  ActionsOptionsPopover,
} from '../message-template';
import './bulk-action-footer.scss';

export interface BulkActionFooterProps {
  selectedCount: number;
  onClearSelection: () => void;
  firstSelectedEnvelope: MessageEnvelope | null;
  /** Combined text from all selected messages (for create order parsing). */
  combinedOrderText?: string;
  channelId: string;
  selectionLabel?: string;
}

const BulkActionFooterActions: React.FC<{
  firstSelectedEnvelope: MessageEnvelope;
  channelId: string;
  onClearSelection: () => void;
  combinedOrderText: string;
}> = ({
  firstSelectedEnvelope,
  channelId,
  onClearSelection,
  combinedOrderText,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const pathName = useLocation().pathname;
  const isGroupThread = pathName === ALL_ROUTES.THREAD_GROUPS_ROUTE.path;

  const messageData = useGetMessageData(firstSelectedEnvelope);

  const subTagValue = messageData?.subTagValue ?? undefined;
  const isOrderTag = isOrderSubTag(subTagValue || '');
  const isPaymentTag = isPaymentSubTag(subTagValue || '');
  const isSupportTag = isSupportSubTag(subTagValue || '');

  const hasTagActions =
    Boolean(messageData.messageTag?.tag) &&
    messageData.messageTag?.sub_tag !== 'null' &&
    Boolean(messageData.messageTag?.sub_tag) &&
    !isSupportTag;

  const tagActions = useGetTagActions({
    channelId: channelId || '',
    tagType: isOrderTag ? 'order' : isPaymentTag ? 'payment' : '',
    actionEvents: hasTagActions
      ? {
          createOrder: () => {
            dispatch(
              updateChatActionDrawer({
                open: isGroupThread
                  ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                    currentChannel?.customerId
                    ? true
                    : false
                  : true,
                openCustomerSelectionDrawer: isGroupThread
                  ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                    currentChannel?.customerId
                    ? false
                    : true
                  : false,
                type: ChatActionType.CREATE_ORDER,
                customerId: isGroupThread
                  ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                    currentChannel?.customerId
                    ? currentChannel?.customerId
                    : ''
                  : messageData.customerId,
                generateFileUrlPayload:
                  messageData.generateFileUrlPayload?.('image'),
                orderText:
                  combinedOrderText.trim() !== ''
                    ? combinedOrderText
                    : messageData.text,
              })
            );
            if (currentChannel?.channelSubType === GroupSubTypeEnum.CUST) {
              dispatch(
                updateSelectedCustomerDetails({
                  id: currentChannel?.customerId || '',
                  name: currentChannel?.customerName || '',
                })
              );
            }
            onClearSelection();
          },
          createCustomer: () => {
            dispatch(
              updateChatActionDrawer({
                open: true,
                type: ChatActionType.CREATE_CUSTOMER,
                messageText: firstSelectedEnvelope.message.text,
                generateFileUrlPayload:
                  messageData.generateFileUrlPayload?.('image'),
              })
            );
            onClearSelection();
          },
          dispatch: () => {
            dispatch(
              updateChatActionDrawer({
                open: true,
                type: ChatActionType.CREATE_DISPATCH_NOTES,
                customerId:
                  currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                    ? currentChannel?.customerId
                    : messageData.customerId,
                generateFileUrlPayload:
                  messageData.generateFileUrlPayload?.('image'),
                openCustomerSelectionDrawer: isGroupThread
                  ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                    currentChannel?.customerId
                    ? false
                    : true
                  : false,
              })
            );
            onClearSelection();
          },
          uploadPayment: () => {
            dispatch(
              updateChatActionDrawer({
                open: true,
                type: ChatActionType.UPLOAD_PAYMENT,
                customerId:
                  currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                    ? currentChannel?.customerId
                    : messageData.customerId,
                generateFileUrlPayload:
                  messageData.generateFileUrlPayload?.('image'),
                openCustomerSelectionDrawer: isGroupThread
                  ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                    currentChannel?.customerId
                    ? false
                    : true
                  : false,
              })
            );
            onClearSelection();
          },
        }
      : undefined,
  });

  const quick = hasTagActions ? tagActions.quick : [];
  const more = hasTagActions ? tagActions.more : [];

  return (
    <>
      {quick.map(({ icon, title, onPress }) => (
        <ActionButtonOnMessage
          key={title}
          icon={
            typeof (ChatSVGS as Record<string, unknown>)?.[icon] ===
            'string' ? (
              <img
                src={(ChatSVGS as Record<string, string>)?.[icon] || ''}
                style={{ width: 10, height: 10, marginRight: 4 }}
                alt=""
              />
            ) : (
              <CustomSvg
                svg={(ChatSVGS as Record<string, unknown>)[icon] as never}
                height={14}
                width={14}
                colors={{ fill: '#FFF' }}
              />
            )
          }
          text={title}
          onPress={onPress ?? (() => {})}
        />
      ))}
      {more.length > 0 && <ActionsOptionsPopover actions={more} />}
    </>
  );
};

export const BulkActionFooter: React.FC<BulkActionFooterProps> = ({
  selectedCount,
  onClearSelection,
  firstSelectedEnvelope,
  combinedOrderText = '',
  channelId,
  selectionLabel = 'Messages',
}) => {
  return (
    <div className="bulk-action-footer">
      <div className="bulk-action-footer__left">
        <span className="bulk-action-footer__count">
          {selectedCount} {selectionLabel} Selected
        </span>
        <button
          type="button"
          className="bulk-action-footer__clear"
          onClick={onClearSelection}
        >
          Clear Selection
        </button>
      </div>
      <div className="bulk-action-footer__right">
        {firstSelectedEnvelope ? (
          <BulkActionFooterActions
            firstSelectedEnvelope={firstSelectedEnvelope}
            channelId={channelId}
            onClearSelection={onClearSelection}
            combinedOrderText={combinedOrderText}
          />
        ) : null}
      </div>
    </div>
  );
};
