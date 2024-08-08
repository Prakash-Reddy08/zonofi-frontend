import { useNavigation } from '@react-navigation/native';
import { getConfigValue } from '@zonofi/common';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getToken,
  showToast,
  store,
  updateCurrentChannel,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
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
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { View } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Clipboard from '@react-native-clipboard/clipboard';

type MessageActionsPressProps = Partial<
  Record<MessageActionKeys, (val?: any) => void>
> & {
  zoom: (url: string) => void;
};
export const ConversationScreen: React.FC = () => {
  const ref = React.useRef<ConversationModalRef>(null);
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = getSelectedPrincipalAccount(store?.getState());
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const isCustomerThread = channel?.type === ChannelTypeEnum.CUSTOMERTHREAD;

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

  const accessToken = getToken(store.getState());

  const onParseFile = async ({
    fileSource,
    contentType,
  }: {
    fileSource: string;
    contentType: string;
  }) => {
    if (fileSource && contentType) {
      const ext = contentType.split('/')[1];
      try {
        const filePath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/temp.${ext}`;

        await ReactNativeBlobUtil.config({
          fileCache: true,
          path: filePath,
        }).fetch('GET', fileSource);
        const apiUrl = `${getConfigValue(
          'API_ENDPOINT'
        )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`;
        const response = await ReactNativeBlobUtil.fetch(
          'POST',
          apiUrl,
          {
            Accept: '*/*',
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
          [
            {
              name: 'file',
              filename: `temp.${ext}`,
              type: contentType,
              data: ReactNativeBlobUtil.wrap(filePath),
            },
          ]
        );

        const responseJson = await response.json();
        const parsedText = responseJson?.parsedText;
        Clipboard.setString(parsedText || '');
        dispatch(
          showToast({
            canDisplay: true,
            message: 'File parsed successfully',
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      } catch (e) {
        console.error(e);
      }
    }
  };

  const onMessageActionPress: MessageActionsPressProps = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
    zoom: (url: string) => ref?.current?.onZoomImage(url),
    parse: (source: { fileSource: string; contentType: string }) =>
      onParseFile(source),
  };

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText = `${
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length
  } Members`;

  const navigation = useNavigation();
  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: '',
        principalWorkspaceId: '',
        spaceName: '',
      })
    );
  };
  const onGoBack = () => {
    if (isDistributor && isCustomerThread) {
      onUpdateSelectedPrincipal();
    }
    dispatch(updateCurrentChannel(''));
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREAD_SCREEN);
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
