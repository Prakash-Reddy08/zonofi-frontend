import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider, Text } from '../common';

interface CampaignHighlightOptionModalProps {
  highlightedMessageOptionData: { id: number; label: string; value: string }[];
  onHighlightedOptionUpdate: (item: {
    id: number;
    label: string;
    value: string;
  }) => void;
}
export const CampaignHighlightOptionModal: React.FC<
  CampaignHighlightOptionModalProps
> = ({ highlightedMessageOptionData, onHighlightedOptionUpdate }) => {
  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.posTop0,
        globalStyles.posLeft0,
        globalStyles.posRight0,
        globalStyles.posBottom0,
        globalStyles.alCentJcCenter,
      ]}
    >
      <View
        style={[
          globalStyles.borderRd5,
          {
            backgroundColor: colors['lightTheme'].white,
            elevation: 2,
          },
        ]}
      >
        {highlightedMessageOptionData.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => onHighlightedOptionUpdate(item)}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.pH16,
                globalStyles.pV12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item.label}
            </Text>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
