import { useNavigation } from '@react-navigation/native';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  showToast,
  updateCurrentChannel,
  useAppSelector,
  useParseFileMutation,
} from '@zonofi/seller-rtk-store';
import {
  ConversationModalGroup,
  ConversationModalRef,
  MessageInput,
  MessageList,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import axios from 'axios';
import { Buffer } from 'buffer';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

type MessageActionsPressProps = Partial<
  Record<MessageActionKeys, (val?: string) => void>
> & {
  zoom: (url: string) => void;
};
export const ConversationScreen: React.FC = () => {
  const ref = React.useRef<ConversationModalRef>(null);
  const channel = useAppSelector(getCurrentChannel);

  const {
    channelName,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    id: channelId,
    type,
    isActive,
    sellerWorkspaceId,
  } = channel || {};

  const [parseFile, parseResponse] = useParseFileMutation();

  const onParseFile = async (fileSource: string) => {
    try {
      // ReactNativeBlobUtil.fetch('GET', fileSource).then(async (response) => {
      //   const data = await response.base64();
      //   const fileData = Buffer.from(data, 'base64') as any;
      //   const formData = new FormData();
      //   formData.append('file', fileData);
      //   parseFile({
      //     sellerWorkspaceId: sellerWorkspaceId,
      //     body: formData,
      //   });
      // });
      // const response = await ReactNativeBlobUtil.config({
      //   path: `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/temp`,
      // }).fetch('GET', fileSource);
      // const data = await response.base64();
      // const fileData = Buffer.from(data, 'base64') as any;
      const response = await axios.get(fileSource, {
        method: 'GET',
        responseType: 'blob',
      });
      const fileData = response.data;
      const formData = new FormData();
      formData.append('file', fileData);
      parseFile({
        sellerWorkspaceId: sellerWorkspaceId,
        body: formData,
      });
    } catch (e) {
      console.error(e);
    }
  };

  // console.log('parseResponse', parseResponse);

  useEffect(() => {
    if (parseResponse?.status && parseResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'File parsed successfully',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [parseResponse]);

  const onMessageActionPress: MessageActionsPressProps = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
    zoom: (url: string) => ref?.current?.onZoomImage(url),
    parse: (source: string) => onParseFile(source),
  };

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText = `${
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length
  } Members`;

  const navigation = useNavigation();
  const onGoBack = () => {
    dispatch(updateCurrentChannel(''));
    navigation.canGoBack && navigation.goBack();
  };
  const isClosedThread = type?.includes('THT') && !isActive;

  const canType = useMemo(
    () =>
      !isEmpty(channelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [channelId, isClosedThread, type]
  );

  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TopHeader
          headerText={channelName}
          subHeaderText={subHeaderText}
          onGoBack={onGoBack}
          onClikInfoIcon={() =>
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS)
          }
          showBorderBottom={true}
        />

        <View style={[globalStyles.flex1]}>
          <MessageList onMessageActionPress={onMessageActionPress} />
        </View>
        <View style={[globalStyles.topBorderR12]}>
          <MessageInput hidden={!canType} />
        </View>
      </View>
      <ConversationModalGroup ref={ref} />
    </>
  );
};
