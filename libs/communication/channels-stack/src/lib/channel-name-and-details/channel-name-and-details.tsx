import * as React from 'react';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import { ThemeContext } from '@zonofi/shared';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

export interface IChannelNameAndDetailsProps {
  disableInput?: boolean;
}

export default function ChannelNameAndDetails(
  props: IChannelNameAndDetailsProps
) {
  const currentChannel = useAppSelector(getCurrentChannel);
  const currentChannelName = currentChannel?.channelName;
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const validationError = false;
  const { theme } = React.useContext(ThemeContext);

  React.useEffect(() => {
    if (currentChannelName) {
      setChannelName(currentChannelName);
    }
  }, [currentChannelName]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '60%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 32,
        }}
      >
        About Channel
      </div>
      <ChannelNameInput
        channelName={channelName}
        setCreateClicked={setCreateClicked}
        setChannelName={setChannelName}
        validationError={validationError}
        disableInput={props.disableInput || false}
        selectedEmojiId=""
      />{' '}
    </div>
  );
}
