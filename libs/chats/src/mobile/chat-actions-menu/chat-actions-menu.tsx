import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../text';
import {
  ChatActions,
  ChatSVGS,
  chatStyles,
  useGetChatActions,
} from '../../common';
import { FileUploadOutput, colors } from '@zonofi/common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { useGetMediaActions } from '../hooks';
import { DocumentPickerResponse } from 'react-native-document-picker';
import { Image } from 'react-native-image-crop-picker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';

interface ChatActionMenuProps {
  onClose: () => void;
  handleFileChange: (file: FileUploadOutput[]) => void;
}

const ITEM_WIDTH = 75;

export const ChatActionsMenu: React.FC<ChatActionMenuProps> = ({
  onClose,
  handleFileChange,
}) => {
  const channelId = useAppSelector(getCurrentChannelId);
  const ITEM_PER_LINE = Math.ceil(ACTUAL_WIDTH / ITEM_WIDTH);

  const onUploadDoc = async (res: DocumentPickerResponse[]) => {
    const file = res?.[0];
    const fileData = await ReactNativeBlobUtil.fs.readFile(file.uri, 'base64');

    handleFileChange([
      {
        uri: fileData,
        name: file.name || uuidv4(),
        lastModified: 0,
        size: file.size as number,
        data: fileData,
        type: file.type as string,
        file: {
          name: file.name || uuidv4(),
          type: file.type as string,
          size: file.size as number,
          webkitRelativePath: file.uri,
        } as any,
      },
    ]);
  };

  const onUploadPic = async (image: Image) => {
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      image.path,
      'base64'
    );
    handleFileChange([
      {
        uri: fileData,
        name: image.filename || uuidv4(),
        lastModified: 0,
        size: image.size as number,
        data: fileData,
        type: image.mime as string,
        file: {
          name: image.filename || uuidv4(),
          type: image.mime as string,
          size: image.size as number,
          webkitRelativePath: image.path,
        } as any,
      },
    ]);
  };

  const { onCameraOpen, onDocumentOpen, onGalleryOpen } = useGetMediaActions({
    onUploadDoc,
    onUploadPic,
    onClose,
  });

  const actionEvents: Partial<Record<ChatActions, () => void>> = {
    image: onGalleryOpen,
    camera: onCameraOpen,
    file: onDocumentOpen,
  };
  const chatActions = useGetChatActions({ channelId, actionEvents });
  const sendActions = chatActions
    .filter(({ hide }) => !hide)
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
      {sendActions?.length > 0 && (
        <>
          <Text style={[chatStyles.fontSemiBold12Secondary, styles.sendText]}>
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
          </View>
        </>
      )}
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
