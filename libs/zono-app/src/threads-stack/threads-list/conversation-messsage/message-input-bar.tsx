import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputContentSizeChangeEventData,
} from 'react-native';
import { SVGS } from '../../../assets';
import { ACTUAL_WIDTH } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import { ActivityIndicator } from 'react-native-paper';
import { Strings } from '../../../locales';
import { TouchableEvent, Text } from '../../../common';
import Icon from 'react-native-easy-icon';

interface MessageInputBarProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: (type?: string) => void;
  onAttach?: () => void;
  sendLoader?: boolean;
  sendDisable?: boolean;
}

const DEFAULT_HEIGHT = 46;
const MAX_LINES = 3;
const MAX_HEIGHT = DEFAULT_HEIGHT * MAX_LINES;

const messageTypes = [
  {
    key: 'customer',
    icon: <SVGS.UserSmall />,
    title: 'Send to Customer',
  },
  {
    key: 'note',
    icon: <SVGS.Notepad />,
    title: 'Internal notes',
  },
];

export const MessageInputBar: React.FC<MessageInputBarProps> = ({
  value,
  onChangeText,
  onSend,
  onAttach,
  sendLoader = false,
  sendDisable = false,
  ...rest
}) => {
  const textInputRef = useRef<TextInput | null>(null);

  const [inputHeight, setInputHeight] = useState<number>(DEFAULT_HEIGHT);
  const [selectedType, setSelectedType] = useState(messageTypes?.[0]);
  const [showMessageTypeModal, setShowMessageTypeModal] = useState(false);

  const handleContentSizeChange = (
    e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>
  ) => {
    const contentHeight = e.nativeEvent.contentSize.height || DEFAULT_HEIGHT;
    const newHeight = Math.min(
      Math.max(DEFAULT_HEIGHT, contentHeight),
      MAX_HEIGHT
    );
    if (Math.abs(newHeight - inputHeight) > 0.5) {
      setInputHeight(newHeight);
    }
  };

  return (
    <>
      <View
        style={[
          globalStyles.pH12,
          globalStyles.pV8,
          { backgroundColor: colors['lightTheme'].white, elevation: 20 },
        ]}
      >
        {/* mesage type */}
        <TouchableEvent
          style={[
            globalStyles.pB6,
            globalStyles.gap4,
            globalStyles.flexRowAlCenter,
          ]}
          onPress={() => setShowMessageTypeModal((prev) => !prev)}
        >
          {selectedType?.icon}
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].jetBlack },
            ]}
          >
            {selectedType?.title}
          </Text>
          <Icon
            type={'simple-line-icon'}
            name={showMessageTypeModal ? 'arrow-up' : 'arrow-down'}
            color={colors['lightTheme'].jetBlack}
            size={12}
          />
        </TouchableEvent>

        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.flex1]}>
            <TextInput
              ref={textInputRef}
              value={value}
              onChangeText={onChangeText}
              onContentSizeChange={handleContentSizeChange}
              multiline
              placeholder={
                selectedType?.key === 'customer'
                  ? Strings.ADD_COMMENT
                  : 'Add Notes'
              }
              placeholderTextColor={colors['lightTheme'].ashGray}
              scrollEnabled={inputHeight >= MAX_HEIGHT}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd8,
                globalStyles.pV0,
                globalStyles.pL10,
                globalStyles.ttHovesRegular16,
                {
                  height: inputHeight,
                  minHeight: DEFAULT_HEIGHT,
                  maxHeight: MAX_HEIGHT,
                  width: ACTUAL_WIDTH * 0.86,
                  borderColor: colors['lightTheme'].dimGray,
                  color: colors['lightTheme'].black,
                  paddingRight: 35,
                  backgroundColor:
                    selectedType?.key === 'customer'
                      ? colors['lightTheme'].white
                      : colors['lightTheme'].lightCream,
                },
              ]}
              maxLength={200}
              {...rest}
            />

            {/* Attachment Button */}
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={globalStyles.hitSlopStyle}
              style={{ right: 28, opacity: 0.6 }}
              onPress={onAttach}
              disabled
            >
              <SVGS.AttachClip />
            </TouchableOpacity>
          </View>

          {/* Send Button */}
          {sendLoader ? (
            <ActivityIndicator
              size={20}
              color={colors['lightTheme'].brandiesBlue}
            />
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={globalStyles.hitSlopStyle}
              onPress={() => onSend?.(selectedType?.key)}
              disabled={sendDisable}
              style={{ opacity: sendDisable && !sendLoader ? 0.6 : 1 }}
            >
              <SVGS.SentMessage />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {showMessageTypeModal && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft12,
            globalStyles.borderRd8,
            globalStyles.pH16,
            globalStyles.pV8,
            {
              bottom: 80,
              backgroundColor: colors['lightTheme'].white,
              shadowColor: colors['lightTheme'].jetBlack,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 5,
              width: ACTUAL_WIDTH * 0.55,
            },
          ]}
        >
          {messageTypes?.map((item) => {
            const isSelected = item.key === selectedType?.key;
            return (
              <TouchableEvent
                key={item.key}
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.pV8,
                  globalStyles.gap12,
                ]}
                onPress={() => {
                  setSelectedType(item);
                  setShowMessageTypeModal(false);
                }}
              >
                {item?.icon}
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].jetBlack, flex: 1 },
                  ]}
                >
                  {item?.title}
                </Text>
                {isSelected && <SVGS.BlueTick />}
              </TouchableEvent>
            );
          })}
        </View>
      )}
    </>
  );
};
