import React, { useMemo, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import {
  InvoiceMessage,
  MessageAction,
  MessageType,
  OrderMessage,
  OrderStatusEnum,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { OrderCardData, getOrderCardVariant } from '@zonofi/pubnub-common';
import { Strings } from '../../constants';

interface OrderCardProps {
  data: OrderMessage | InvoiceMessage;
  type?: MessageType;
  isOwn: boolean;
  text?: string;
  actions?: MessageAction;
  isReply?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  type,
  isOwn,
  actions = {},
  isReply = false,
}) => {
  const variant = useMemo(() => {
    if (!_.isUndefined(type)) return type;
    if (
      (data as OrderMessage)?.isModified &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    )
      return 'modified';
    return getOrderCardVariant(data?.status || '');
  }, [data, type]);
  const workspace = useAppSelector(getWorkspace);

  const sellerName = useMemo(() => {
    return workspace.spaceName;
  }, [workspace]);

  const cardData = OrderCardData(data)[variant];
  const [loadingButton, setLoadingButton] = useState('');

  const onButtonClick = (buttonId: string) => {
    switch (buttonId) {
      case 'viewOrder':
        break;
      case 'viewInvoice':
        break;
      case 'createInvoice':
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
          <Text style={[styles.replyText, globalStyles.ttHovesDemiBold12]}>
            {`🏠 ${sellerName}`}
          </Text>
        </View>
        <View style={styles.dashedLine} />
        <Text style={[styles.replyText, globalStyles.ttHovesDemiBold12]}>
          {cardData?.title}...
        </Text>
      </View>
    ) : (
      <View style={styles.msg}>
        <View style={[styles.card, isOwn && styles.cardIsOwn]}>
          {cardData?.image && (
            <Image source={{ uri: cardData.image }} style={styles.image} />
          )}
          <View style={styles.content}>
            <Text style={[styles.headerText, globalStyles.ttHovesDemiBold12]}>
              {`🏠 ${sellerName}`}
            </Text>
            <View style={styles.dashedLine} />
            {cardData?.title && (
              <Text style={[globalStyles.ttHovesDemiBold12]}>
                {cardData?.title}
              </Text>
            )}
            {cardData?.subHeading && (
              <Text style={[globalStyles.ttHovesDemiBold12]}>
                {cardData?.subHeading}
              </Text>
            )}
            {cardData?.data && (
              <View style={[globalStyles.gap2]}>
                {cardData?.data?.map(({ key, value }, index) => (
                  <View key={index} style={[globalStyles.flexRow]}>
                    <Text style={[globalStyles.ttHovesRegular12]}>{key}</Text>
                    <Text style={[globalStyles.ttHovesDemiBold12]}>
                      {value}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {cardData?.data?.length > 0 && (
              <Text style={[globalStyles.ttHovesRegular12]}>
                {Strings.TEAM_X.replace('X', sellerName)}
              </Text>
            )}
          </View>
          {cardData?.buttons?.length !== 0 && (
            <View style={styles.buttonContainer}>
              {cardData?.buttons?.map(
                (
                  { id, text, color = colors['lightTheme'].aliceBlue },
                  index
                ) => {
                  const isLoading = loadingButton === id;
                  return (
                    <Button
                      key={index}
                      style={[styles.button, { color }]}
                      onPress={() => onButtonClick(id)}
                      disabled={isLoading || Object.keys(actions).includes(id)}
                      loading={isLoading}
                      mode="text"
                    >
                      {isLoading ? 'Please Wait...' : text}
                    </Button>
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
            <Text style={styles.noteText}>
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
    maxWidth: 300,
    minWidth: 250,
  },
  replyContainer: {
    // Add styles for reply container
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
    borderWidth: 1,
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
    elevation: 3,
  },
  cardIsOwn: {
    backgroundColor: '#edf3fd',
  },
  image: {
    width: '100%',
    aspectRatio: 300 / 144,
  },
  content: {
    padding: 12,
  },
  headerText: {
    // Add styles for header text
  },
  buttonContainer: {
    flexDirection: 'column',
  },
  button: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderColor: '#dfe0e0',
    lineHeight: 1,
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
