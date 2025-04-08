import React, { forwardRef } from 'react';
import {
  chatStyles,
  ChatSVGS,
  EMOJI_LIST,
  getEmojiFromUnicode,
  getUnicodeFromEmoji,
  MessageActionProps,
  useManageReaction,
} from '@zonofi/chats-common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, conversationStyles } from '../styles';
import { colors } from '@zonofi/common';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Text } from '../text';
import EmojiPicker, { type EmojiType } from 'rn-emoji-keyboard';

interface MessageActionsNativeProps extends MessageActionProps {
  show: boolean;
  onClose: () => void;
  posY: number;
}

const ACTION_ITEM_HEIGHT = 32;
const MESSAGE_INPUT_HEIGHT = 80;
const YOffSetTop = 100;
const YOffSetBottom = 60;

export const MessageActions = forwardRef<
  BottomSheetModal,
  MessageActionsNativeProps
>(({ actions, posX, posY, variant, show, onClose, envelope }, ref) => {
  const snapPoints = React.useMemo(() => ['40%'], []);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const insets = useSafeAreaInsets();
  const VIEW_HEIGHT = ACTUAL_HEIGHT - insets.bottom - insets.top;
  const MENU_HEIGHT = ACTION_ITEM_HEIGHT * actions.length;

  const { handleReaction } = useManageReaction(envelope);

  const calculateTopPosition = () => {
    let positionY = posY;
    if (posY < YOffSetTop) {
      positionY = YOffSetTop;
    }

    if (
      posY + MENU_HEIGHT + YOffSetBottom >
      VIEW_HEIGHT - MESSAGE_INPUT_HEIGHT
    ) {
      positionY =
        VIEW_HEIGHT - (MENU_HEIGHT + MESSAGE_INPUT_HEIGHT + YOffSetBottom);
    }
    return positionY;
  };

  // return (
  //   <Modal
  //     transparent={true}
  //     visible={actions.length > 0 && show}
  //     onRequestClose={onClose}
  //   >
  //     <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onClose}>
  //       <View
  //         style={[
  //           styles.container,
  //           { top: calculateTopPosition() },
  //           variant === 'sender' ? { right: posX } : { left: posX },
  //         ]}
  //       >
  //         {actions.map((action, index) => (
  //           <ActionItem
  //             key={index}
  //             {...action}
  //             onPress={() => {
  //               action.onPress();
  //               onClose();
  //             }}
  //           />
  //         ))}
  //       </View>
  //     </Pressable>
  //   </Modal>
  // );

  const blurBackdrop = React.useCallback(
    () => (
      <TouchableOpacity
        style={StyleSheet.absoluteFill}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            { backgroundColor: 'rgba(0, 0, 0, 0.65)' },
            StyleSheet.absoluteFill,
          ]}
        />
      </TouchableOpacity>
    ),
    []
  );

  const handleEmojiPress = (emoji: string | EmojiType) => {
    let reaction: string = '';
    if (typeof emoji === 'string') {
      reaction = emoji;
    } else {
      reaction = getUnicodeFromEmoji(emoji.emoji);
    }
    handleReaction(reaction);
    setIsOpen(false);
    onClose();
  };

  return (
    <>
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        handleIndicatorStyle={styles.handle}
        backdropComponent={blurBackdrop}
      >
        <View style={styles.container}>
          <View style={[conversationStyles.flexRowAlCenterJcSpaceBetn]}>
            {EMOJI_LIST.map((emoji) => (
              <Pressable
                style={styles.emojiItem}
                onPress={() => handleEmojiPress(emoji)}
              >
                <Text key={emoji} style={styles.emoji}>
                  {getEmojiFromUnicode(emoji)}
                </Text>
              </Pressable>
            ))}
            <Pressable style={styles.emojiItem} onPress={() => setIsOpen(true)}>
              <ChatSVGS.ExpandEmojies
                // @ts-ignore
                height={20}
                width={20}
              />
            </Pressable>
          </View>
        </View>
      </BottomSheetModal>
      <EmojiPicker
        onEmojiSelected={handleEmojiPress}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        enableSearchBar={true}
        categoryPosition="bottom"
        disableSafeArea={false}
        expandable={false}
        theme={{
          search: {
            background: colors.white,
            text: colors.textPrimary,
            placeholder: colors.gainsboro,
          },
        }}
        styles={{
          searchBar: {
            text: chatStyles.fontRegular16Primary,
            container: styles.pickerSearchContainer,
          },
        }}
      />
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    gap: 2,
  },
  handle: {
    backgroundColor: '#BABCC8',
    width: ACTUAL_WIDTH * 0.28,
  },
  emojiItem: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.antiFlashWhite,
  },
  emoji: {
    color: colors.black,
    fontSize: 24,
    alignItems: 'center',
  },
  pickerSearchContainer: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
});
