import * as React from 'react';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

export interface IChannelNameAndDetailsProps {
  closeDetailsDrawer: () => void;
  currentChannelName?: string;
  disableInput?: boolean;
}

export default function ChannelNameAndDetails(
  props: IChannelNameAndDetailsProps
) {
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const validationError = false;
  const { theme } = React.useContext(ThemeContext);
  React.useEffect(() => {
    if (props.currentChannelName) {
      setChannelName(props.currentChannelName);
    }
  }, []);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        paddingTop: 42,
        paddingLeft: 35,
        width: '60%',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 32,
          width: '100%',
        }}
      >
        <div>About Channel</div>
        <div
          onClick={() => props.closeDetailsDrawer()}
          style={{ cursor: 'pointer' }}
        >
          {' '}
          <img src={SHARED_SVGS.CrossIcon} />{' '}
        </div>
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
