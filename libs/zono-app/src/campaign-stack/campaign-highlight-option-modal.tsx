import React, { useRef } from 'react';
import { Modal, TouchableOpacity, View, Pressable, } from 'react-native';
import { AnimatedTextInput, Divider, Text } from '../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { AnimatedTextInputRef } from '../types';

interface CampaignHighlightOptionModalProps {
  highlightedMessageOptionData: { id: number; label: string; value: string }[];
  onHighlightedOptionUpdate: (item: {
    id: number;
    label: string;
    value: string;
  }) => void;
  modalVisible: boolean;
  onRequestClose: () => void;
  modalType?: number;
  onCustomMessageChange?: (text: string) => void;
}

export const CampaignHighlightOptionModal: React.FC<
  CampaignHighlightOptionModalProps
> = ({
  highlightedMessageOptionData,
  onHighlightedOptionUpdate,
  modalVisible,
  onRequestClose,
  modalType = 1,
  onCustomMessageChange,
}) => {
  const inputRef = useRef<AnimatedTextInputRef | null>(null);

  return (
    <Modal
      transparent={true}
      visible={modalVisible}
      animationType="fade"
      onRequestClose={onRequestClose}
    >
      <Pressable
        style={[
          { height: ACTUAL_HEIGHT },
          modalType === 1 && globalStyles.alCentJcCenter,
        ]}
        onPress={onRequestClose}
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
          {modalType === 1 ? (
            highlightedMessageOptionData.map((item, index) => (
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
                {index < highlightedMessageOptionData.length - 1 && (
                  <Divider
                    style={{
                      backgroundColor: colors['lightTheme'].cloudedPearl,
                    }}
                  />
                )}
              </TouchableOpacity>
            ))
          ) : (
            <View style={[globalStyles.p16, { width: ACTUAL_WIDTH }]}>
              <AnimatedTextInput
                ref={inputRef}
                value={''}
                label={` Custom Message * `}
                onChangeText={onCustomMessageChange}
                textInputheight={47}
                containerStyle={[
                  globalStyles.width100,
                  globalStyles.alignSelfCenter,
                  globalStyles.height47,
                ]}
                labelText={globalStyles.ttHovesMedium14.fontFamily}
                bordercolor={colors['lightTheme'].textSecondary}
                labeltextColor={colors['lightTheme'].textSecondary}
                textFontStyle={globalStyles.ttHovesMedium16}
                autofocus
              />
            </View>
          )}
        </View>
      </Pressable>
    </Modal>
  );
};
