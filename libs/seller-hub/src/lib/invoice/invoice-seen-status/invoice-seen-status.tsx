import React, { useMemo } from 'react';
import { MessageStatus } from '../../constants/enum';
import { SVGS } from '../../assets';
import './invoice-seen-status.scss';
import { Text, View } from '../../common';

export const InvoiceSeenStatus: React.FC<{
  messageStatus: MessageStatus | null;
}> = ({ messageStatus }) => {
  const statusDetails = useMemo(() => {
    switch (messageStatus) {
      case MessageStatus.MESSAGE_DELIVERED:
        return {
          img: SVGS.Delivered,
          text: 'Delivered',
          classSuffix: 'delivered',
        };
      case MessageStatus.MESSAGE_SEEN:
        return {
          img: SVGS.Seen,
          text: 'Seen',
          classSuffix: 'seen',
        };
      case MessageStatus.MESSAGE_SENT:
        return {
          img: SVGS.Sent,
          text: 'Sent',
          classSuffix: 'sent',
        };
      default:
        return {
          text: '-',
          classSuffix: 'default',
        };
    }
  }, [messageStatus]);

  return (
    <View className="invoice-seen-status">
      {statusDetails?.img && (
        <img src={statusDetails.img} alt={statusDetails.text} />
      )}
      <Text
        className={`invoice-seen-status-text-${statusDetails.classSuffix} font-semibold`}
      >
        {statusDetails.text}
      </Text>
    </View>
  );
};
