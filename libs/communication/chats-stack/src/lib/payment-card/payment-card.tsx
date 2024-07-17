import { ThemeContext, WarningModal } from '@zonofi/shared';
import React, { useContext, useMemo, useState } from 'react';
import './payment-card.scss';
import {
  BotMessage,
  ChatActionType,
  PaymentMessage,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspace,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetLoggedInUserType,
  PaymentMesssageInvoice,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { Button } from '@mui/material';
import { usePubNub } from 'pubnub-react';
import {
  MessageCard,
  usePublishMessage,
  ModalMode,
  WarningModalData,
} from '@zonofi/pubnub-common';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { MessageAction } from '@zonofi/common';

interface PaymentRequestCardProps {
  isOwn: boolean;
  data: PaymentMessage;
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
  const { publishBotMessage } = usePublishMessage();

  const { theme } = useContext(ThemeContext);

  const variant = useMemo(
    () => _.camelCase(data?.status || ''),
    [data?.status]
  );
  const currentChannel = useAppSelector(getCurrentChannel);
  const { customerId = '', id } = currentChannel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const [modalMode, setModalMode] = useState<ModalMode>('confirm');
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
  const loadingButton: Record<string, boolean> = {};

  const getReviewInvoice = (data: PaymentMesssageInvoice[]) => {
    let docNumbers: string[] = [];
    if (_.isArray(data)) {
      data?.forEach((x) => {
        if (x?.isReminder) {
          const temp = x?.docNumber
            ?.replace(' ', '')
            ?.replace(' ', '')
            .split(',');
          docNumbers = [...docNumbers, ...temp];
        } else {
          docNumbers = [...docNumbers, x?.docNumber];
        }
      });
    }
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: ChatActionType.REVIEW_PAYMENT_INVOICE,
        suggestions: docNumbers,
        customerId: customerId || '',
      })
    );
  };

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
        getReviewInvoice(data?.invoice ?? []);
        break;
      default:
        break;
    }
  };

  const onModalAction = async () => {
    let intent = '';
    let type = '';
    console.log('I am  in modal', modalData);
    if (modalData?.actionType === 'confirm') {
      type = 'confirm';
      intent = 'payment';
    } else if (modalData?.actionType === 'reject') {
      type = 'reject';
      intent = 'payment';
    }
    const botMsgData: PaymentActionMessage = {
      type,
      intent,
      conversation: { id: customerId || '' },
      channelId: id,
      inviteId: customerId || '',
      workspaceId: sellerWorkspaceId,
      text: modalData?.heading,
      paymentId: data?.paymentTransactionId || '',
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

  const cardData = MessageCard(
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
        {cardData?.subHeading && (
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            {cardData?.subHeading}
          </div>
        )}
        {cardData?.title && (
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.semiBoldRegFW}
          >
            {cardData?.title}
          </div>
        )}
        {(cardData?.content || [])?.length > 0 && (
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.regular}
          >
            {cardData?.content?.[0]}
            <span style={theme.fontConfig.semiBoldRegFW}>
              {cardData?.content?.[1]}
            </span>
            .
          </div>
        )}
        {cardData?.data && (
          <div>
            {cardData?.data?.map(({ key, value, truncate }, index) => (
              <div className="item comms-font-size-medium" key={index}>
                <span style={theme.fontConfig.regular}>{key}</span>
                {truncate ? (
                  <CustomEllipsis
                    customClass="item comms-font-size-medium"
                    customTextStyle={theme.fontConfig.semiBoldRegFW}
                    maxLength={18}
                    content={value}
                  />
                ) : (
                  <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
                )}
              </div>
            ))}
          </div>
        )}
        <div
          className="text comms-font-size-medium"
          style={theme.fontConfig.regular}
        >
          {cardData?.content?.[2]}
        </div>
        {data?.note && (
          <div
            className="text comms-font-size-medium"
            style={{ ...theme.fontConfig.semiBoldRegFW, fontStyle: 'italic' }}
          >
            Note: {data?.note}
          </div>
        )}
        {variant !== 'sendPaymentRequest' && (
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            <br />
            Team {sellerName}
          </div>
        )}{' '}
      </div>
      {cardData?.buttons?.length !== 0 && (
        <div className="button-container">
          {cardData?.buttons
            ?.filter(({ condition }) => condition)
            ?.map(({ id, text, color = theme.secondary }, index) => {
              const isLoading = loadingButton[id];
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    ...theme.fontConfig.semiBold,
                    color,
                    borderBottomWidth:
                      index === (cardData?.buttons || [])?.length - 1 ? 0 : 1,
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
              );
            })}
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
};;
