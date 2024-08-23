import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { useMessageInputCore } from '@zonofi/pubnub-common';
import {
  getReplyingToMessage,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ReplyMessageView } from './reply-message-view';
import { isEmpty } from 'lodash';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { ChatActionsButton, ChatActionsMenu } from './chat-actions-menu';
import { Text } from '../common';

interface MessageInputProps {
  hidden?: boolean;
  typingIndicator?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  hidden = false,
  typingIndicator = false,
}) => {
  const {
    isValidInputText,
    loader,
    sendMessage,
    setText,
    text,
    startTypingIndicator,
    stopTypingIndicator,
    disabled,
  } = useMessageInputCore();

  const loggedInUser = useGetLoggedInUserType();

  const inputDisabled = useMemo(
    () => loader || disabled || !isValidInputText(),
    [disabled, isValidInputText, loader]
  );

  const replyToMessage = useAppSelector(getReplyingToMessage);
  const isReplyMessageExist = !isEmpty(replyToMessage);
  const handleSendClick = () => {
    sendMessage();
  };

  const handleInputChange = (newText: string) => {
    if (typingIndicator) {
      newText.length ? startTypingIndicator() : stopTypingIndicator();
    }
    setText(newText);
  };

  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const onHandleShowAction = (isShow: boolean) => {
    setShowActionsMenu(isShow);
  };

  return hidden ? (
    <View
      style={[
        globalStyles.pV20,
        globalStyles.pH26,
        globalStyles.mT5,
        isReplyMessageExist && globalStyles.pT2,
        globalStyles.shadowEffect,
        globalStyles.flexRowAlCenterJcCenter,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <SVGS.SmallInfoIcon />
      <Text style={[globalStyles.ttHovesMedium15]}>
        {Strings.CLOSED_THREAD}
      </Text>
    </View>
  ) : (
    <View
      style={[
        globalStyles.pB16,
        globalStyles.pT16,
        globalStyles.mT5,
        isReplyMessageExist && globalStyles.pT2,
        globalStyles.borderRdTop16,
        globalStyles.shadowEffect,
        {
          backgroundColor: disabled
            ? colors['lightTheme'].background
            : colors['lightTheme'].white,
        },
      ]}
    >
      {isReplyMessageExist && <ReplyMessageView message={replyToMessage} />}
      <View
        style={[
          globalStyles.flexRowAlCenterJcFlexStart,
          globalStyles.pH8,
          globalStyles.gap4,
        ]}
      >
        {loggedInUser !== 'distributor' && (
          <ChatActionsButton
            isRotated={showActionsMenu}
            setIsRotated={setShowActionsMenu}
          />
        )}
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexRowAlCenterJcFlexStart,
            globalStyles.mH6,
            globalStyles.pH16,
            globalStyles.borderRd8,
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          <TextInput
            placeholder={
              disabled ? Strings.SEND_TEMPLATE_ONLY : Strings.TYPE_MSG
            }
            placeholderTextColor={colors['lightTheme'].textPrimaryGrey}
            style={[
              globalStyles.flex1,
              globalStyles.ttHovesMedium16,
              globalStyles.textAlignVerticalTop,
              {
                backgroundColor: colors['lightTheme'].cloudedPearl,
                maxHeight: ACTUAL_HEIGHT * 0.4,
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
            onChangeText={handleInputChange}
            value={text}
            keyboardType="default"
            returnKeyType="done"
            multiline={true}
            scrollEnabled={true}
            editable={!disabled}
          />
          <TouchableOpacity
            disabled={loader || inputDisabled}
            onPress={handleSendClick}
          >
            {loader ? (
              <ActivityIndicator
                color={colors['lightTheme'].lynxBlue}
                size={'small'}
              />
            ) : (
              <SVGS.Airplane
                style={{
                  color: inputDisabled
                    ? colors['lightTheme'].silverSand
                    : colors['lightTheme'].lynxBlue,
                }}
              />
            )}
          </TouchableOpacity>
          {/* <Icon
          type="font-awesome"
          name="microphone"
          color={colors['lightTheme'].textPrimaryGrey}
          size={24}
        /> */}
        </View>
      </View>
      {showActionsMenu && (
        <ChatActionsMenu onHandleShowAction={onHandleShowAction} />
      )}
    </View>
  );
};
