import React from 'react';
import './media-item-view.scss';
import { MediaItem } from '@zonofi/zono-money-store';
import { View, Text, TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';

interface MediaItemViewProps {
  media: MediaItem;
  onThreeDotPress?: (media: MediaItem) => void;
  className?: string;
}

export const MediaItemView: React.FC<MediaItemViewProps> = ({
  media,
  onThreeDotPress,
  className = '',
}) => {
  return (
    <View key={media.id} className={`media-main-view ${className}`}>
      <View className="media-main-view--left">
        <img src={SVGS.CheckGreen} alt="check icon" />
        <Text className="media-main-view--text font-regular">{media.name}</Text>
      </View>
      <TouchableOpacity
        className="media-main-view--dot"
        onPress={() => onThreeDotPress?.(media)}
      >
        <img src={SVGS.ThreeDot} alt="menu" />
      </TouchableOpacity>
    </View>
  );
};
