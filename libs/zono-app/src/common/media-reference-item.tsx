import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { colors, globalStyles } from '../styles';
import { OrderSourceFiles } from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { MediaReferenceType } from '../types';

interface MediaReferenceItemProps {
  item: OrderSourceFiles;
  onPress: () => void;
  isSelected?: boolean;
}

export const MediaReferenceItem: React.FC<MediaReferenceItemProps> = ({
  item,
  onPress,
  isSelected = false,
}) => {
  const renderMediaContent = () => {
    switch (item?.mediaType) {
      case MediaReferenceType.IMAGE:
        return (
          <View
            style={[
              globalStyles.flexRowAlCenterJcCenter,
              globalStyles.p2,
              globalStyles.borderRd4,
              isSelected && globalStyles.borderWidth2,
              {
                backgroundColor: colors['lightTheme'].mistGray,
                borderColor: isSelected ? '#000000' : undefined,
              },
            ]}
          >
            <Image
              source={{ uri: item?.url }}
              style={[globalStyles.borderRd4, globalStyles.WH44]}
              resizeMode="contain"
            />
          </View>
        );
      case MediaReferenceType.DOC:
        return (
          <View
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd4,
              globalStyles.p8,
              isSelected && globalStyles.borderWidth2,
              {
                backgroundColor: colors['lightTheme'].whiteSmoke,
                borderColor: isSelected ? '#000000' : undefined,
              },
            ]}
          >
            <SVGS.Document />
          </View>
        );
      default:
        return (
          <View
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd4,
              isSelected && globalStyles.borderWidth2,
              globalStyles.mediaReferencePadding,
              {
                backgroundColor: colors['lightTheme'].whiteSmoke,
                borderColor: isSelected ? '#000000' : undefined,
              },
            ]}
          >
            <SVGS.WhatsappOrder />
            <Text
              style={[
                globalStyles.ttHovesRegular8,
                globalStyles.mT6,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.WHATSAPP}
            </Text>
          </View>
        );
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[globalStyles.alCentJcCenter]}
      hitSlop={globalStyles.hitSlopStyle}
    >
      {renderMediaContent()}
    </TouchableOpacity>
  );
};
