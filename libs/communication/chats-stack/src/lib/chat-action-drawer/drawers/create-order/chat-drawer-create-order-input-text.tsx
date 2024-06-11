import React, { useState } from 'react';
import {
  Button,
  MessageType,
  MultiToastType,
  ThemeContext,
  actionToastContent,
  colors,
} from '@zonofi/shared';
import {
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { createUUID } from '@zonofi/seller-utilities';
import { CircularProgress } from '@mui/material';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateOrderProps<T> {
  onCloseDrawer: () => void;
  publishMessage: (type: MessageType, data: string, text?: string) => void;
}

export const ChatDrawerForCreateOrderInputText = <T,>({
  onCloseDrawer,
  publishMessage,
}: ChatDrawerForCreateOrderProps<T>) => {
  const { theme } = React.useContext(ThemeContext);

  const [orderInput, setOrderInput] = useState('');

  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();

  const currentChannel = useAppSelector(getCurrentChannel);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    if (postBotMessageAPIResponse.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'sent',
        entity: 'input',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onCloseDrawer();
    }
  }, [postBotMessageAPIResponse]);

  const renderCreateOrderButton = () => {
    return (
      <Button
        variant={'plain'}
        text={
          postBotMessageAPIResponse?.isLoading ? 'Creating...' : 'Create Order'
        }
        isLoading={postBotMessageAPIResponse?.isLoading}
        disabled={postBotMessageAPIResponse?.isLoading}
        onPress={() => {
          const formData = new FormData();

          formData.append(
            'activity',
            JSON.stringify({
              type: 'order',
              conversation: { id: createUUID() },
              channelId: currentChannel?.id,
              inviteId: currentChannel?.customerId,
              workspaceId: sellerWorkspaceId,
              text: orderInput,
            })
          );
          postBotMessage({
            body: { formData, sellerWorkspaceId },
          });
        }}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={'rgb(68, 129, 180)'}
        outerStyle={{ marginTop: 32 }}
        style={{
          marginBottom: 10,
          minHeight: 42,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          borderRadius: 4,
        }}
        textStyle={[
          theme.fontConfig.bold,
          {
            alignSelf: 'center',
            color: true ? colors.white.color : theme.disabledButton.text,
          },
        ]}
      />
    );
  };

  const renderDescription = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          ...theme.fontConfig.regular,
          marginTop: 32,
          fontSize: 14,
        }}
      >
        {' '}
        Input or use mic speech to text, and submit to create order
      </div>
    );
  };

  return (
    <>
      {renderDescription()}

      <textarea
        id="outlined-multiline-static"
        rows={4}
        value={orderInput}
        onChange={(e) => setOrderInput(e.target.value)}
        style={{
          ...{
            minHeight: 194,
            height: 194,
            border: '2px solid #D5DBE8',
            borderRadius: 4,
            textAlign: 'left',
            justifyContent: 'center',
            cursor: 'text',
            display: 'flex',
            flexDirection: 'column',
            marginTop: 12,
            ...theme.fontConfig.regular,
          },
          ...{ backgroundColor: 'white' },
        }}
      />
      {renderCreateOrderButton()}
    </>
  );
};
