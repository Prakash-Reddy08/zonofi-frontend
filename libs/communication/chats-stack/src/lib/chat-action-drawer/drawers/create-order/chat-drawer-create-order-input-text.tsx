import React, { useState } from 'react';
import {
  Button,
  MessageType,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import '../chat-drawer.scss';
import { Input, TextField } from '@mui/material';
import {
  getCurrentChannel,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';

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

    const [postBotMessage, postBotMessageAPIResponse] =
      usePublishToBotMutation();

    const currentChannel = useAppSelector(getCurrentChannel);


  const renderCreateOrderButton = () => {
    return (
      <Button
        variant={'plain'}
        text={'Create Order'}
        onPress={() => {
                    const formData = new FormData();

                    formData.append(
                      'activity',
                      JSON.stringify({
                        type: 'order',
                        channelId: currentChannel?.id,
                        text: orderInput,
                      })
                    );
                    postBotMessage({
                      body: formData,
                    });
                    onCloseDrawer();
        }}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={'rgb(68, 129, 180)'}
        outerStyle={{ width: '90%', marginTop: 32 }}
        style={{
          marginBottom: 10,
          minHeight: 42,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          borderRadius: 4,
          width: '100%',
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
          width: '90%',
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
            maxWidth: '90%',
            minWidth: '90%',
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
