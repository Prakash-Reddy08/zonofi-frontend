import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../text';
import {
  ChatActions,
  ChatSVGS,
  chatStyles,
  useGetChatActions,
} from '../../common';
import { colors } from '@zonofi/common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { useGetMediaActions } from '../hooks/use-get-media-actions';

interface ChatActionMenuProps {
  onClose: () => void;
}

const ITEM_WIDTH = 75;

export const ChatActionsMenu: React.FC<ChatActionMenuProps> = ({ onClose }) => {
  const ITEM_PER_LINE = Math.ceil(ACTUAL_WIDTH / ITEM_WIDTH);
  const onUploadDoc = (res) => {
    console.log('upload doc => ', res);
  };
  const onUploadPic = (res) => {
    console.log('upload pic => ', res);
  };
  // const actionEvents: Partial<Record<ChatActions, () => void>> = {
  //   image: onGalleryOpen,
  //   camera: onCameraOpen,
  //   file: onDocumentOpen,
  // };

  const actionEvents: Partial<Record<ChatActions, () => void>> = {};

  const chatActions = useGetChatActions({ actionEvents });

  const sendActions = chatActions
    .filter(({ title }) => title.includes('Send'))
    .map((x) => ({ ...x, title: x.title.slice(5) }));

  const otherActions = chatActions.filter(
    ({ title }) => !title.includes('Send')
  );

  const actions = [...otherActions, ...sendActions];

  return (
    <View style={styles.container}>
      <View style={styles.optionContainer}>
        {actions.map((item) => (
          <OptionButton
            key={item.title}
            {...item}
            onPress={() => {
              item.onPress();
              onClose();
            }}
          />
        ))}
        {Array.from({
          length: ITEM_PER_LINE - (actions.length % ITEM_PER_LINE),
        }).map((_) => (
          <View />
        ))}
      </View>
      {/* <Text style={[chatStyles.fontSemiBold12Secondary, styles.sendText]}>
        SEND
      </Text>
      <View style={styles.optionContainer}>
        {sendActions.map((item) => (
          <OptionButton
            key={item.title}
            {...item}
            onPress={() => {
              item.onPress();
              onClose();
            }}
          />
        ))}
        {Array.from({
          length: ITEM_PER_LINE - (sendActions.length % ITEM_PER_LINE),
        }).map((_) => (
          <View />
        ))}
      </View> */}
    </View>
  );
};

interface OptionButtonProps {
  icon: string;
  title: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
}

const OptionButton: React.FC<OptionButtonProps> = ({
  icon,
  title,
  onPress,
  color,
  disabled = false,
}) => {
  const Icon = ChatSVGS[icon];

  return (
    <View
      style={[conversationStyles.flexColumnAlCenter, { width: ITEM_WIDTH }]}
    >
      <TouchableOpacity
        disabled={disabled}
        onPress={onPress}
        style={[
          styles.optionButton,
          { backgroundColor: color, opacity: disabled ? 0.5 : 1 },
        ]}
      >
        <Icon color={colors.davysGrey} height={25} width={25} />
      </TouchableOpacity>
      <Text style={[chatStyles.fontRegular14Primary, styles.buttonText]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    padding: 16,
    justifyContent: 'space-between',
  },
  optionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  buttonText: {
    paddingVertical: 8,
    textAlign: 'center',
  },
  sendText: { letterSpacing: 1.2, paddingHorizontal: 24 },
});
