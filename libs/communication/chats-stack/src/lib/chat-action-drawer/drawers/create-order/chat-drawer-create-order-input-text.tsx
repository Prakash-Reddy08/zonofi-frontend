import React, { useState } from 'react';
import { Button, ThemeContext, ToastType, TostMsg, colors } from '@zonofi/shared';
import {
  actionToastContent,
  MultiToastType,
  MessageType,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  usePublishToBotMutation,
  getSelectedThreadCustomer,
  getUserInviteId
} from '@zonofi/seller-rtk-store';
import uuid from 'react-native-uuid';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateOrderProps<T> {
  onCloseDrawer: () => void;
  publishMessage: (type: MessageType, data: string, text?: string) => void;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
}

export const ChatDrawerForCreateOrderInputText = <T,>({
  onCloseDrawer,
  publishMessage,
  setToastMsg,
}: ChatDrawerForCreateOrderProps<T>) => {
  const { theme } = React.useContext(ThemeContext);

  const [orderInput, setOrderInput] = useState('');

  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
  const userInviteId = useAppSelector(getUserInviteId);

  const currentChannel = useAppSelector(getCurrentChannel);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const isActive = selectedCustomer?.data
  ? selectedCustomer?.data?.isActive === 1
    ? true
    : false
  : true;
  const ALLOWED_MIME_TYPES = ['text/csv'];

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
          if (isActive) {
            const formData = new FormData();
            formData.append(
              'activity',
              JSON.stringify({
                type: 'create',
                intent: 'order',
                conversation: { id: uuid.v4() },
                channelId: currentChannel?.id,
                inviteId: currentChannel?.customerId,
                workspaceId: sellerWorkspaceId,
                sellerInviteId: userInviteId,
                text: orderInput,
              })
            );
            postBotMessage({
              sellerInviteId: userInviteId,
              body: { formData, sellerWorkspaceId },
            });
          } else {
            setToastMsg({
              toast: true,
              toastType: ToastType.ERROR,
              msg: `${currentChannel?.channelName ?? 'customer'} is Locked`,
              title: `Error`,
            });
          }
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
