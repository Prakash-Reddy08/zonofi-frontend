import { ChatActionType, ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo, useState } from 'react';
import './payment-card.scss';
import {
  BotMessage,
  Media,
  MessageAction,
  PaymentMesssage,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspace,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ModalMode,
  PaymentCardData,
  WarningModalData,
} from './payment-card-data';
import _ from 'lodash';
import { Button } from '@mui/material';
import { WarningModal } from '@zonofi/comms-channels-stack';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface PaymentRequestCardProps {
  isOwn: boolean;
  data: PaymentMesssage;
  media?: string;
  messageId: string;
  messageTimetoken: string;
  actions?: MessageAction;
}

interface PaymentActionMessage extends BotMessage {
  paymentId: string;
}

export const PaymentCard: React.FC<PaymentRequestCardProps> = ({
  isOwn,
  data,
  media,
  messageId,
  messageTimetoken,
  actions = {},
}) => {
  const pubnub = usePubNub();
  const { publishBotMessage } = usePublishMessage(pubnub);

  const { theme } = useContext(ThemeContext);

  const variant = useMemo(
    () => _.camelCase(data?.status || ''),
    [data?.status]
  );
  const currentChannel = useAppSelector(getCurrentChannel);
  const { channelName, customerId } = currentChannel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const [modalMode, setModalMode] = useState<ModalMode>();
  const [warningModal, setWarningModal] = useState(false);

  const workspace = useAppSelector(getWorkspace);

  const loggedInUserType = useGetLoggedInUserType();

  const sellerName = useMemo(() => {
    if (loggedInUserType === 'principal' || loggedInUserType === 'cfa') {
      return workspace?.spaceName;
    }
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName;
    }
    return '';
  }, [loggedInUserType, workspace, selectedPrincipal]);

  const modalData = useMemo(() => WarningModalData[modalMode], [modalMode]);

  const onButtonClick = (buttonId: string) => {
    switch (buttonId) {
      case 'confirmPayment':
        setModalMode('confirm');
        setWarningModal(true);
        break;
      case 'rejectPayment':
        setModalMode('reject');
        setWarningModal(true);
        break;
      case 'reviewInvoice':
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.REVIEW_PAYMENT_INVOICE,
            suggestions: data?.invoice?.map(({ id }) => id) || [],
            customerId,
          })
        );
        break;
      default:
        break;
    }
  };

  const onModalAction = async () => {
    const botMsgData: PaymentActionMessage = {
      type: modalData?.actionType,
      conversation: { id: currentChannel?.customerId },
      channelId: currentChannel?.id,
      inviteId: currentChannel?.customerId,
      workspaceId: sellerWorkspaceId,
      text: modalData?.heading,
      paymentId: data?.paymentTransactionId,
    };
    const onSuccess = () => {
      pubnub.addMessageAction(
        {
          channel: currentChannel.id,
          messageTimetoken: messageTimetoken,
          action: {
            type: `${modalMode}Payment`,
            value: messageId,
          },
        },
        function (status, response) {
          console.log(status, response);
        }
      );
    };
    await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);
    setWarningModal(false);
  };

  const cardData = PaymentCardData(
    theme,
    channelName,
    data,
    media
    // media?.cUrl || media?.path || ''
  )[variant];

  return cardData ? (
    <div className={`payment-request ${isOwn ? 'payment-request__isOwn' : ''}`}>
      {cardData?.header && (
        <div
          className="card-header"
          style={{
            ...theme.fontConfig.semiBold,
            backgroundColor: theme.secondary,
          }}
        >
          {cardData?.header}
        </div>
      )}
      <div>
        <img src={cardData?.image} alt={variant} />
      </div>
      <div
        className="card-content"
        style={
          _.isUndefined(cardData?.buttons) || _.isEmpty(cardData?.buttons)
            ? { border: 'none' }
            : {}
        }
      >
        <span
          style={{ ...theme.fontConfig.semiBoldRegFW }}
          className="comms-font-size-medium"
        >
          {`🏠 ${sellerName}`}
        </span>
        <div className="dashed-line" />
        {cardData?.title && (
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.semiBoldRegFW}
          >
            {cardData?.title}
          </div>
        )}
        {cardData?.content}
        {cardData?.infoSection && (
          <div>
            {cardData?.infoSection?.map(({ key, value }, index) => (
              <div className="item comms-font-size-regular" key={index}>
                <span style={theme.fontConfig.regular}>{key}</span>
                <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
              </div>
            ))}
          </div>
        )}
        {cardData?.footerText && (
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            <br />
            {cardData?.footerText}
          </div>
        )}
      </div>
      {cardData?.buttons?.length !== 0 && (
        <div className="button-container">
          {cardData?.buttons?.map(
            ({ id, text, color = theme.secondary, isLoading }, index) => (
              <Button
                variant="text"
                key={index}
                style={{
                  ...theme.fontConfig.semiBold,
                  color,
                  borderBottomWidth:
                    index === cardData?.buttons?.length - 1 ? 0 : 1,
                  ...(Object.keys(actions).includes(id)
                    ? { color: theme.disabledButton.text }
                    : {}),
                }}
                onClick={() => onButtonClick(id)}
                className="comms-font-size-regular"
                disabled={isLoading || Object.keys(actions).includes(id)}
              >
                {isLoading ? 'Please Wait...' : text}
              </Button>
            )
          )}
        </div>
      )}
      <WarningModal
        open={warningModal}
        onClose={() => setWarningModal(false)}
        heading={modalData?.heading}
        content={modalData?.content}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal(false),
        }}
        primaryButton={{
          text: modalData?.heading,
          onPress: onModalAction,
        }}
        primaryButtonColors={['#C93532', '#C93532']}
      />
    </div>
  ) : null;
};
