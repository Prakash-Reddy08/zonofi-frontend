import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text } from '../text';
import {
  ChatActionItems,
  ChatActions,
  ChatSVGS,
  chatStyles,
  useGetChatActions,
} from '@zonofi/chats-common';
import { FileUploadOutput, colors, isIos } from '@zonofi/common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, conversationStyles } from '../styles';
import { useGetMediaActions } from '../hooks';
import { DocumentPickerResponse } from 'react-native-document-picker';
import { Image } from 'react-native-image-crop-picker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import {
  ErrorVariants,
  dispatch,
  getActiveVisitCustomer,
  getCurrentChannel,
  showToast,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent } from '../touchable-event';
import { isUndefined } from 'lodash';
import i18next from 'i18next';

interface ChatActionMenuProps {
  onClose: () => void;
  handleFileChange: (file: FileUploadOutput[]) => void;
  onCheckInOrOut?: ((onBackPress?: boolean, direct?: boolean) => void) | false;
}

const ITEM_WIDTH = 75;
const ITEM_PER_LINE = Math.ceil(ACTUAL_WIDTH / ITEM_WIDTH);
const quickActionKeys: ChatActions[] = [
  'checkout',
  'createOrder',
  'uploadPayment',
];

export const ChatActionsMenu: React.FC<ChatActionMenuProps> = ({
  onClose,
  handleFileChange,
  onCheckInOrOut,
}) => {
  const loggedInUser = useGetLoggedInUserType();
  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId = '', customerId } = channel || {};
  const activeVisitCustomer = useAppSelector(getActiveVisitCustomer);
  const isCustomerCheckedIn =
    !isUndefined(activeVisitCustomer) && activeVisitCustomer?.id === customerId;

  const onUploadDoc = async (res: DocumentPickerResponse[]) => {
    const file = res?.[0];
    let fileData = '';
    try {
      let filePath = file.uri;

      if (isIos()) {
        filePath = filePath.replace('file://', '');
        fileData = await ReactNativeBlobUtil.fs.readFile(filePath, 'base64');
      } else {
        fileData = await ReactNativeBlobUtil.fs.readFile(filePath, 'base64');
      }
    } catch (error) {
      dispatch(
        showToast({
          message: 'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        }),
      );
    }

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
      'base64',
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
    checkout: onCheckInOrOut ? () => onCheckInOrOut(false, true) : () => {},
  };

  const chatActions = useGetChatActions({ channelId, actionEvents }).filter(
    ({ hideInMobile: hide = false }) => !hide,
  );

  const segregatedChatActions = useMemo(() => {
    if (loggedInUser === 'sales') {
      const quickActions = chatActions
        .filter(({ id }) => quickActionKeys.includes(id))
        .map((x) =>
          !isCustomerCheckedIn && x.id === 'checkout'
            ? { ...x, title: 'Check In' }
            : x,
        );
      const rest = chatActions.filter(
        ({ id }) => !quickActionKeys.includes(id),
      );
      const sendActions = rest
        .filter(({ title }) => title.includes(i18next.t('chats:SEND')))
        .map((x) => ({
          ...x,
          title: x.title.replace(i18next.t('chats:SEND'), '').trim(),
        }));
      const otherActions = rest.filter(
        ({ title }) => !title.includes(i18next.t('chats:SEND')),
      );
      return { quickActions, sendActions, otherActions };
    }
    const sendActions = chatActions
      .filter(({ title }) => title.includes(i18next.t('chats:SEND')))
      .map((x) => ({
        ...x,
        title: x.title.replace(i18next.t('chats:SEND'), '').trim(),
      }));

    const otherActions = chatActions.filter(
      ({ title }) => !title.includes(i18next.t('chats:SEND')),
    );
    return { sendActions, otherActions };
  }, [chatActions, isCustomerCheckedIn, loggedInUser]);

  const {
    otherActions,
    sendActions,
    quickActions = [],
  } = segregatedChatActions;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      style={{ height: ACTUAL_HEIGHT * 0.6 }}
    >
      {quickActions.length > 0 && (
        <OptionsList options={quickActions} onClose={onClose} />
      )}
      {quickActions.length > 0 && otherActions.length > 0 && (
        <Text style={[chatStyles.fontSemiBold12Secondary, styles.sendText]}>
          OTHER
        </Text>
      )}
      <OptionsList options={otherActions} onClose={onClose} />
      {sendActions?.length > 0 && (
        <>
          <Text style={[chatStyles.fontSemiBold12Secondary, styles.sendText]}>
            {i18next.t('chats:SEND')}
          </Text>
          <OptionsList options={sendActions} onClose={onClose} />
        </>
      )}
    </ScrollView>
  );
};

interface OptionsListProps {
  options: ChatActionItems[];
  onClose: () => void;
}

const OptionsList: React.FC<OptionsListProps> = ({ options, onClose }) => {
  return (
    <View style={styles.optionContainer}>
      {options.map((item) => (
        <OptionButton
          key={item.id}
          {...item}
          onPress={() => {
            item.onPress();
            onClose();
          }}
        />
      ))}
      {Array.from({
        length: ITEM_PER_LINE - (options.length % ITEM_PER_LINE),
      }).map((_, i) => (
        <View key={i} />
      ))}
    </View>
  );
};

const OptionButton: React.FC<ChatActionItems> = ({
  icon,
  title,
  onPress,
  color,
  disabled = false,
  eventType,
}) => {
  const Icon = ChatSVGS[icon];

  return (
    <View
      style={[conversationStyles.flexColumnAlCenter, { width: ITEM_WIDTH }]}
    >
      <TouchableEvent
        disabled={disabled}
        onPress={onPress}
        eventType={eventType}
        style={[
          styles.optionButton,
          { backgroundColor: color, opacity: disabled ? 0.5 : 1 },
        ]}
      >
        <Icon color={colors.davysGrey} height={25} width={25} />
      </TouchableEvent>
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
