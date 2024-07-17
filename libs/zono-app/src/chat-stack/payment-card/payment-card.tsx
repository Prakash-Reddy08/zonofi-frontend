import React, { useMemo, useState } from 'react';
import {
  BotMessage,
  ChatActionType,
  MessageAction,
  PaymentMessage,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspace,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _, { camelCase, startCase } from 'lodash';
import { usePubNub } from 'pubnub-react';
import {
  MessageCard,
  usePublishMessage,
  ModalMode,
  WarningModalData,
  displayDateTime,
} from '@zonofi/pubnub-common';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { ForwardMessageView } from '../forward-message';
import { ImageWithAlt, WarningModal } from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { titleTruncate } from '@zonofi/common';

interface PaymentRequestCardProps {
  isOwn: boolean;
  data: PaymentMessage;
  media?: string;
  messageId: string;
  messageTimetoken: string;
  actions?: MessageAction;
  isForwarded?: boolean;
  onZoomImage: (url: string) => void;
  onLongPress?: () => void;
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
  isForwarded,
  onZoomImage,
  onLongPress,
}) => {
  const pubnub = usePubNub();
  const warningRef = React.useRef<BottomSheetModal>();

  const { publishBotMessage } = usePublishMessage();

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

  const workspace = useAppSelector(getWorkspace);

  const sellerName = useMemo(() => {
    return workspace.spaceName;
  }, [workspace]);

  const modalData = useMemo(() => WarningModalData[modalMode], [modalMode]);
  const loadingButton: Record<string, boolean> = {};

  //actions
  const onButtonClick = (buttonId: string) => {
    switch (buttonId) {
      case 'confirmPayment':
        setModalMode('confirm');
        warningRef.current?.present();
        break;
      case 'rejectPayment':
        setModalMode('reject');
        warningRef.current?.present();
        break;
      case 'reviewInvoice':
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.REVIEW_PAYMENT_INVOICE,
            suggestions: data?.invoice?.map(({ id }) => id) || [],
            customerId: customerId || '',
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
      intent: 'payment',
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
    warningRef.current?.close();
  };

  const onImageZoomHander = () => {
    if (variant === 'sendPaymentRequest') {
      onZoomImage(cardData?.image);
    }
  };

  const cardData = MessageCard(data, media)[variant];

  const imageDimension = {
    height: ACTUAL_HEIGHT * (variant === 'sendPaymentRequest' ? 0.7 : 0.14),
    width: ACTUAL_WIDTH * 0.6,
  };

  return cardData ? (
    <>
      <View
        style={[
          styles.msg,
          globalStyles.flex1,
          styles.card,
          isOwn && styles.cardIsOwn,
          globalStyles.topBorderR12,
        ]}
      >
        {isForwarded && <ForwardMessageView />}
        {cardData?.header && (
          <View
            style={[
              { backgroundColor: colors['lightTheme'].lynxBlue },
              globalStyles.p4,
              globalStyles.topBorderR12,
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].white },
              ]}
            >
              {cardData?.header}
            </Text>
          </View>
        )}
        <Pressable
          onLongPress={onLongPress}
          onPress={onImageZoomHander}
          pointerEvents="box-none"
        >
          <ImageWithAlt
            source={{ uri: cardData?.image }}
            style={[
              imageDimension,
              !cardData?.header && globalStyles.borderRdTop16,
              variant === 'sendPaymentRequest' && {
                height: ACTUAL_HEIGHT * 0.7,
              },
            ]}
            alt={startCase(camelCase(variant))}
          />
        </Pressable>
        <View style={[styles.content, globalStyles.gap8]}>
          <Text
            style={[
              styles.headerText,
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`🏠 ${sellerName}`}
          </Text>
          <View style={styles.dashedLine} />
          {cardData?.subHeading && (
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {cardData?.subHeading}
            </Text>
          )}
          {cardData?.title && (
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {cardData?.title}
            </Text>
          )}
          {(cardData?.content || [])?.length > 0 && (
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {cardData?.content?.[0]}
              <Text style={[globalStyles.ttHovesDemiBold14]}>
                {cardData?.content?.[1]}
              </Text>
            </Text>
          )}
          {cardData?.data &&
            cardData.data.map(({ key, value, truncate }, index) => (
              <View
                key={index}
                style={[globalStyles.flexRow, globalStyles.flexWrap]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {key}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    {
                      color: colors['lightTheme'].black,
                      overflow: 'hidden',
                    },
                  ]}
                >
                  {truncate ? titleTruncate(value, 15) : value}
                </Text>
              </View>
            ))}
          {Boolean(cardData?.content?.[2]) && (
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {cardData?.content?.[2]}
            </Text>
          )}
          {data?.note && (
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              Note: {data?.note}
            </Text>
          )}
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              globalStyles.mB4,
              {
                color: colors['lightTheme'].chat[isOwn ? 'right' : 'left'].time,
              },
            ]}
          >
            {displayDateTime(messageTimetoken || '0', 'time')}
          </Text>
        </View>
        {cardData?.buttons?.length !== 0 && (
          <View style={styles.buttonContainer}>
            {cardData?.buttons
              ?.filter((item) => item.condition)
              ?.map(
                (
                  { id, text, color = colors['lightTheme'].lynxBlue },
                  index
                ) => {
                  const isLoading = loadingButton[id];
                  const disabled =
                    isLoading || Object.keys(actions).includes(id);
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.button,
                        globalStyles.pV8,
                        globalStyles.alignItemsCenter,
                      ]}
                      onPress={() => onButtonClick(id)}
                      disabled={disabled}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: disabled
                              ? colors['lightTheme'].textSecondary
                              : color,
                          },
                        ]}
                      >
                        {isLoading ? 'Please Wait...' : text}
                      </Text>
                    </TouchableOpacity>
                  );
                }
              )}
          </View>
        )}
      </View>
      <WarningModal
        ref={warningRef}
        content={WarningModalData[modalMode].content}
        primaryButtonOnPress={onModalAction}
        cancelButtonOnPress={() => warningRef.current?.close()}
        primaryButtonText={WarningModalData[modalMode].heading}
      />
    </>
  ) : null;
};

const styles = StyleSheet.create({
  msg: {
    maxWidth: ACTUAL_WIDTH * 0.6,
  },
  replyContainer: {
    maxWidth: ACTUAL_WIDTH * 0.6,
  },
  replyView: {
    // Add styles for reply view
  },
  replyText: {
    // Add styles for reply view
  },
  dashedLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#6b6c6d',
    marginVertical: 2,
  },
  card: {
    borderRadius: 12,
    backgroundColor: 'white',
    color: '#1d1d22',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 1,
  },
  cardIsOwn: {
    backgroundColor: colors['lightTheme'].cerulean,
  },
  content: {
    paddingHorizontal: 12,
  },
  headerText: {
    // Add styles for header text
  },
  buttonContainer: {
    flexDirection: 'column',
  },
  button: {
    borderTopWidth: 1,
    borderColor: '#dfe0e0',
  },
  noteContainer: {
    marginTop: 4,
    padding: 16,
  },
  noteText: {
    fontStyle: 'italic',
    fontSize: 14,
    letterSpacing: -0.14,
  },
});
