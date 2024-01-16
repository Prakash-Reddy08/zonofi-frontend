import * as React from 'react';
import {
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  Modal,
  OutlinedInput,
} from '@mui/material';
import { Emoji } from 'emoji-picker-react';
import { ThemeContext } from '@zonofi/shared';

export interface IChannelNameInputProps {
  validationError: boolean;
  channelName: string;
  setChannelName: any;
  setCreateClicked: any;
  disableInput?: boolean;
  selectedEmojiId: string;
}

export const ChannelNameInput = (props: IChannelNameInputProps) => {
  const {
    channelName,
    setChannelName,
    setCreateClicked,
    validationError,
    selectedEmojiId,
  } = props;

  const StreamInput = (): JSX.Element => {
    return (
      <OutlinedInput
        id="channel-name"
        key="channel-name-2"
        startAdornment={
          <InputAdornment position="start">
            {' '}
            <Emoji unified={selectedEmojiId} size={16} />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment position="end">
            {props.channelName.length}/24
          </InputAdornment>
        }
        inputProps={{
          style: {
            ...theme.fontConfig.regular,
            fontSize: 16,
          },
        }}
        disabled={props.disableInput || false}
        value={props.channelName}
        label="Channel Name"
        style={{ width: '100%' }}
        onChange={(e) => {
            if (channelName.length < 24 && e.target.value.length < 24) {
              setChannelName(e.target.value);
              setCreateClicked(false);
            }
            if (channelName.length === 24 && e.target.value.length < 24) {
              setChannelName(e.target.value);
              setCreateClicked(false);
            }
        }}
        autoFocus={true}
      />
    );
  };
  const { theme } = React.useContext(ThemeContext);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div style={{ marginBottom: 8 }}>
        <FormControl
          style={{ width: '100%' }}
          error={props.validationError}
          variant="outlined"
          required
          key={'channelNameInput2'}
        >
          <InputLabel
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: 'black',
            }}
            htmlFor="outlined-adornment-password"
          >
            Channel Name
          </InputLabel>
          {StreamInput()}
          {validationError && (
            <FormHelperText
              sx={{ ...theme.fontConfig.regular, fontSize: 16, marginLeft: 0 }}
              error={validationError}
            >
              Give your channel a name and emoji to continue. You can always
              change the name later.
            </FormHelperText>
          )}
        </FormControl>
      </div>
      <div style={{ ...theme.fontConfig.regular, color: '#808285' }}>
        Channels forum can be used for conversations. Use a name that is easy to
        find and understandable.
      </div>
    </div>
  );
};
