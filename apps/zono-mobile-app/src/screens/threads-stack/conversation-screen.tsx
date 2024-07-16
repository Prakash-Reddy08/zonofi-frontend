import { useNavigation } from '@react-navigation/native';
import { getConfigValue } from '@zonofi/common';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  getToken,
  showToast,
  store,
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
  const accessToken = getToken(store.getState());

  const onParseFile = async (fileSource: string) => {
    try {
      // let data: Blob;
      // if (fileSource.startsWith('data:')) {
      //   const checkText = 'base64,';
      //   const index = fileSource.indexOf(checkText);
      //   const mediaData = fileSource.slice(index + checkText.length);
      //   const byteCharacters = Buffer.from(mediaData, 'base64').toString(
      //     'binary'
      //   );
      //   const byteArrays = [];
      //   const sliceSize = 1024;
      //   for (
      //     let offset = 0;
      //     offset < byteCharacters.length;
      //     offset += sliceSize
      //   ) {
      //     const slice = byteCharacters.slice(offset, offset + sliceSize);
      //     const byteNumbers = new Array(slice.length);
      //     for (let i = 0; i < slice.length; i++) {
      //       byteNumbers[i] = slice.charCodeAt(i);
      //     }
      //     const byteArray = new Uint8Array(byteNumbers);
      //     byteArrays.push(byteArray);
      //   }
      //   data = new Blob(byteArrays, { type: '' });
      // } else {
      //   // const fileSource = fileUrl || media[0]?.cUrl || '';
      //   const response = await axios.get(fileSource, {
      //     responseType: 'blob',
      //   });
      //   data = response.data;
      // }

      const response = await fetch(fileSource);
      const blob = await response.blob();
      const base64Image = (await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result.toString().split(',')[1]; // Get the base64 string without the data URL prefix
          resolve(base64String);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      })) as string;

      const filePath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/temp`;

      console.log(ReactNativeBlobUtil.fs.readFile(filePath, 'base64'));

      await ReactNativeBlobUtil.fs.writeFile(filePath, base64Image, 'base64');

      const fileData = await ReactNativeBlobUtil.fs.readFile(
        filePath,
        'base64'
      );
      const formData = new FormData();

      formData.append('file', fileData);

      ReactNativeBlobUtil.fetch(
        'POST',
        `${getConfigValue(
          'API_ENDPOINT'
        )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`,
        {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data',
        },
        formData
      )
        .then((res) => {
          console.log('Upload successful:', res.data);
        })
        .catch((err) => {
          console.error('Upload failed:', err);
        });

      // const fileData = {
      //   name: 'file',
      //   filename: 'temp',
      //   type: '*/*',
      //   data: ReactNativeBlobUtil.wrap(filePath),
      // } as any;

      // const formData = new FormData();

      // formData.append('file', fileData);
      // const request = new XMLHttpRequest();

      // request.open(
      //   'POST',
      //   `${getConfigValue(
      //     'API_ENDPOINT'
      //   )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`
      // );
      // request.setRequestHeader('authorization', `Bearer ${accessToken}`);

      // request.send(formData);
      // await axios
      //   .postForm(
      //     `${getConfigValue(
      //       'API_ENDPOINT'
      //     )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`,
      //     { file: '' },
      //     {
      //       headers: {
      //         Authorization: `Bearer ${accessToken}`,
      //         'Content-Type': 'multipart/form-data',
      //       },
      //     }
      //   )
      //   .then((response) => {
      //     console.log(response);
      //   });
      // console.log(
      //   'parseResponse body',
      //   formData instanceof FormData,
      //   formData.get('file')
      // );
      // parseFile({
      //   sellerWorkspaceId: sellerWorkspaceId,
      //   body: formData,
      // });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (parseResponse?.status && parseResponse.data) {
      console.log('Parse response:', parseResponse.data);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'File parsed successfully',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (parseResponse?.isError) {
      console.error('Parse file error:', parseResponse.error);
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
