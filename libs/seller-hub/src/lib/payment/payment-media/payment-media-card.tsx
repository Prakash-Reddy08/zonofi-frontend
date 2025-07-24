import React from 'react';
import './payment-media-card.scss';
import { View, Text, TouchableOpacity, SVGS } from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import { MediaItem } from '@zonofi/zono-money-store';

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
      <View>
        <Text className="payment-detail-header font-semibold">
          {'UPLOAD PAYMENT RECEIPT'}
        </Text>
        <Text className="payment-detail-sub-header font-regular">
          {'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'}
        </Text>
      </View>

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
