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
              globalStyles.alCentJcCenter,
              globalStyles.borderRd4,
              globalStyles.borderWidth2,
              {
                borderColor: isSelected
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].mistGray,
              },
            ]}
          >
            <Image
              source={{ uri: item?.url }}
              style={[
                globalStyles.borderRd3,
                globalStyles.width55,
                globalStyles.height53,
              ]}
            />
          </View>
        );
      case MediaReferenceType.DOC:
        return (
          <View
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd4,
              globalStyles.borderWidth2,
              globalStyles.WH56,
              {
                backgroundColor: colors['lightTheme'].whiteSmoke,
                borderColor: isSelected
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].mistGray,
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
              globalStyles.borderWidth2,
              globalStyles.WH56,
              {
                backgroundColor: colors['lightTheme'].whiteSmoke,
                borderColor: isSelected
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].mistGray,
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
