import React from 'react';
import './payment-media-card.scss';
import { isEmpty } from 'lodash';
import { MediaItem } from '@zonofi/zono-money-store';
import { View, Text, TouchableOpacity } from '../../common';
import { PaymentHeaderCard } from '../payment-header';
import { SVGS } from '../../assets';

interface PaymentMediaCardProps {
  mediaFile: MediaItem[];
  onThreeDotPress?: (media: MediaItem) => void;
}

export const PaymentMediaCard: React.FC<PaymentMediaCardProps> = ({
  mediaFile,
  onThreeDotPress,
}) => {
  if (isEmpty(mediaFile)) return null;

  return (
    <View>
      <PaymentHeaderCard
        title={'UPLOAD PAYMENT RECEIPT'}
        subtitle={
          'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'
        }
      />

      <View className="payment-details-media-container">
        {mediaFile?.map((media) => (
          <View key={media.id} className="media-main-view">
            <View className="media-main-view--left">
              <img src={SVGS.CheckGreen} />
              <Text className="media-main-view--text font-regular">
                {media.name}
              </Text>
            </View>
            <TouchableOpacity
              className="media-main-view--dot"
              onPress={() => onThreeDotPress?.(media)}
            >
              <img src={SVGS.ThreeDot} />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};
