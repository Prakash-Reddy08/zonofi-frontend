import React, { useMemo, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import {
  InvoiceMessage,
  MessageAction,
  MessageType,
  OrderMessage,
  OrderStatusEnum,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspace,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import {
  MessageCard,
  displayDateTime,
  getOrderCardVariant,
} from '@zonofi/pubnub-common';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { ACTUAL_WIDTH } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { ForwardMessageView } from '../forward-message';
import { InviteUserType } from '../../types';

interface OrderCardProps {
  data: string | OrderMessage | InvoiceMessage;
  type?: MessageType;
  isOwn: boolean;
  text?: string;
  actions?: MessageAction;
  isReply?: boolean;
  latestTimeToken: string;
  isForwarded?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  type,
  isOwn,
  actions = {},
  isReply = false,
  latestTimeToken,
  isForwarded,
}) => {
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;
  const navigation = useNavigation();
  const variant = useMemo(() => {
    if (!_.isUndefined(type)) return type;
    if (order?.isModified && order?.status === OrderStatusEnum.ADDING_ITEMS)
      return 'modified';
    return getOrderCardVariant(order?.status || '');
  }, [order, type]);

  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  const { sellerWorkspaceId: sId, customerId, channelName } = channel || {};
  const workspace = useAppSelector(getWorkspace);

  const sellerName = useMemo(() => {
    return workspace.spaceName;
  }, [workspace]);

  const cardData = MessageCard(data)[variant];
  const [loadingButton, setLoadingButton] = useState<Record<string, boolean>>(
    {}
  );

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: customerId,
        principalWorkspaceId: isNotDistributor ? workspace.id : sId,
        spaceName: isNotDistributor ? workspace.spaceName : channelName,
      })
    );
  };

  const onButtonClick = (buttonId: string) => {
    switch (buttonId) {
      case 'viewOrder': {
        onUpdateSelectedPrincipal();
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
          screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
          params: {
            orderId: order?.orderId,
            poFileId: order?.poFileId || order?.poNumber,
            importSource: order?.orderType,
          },
        });
        break;
      }
      case 'viewInvoice': {
        onUpdateSelectedPrincipal();
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
          params: { id: invoice?.invoiceId },
        });
        break;
      }
      case 'createInvoice':
        {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
            params: {
              customerId: customerId,
              orderId: order?.orderId,
              orderNumber: order?.refOrderNumber,
            },
          });
        }
        break;
      case 'downloadInvoice':
        break;
      default:
        break;
    }
  };

  return cardData ? (
    isReply ? (
      <View style={styles.replyContainer}>
        <View style={styles.replyView}>
          <SVGS.MsgImage />
          <Text
            style={[
              styles.replyText,
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {`🏠 ${sellerName}`}
          </Text>
        </View>
        <View style={styles.dashedLine} />
        <Text
          style={[
            styles.replyText,
            globalStyles.ttHovesDemiBold14,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {cardData?.title}
        </Text>
      </View>
    ) : (
      <View style={styles.msg}>
        <View
          style={[
            globalStyles.flex1,
            styles.card,
            isOwn && styles.cardIsOwn,
            globalStyles.gap4,
          ]}
        >
          {isForwarded && <ForwardMessageView />}
          {cardData?.image && (
            <Image
              source={{ uri: cardData.image }}
              style={[styles.image, globalStyles.topBorderR12]}
            />
          )}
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
            {cardData?.requirement && (
              <>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {Strings.YOUR_REQUIREMENT}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {cardData?.requirement}
                </Text>
              </>
            )}

            {cardData?.data && (
              <View style={[globalStyles.gap4]}>
                {cardData?.data?.map(({ key, value }, index) => (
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
                      {value}
                    </Text>
                  </View>
                ))}
              </View>
            )}
            {cardData?.data?.length > 0 && (
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.TEAM_X.replace('X', sellerName)}
              </Text>
            )}
          </View>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              globalStyles.mL16,
              {
                color: colors['lightTheme'].chat[isOwn ? 'right' : 'left'].time,
              },
            ]}
          >
            {displayDateTime(latestTimeToken || '0', 'time')}
          </Text>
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
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.button,
                          globalStyles.pV8,
                          globalStyles.alignItemsCenter,
                        ]}
                        onPress={() => onButtonClick(id)}
                        disabled={
                          isLoading || Object.keys(actions).includes(id)
                        }
                      >
                        <Text
                          style={[
                            globalStyles.ttHovesMedium16,
                            {
                              color: color,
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
        {variant === 'requirement' && (
          <View
            style={[
              styles.card,
              isOwn && styles.cardIsOwn,
              styles.noteContainer,
            ]}
          >
            <Text
              style={[styles.noteText, { color: colors['lightTheme'].black }]}
            >
              {
                '💥📄Note: Copy and send this message to get instant estimate.\n Order would be created after your confirmation.💥'
              }
            </Text>
          </View>
        )}
      </View>
    )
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
  image: {
    width: '100%',
    aspectRatio: 300 / 144,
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
