import React from 'react';
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { MoreOptionToolTipItem } from '../types';
import { Divider } from 'react-native-paper';
import { Text } from './text';
import { isIos } from '@zonofi/common';

interface Props {
  showToolTip: boolean;
  onClose: () => void;
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
  tooltipItems: MoreOptionToolTipItem[];
}

export const MoreOptionTootlip: React.FC<Props> = ({
  showToolTip,
  onClose,
  top = isIos() ? 110 : 60,
  left,
  right = 10,
  tooltipItems,
}) => {
  return (
    <Modal
      transparent={true}
      visible={showToolTip}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onClose}>
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.pV10,
            globalStyles.posAbsolute,
            globalStyles.shadowEffect,
            {
              backgroundColor: colors['lightTheme'].white,
              top: top,
              right: right,
              maxWidth: ACTUAL_WIDTH * 0.8,
              borderWidth: 1.5,
              borderColor: colors['lightTheme'].chineseWhite,
            },
          ]}
        >
          <FlatList
            directionalLockEnabled={true}
            data={tooltipItems}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  style={[
                    globalStyles.flex1,
                    globalStyles.flexRowAlCenter,
                    globalStyles.pL16,
                    globalStyles.pR20,
                  ]}
                  onPress={item?.onPress}
                >
                  <View style={[globalStyles.gap4]}>
                    {!!item?.extraText && (
                      <Text
                        style={[
                          item?.extraTextStyle,
                          globalStyles.ttHovesRegular10,
                          { color: colors['lightTheme'].primaryTextBlack },
                        ]}
                      >
                        {item.extraText}
                      </Text>
                    )}
                    <View
                      style={[globalStyles.flexRowAlCenter, item?.viewStyle]}
                    >
                      {item.icon}
                      <Text
                        style={[
                          globalStyles.mL14,
                          globalStyles.ttHovesMedium16,
                          { color: colors['lightTheme'].primaryTextBlack },
                        ]}
                      >
                        {item.text}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
            keyExtractor={(_, index) => index.toString()}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider, globalStyles.mV8]} />
            )}
            scrollEnabled={false}
          />
        </View>
      </Pressable>
    </Modal>
  );
};
