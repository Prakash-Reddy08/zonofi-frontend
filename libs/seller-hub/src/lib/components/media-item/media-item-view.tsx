import React from 'react';
import './media-item-view.scss';
import { View, Text, TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import { FileUploadOutput } from '@zonofi/common/types/interface';

interface MediaItemViewProps {
  media: FileUploadOutput;
  onThreeDotPress?: (media: FileUploadOutput) => void;
  className?: string;
  leftIcon?: string;
  onMediaPress?: (media: FileUploadOutput) => void;
  isDisable?: boolean;
}

export const MediaItemView: React.FC<MediaItemViewProps> = ({
  media,
  onThreeDotPress,
  className = '',
  leftIcon = SVGS.CheckGreen,
  onMediaPress,
  isDisable = false,
}) => {
  return (
    <TouchableOpacity
      key={media.lastModified}
      className={`media-main-view ${className}`}
      onPress={() => onMediaPress?.(media)}
      disabled={isDisable}
    >
      <View className="media-main-view--left">
        <img src={leftIcon} alt="check icon" />
        <Text className="media-main-view--text font-regular">{media.name}</Text>
      </View>
      <TouchableOpacity
        className="media-main-view--dot"
        onPress={() => onThreeDotPress?.(media)}
      >
        <img src={SVGS.ThreeDot} alt="menu" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
