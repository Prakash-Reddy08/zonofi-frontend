import React from 'react';
import { Modal, TouchableOpacity, View, Pressable } from 'react-native';
import { Divider, Text } from '../common';
import { ACTUAL_HEIGHT } from '../constants';
import { colors, globalStyles } from '../styles';
import { camelCase, startCase } from 'lodash';

interface CampaignHighlightOptionModalProps {
  highlightedMessageOptionData: { id: number; label: string; value: string }[];
  onHighlightedOptionUpdate: (item: {
    id: number;
    label: string;
    value: string;
  }) => void;
  modalVisible: boolean;
  onRequestClose: () => void;
}

// Utility function to custom format label
const formatLabel = (label: string) => {
  if (label === 'seller_waba_number_wa.me_link') {
    return 'Seller Waba Number Wa.me Link';
  }
  return startCase(camelCase(label));
};

export const CampaignHighlightOptionModal: React.FC<
  CampaignHighlightOptionModalProps
> = ({
  highlightedMessageOptionData,
  onHighlightedOptionUpdate,
  modalVisible,
  onRequestClose,
}) => {
  return (
    <Modal
      transparent={true}
      visible={modalVisible}
      animationType="fade"
      onRequestClose={onRequestClose}
    >
      <Pressable
        style={[{ height: ACTUAL_HEIGHT }, globalStyles.alCentJcCenter]}
        onPress={onRequestClose}
      >
        <View
          style={[
            globalStyles.borderRd5,
            globalStyles.shadowEffect,
            {
              backgroundColor: colors['lightTheme'].white,
              shadowOffset: {
                width: 2,
                height: 5,
              },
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
                {formatLabel(item.label)}
              </Text>
              {index < highlightedMessageOptionData.length - 1 && (
                <Divider
                  style={{
                    backgroundColor: colors['lightTheme'].cloudedPearl,
                  }}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
};
