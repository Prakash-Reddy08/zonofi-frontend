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
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { colors } from '@zonofi/common';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Text } from '../text';
import EmojiPicker, { type EmojiType } from 'rn-emoji-keyboard';
import { ActionItem } from './action-item';

interface MessageActionsNativeProps extends MessageActionProps {
  onClose: () => void;
}

export const MessageActions = forwardRef<
  BottomSheetModal,
  MessageActionsNativeProps
>(({ actions, onClose, envelope }, ref) => {
  const snapPoints = React.useMemo(() => ['40%', '50%', '60%'], []);

  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const { actionsSection1, actionsSection2 } = actions;

  const { handleReaction } = useManageReaction(envelope);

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
    [],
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
        enableDynamicSizing={false}
      >
        <View style={styles.container}>
          <View style={[conversationStyles.flexRowAlCenterJcSpaceBetn]}>
            {EMOJI_LIST.map((emoji) => (
              <Pressable
                key={emoji}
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
          <View style={styles.sectionContainer}>
            {actionsSection1.map((action, index) => (
              <ActionItem
                key={index}
                {...action}
                onPress={() => {
                  action.onPress();
                  onClose();
                }}
              />
            ))}
          </View>
          <View style={styles.sectionContainer}>
            {actionsSection2.map((action, index) => (
              <ActionItem
                key={index}
                {...action}
                onPress={() => {
                  action.onPress();
                  onClose();
                }}
              />
            ))}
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
    gap: 12,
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
  sectionContainer: {
    borderWidth: 1,
    borderColor: colors.mistGray,
    borderRadius: 8,
  },
});
