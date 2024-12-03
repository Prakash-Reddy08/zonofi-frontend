import React from 'react';
import { Modal, Pressable, TouchableOpacity, View } from 'react-native';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';

interface MenuOption {
  text: string;
  icon: React.ReactNode;
  onPress: () => void;
}

interface CampaignMenuModalProps {
  menuOptionsOpen: boolean;
  onRequestClose: () => void;
  menuOptionsData: MenuOption[];
}

export const CampaignMenuModal: React.FC<CampaignMenuModalProps> = ({
  menuOptionsOpen,
  onRequestClose,
  menuOptionsData,
}) => {
  return (
    <Modal
      transparent={true}
      visible={menuOptionsOpen}
      animationType="fade"
      onRequestClose={onRequestClose}
    >
      <Pressable
        style={[
          {
            height: ACTUAL_HEIGHT,
          },
        ]}
        onPressOut={onRequestClose}
      >
        <View
          style={[
            globalStyles.borderRd16,
            globalStyles.pV4,
            globalStyles.shadowGrey90Effect,
            globalStyles.posAbsolute,
            {
              backgroundColor: colors['lightTheme'].white,
              top: 20,
              right: 20,
              maxWidth: ACTUAL_WIDTH * 0.8,
            },
          ]}
        >
          {menuOptionsData.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[globalStyles.flexRowAlCenter, globalStyles.p12]}
              onPress={item?.onPress}
            >
              {item?.icon}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL10,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {item?.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
};
