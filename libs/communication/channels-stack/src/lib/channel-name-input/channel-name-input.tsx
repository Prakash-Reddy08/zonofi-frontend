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
import { GradientButton, ThemeContext } from '@zonofi/shared';

export interface IChannelNameInputProps {
  validationError: boolean;
  channelName: string;
  setChannelName: (val: any) => any;
  setCreateClicked: any;
  disableInput?: boolean;
  selectedEmojiId: string;
  showSaveBtn?: boolean;
  onRename?: () => any;
  btnDisabled?: boolean;
  isUpdating?: boolean;
  isThread?: boolean;
}

export const ChannelNameInput = (props: IChannelNameInputProps) => {
  const {
    channelName,
    setChannelName,
    setCreateClicked,
    validationError,
    selectedEmojiId,
    btnDisabled,
    onRename,
    showSaveBtn = false,
    isUpdating,
    isThread = false,
  } = props;

  const { theme } = React.useContext(ThemeContext);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        gap: 10,
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 20,
        }}
      >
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
            {isThread ? 'Thread' : 'Channel'} Name
          </InputLabel>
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
              <InputAdornment
                position="end"
                style={{ fontSize: 13, ...theme.fontConfig.regular }}
              >
                {props.channelName.length}/24
              </InputAdornment>
            }
            inputProps={{
              style: { fontSize: 13 },
            }}
            disabled={props.disableInput || false}
            value={channelName}
            label={isThread ? 'Thread Name' : 'Channel Name'}
            style={{
              flex: 1,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            onChange={(e) => {
              const maxLength = 24;

              if (e.target.value.length <= maxLength) {
                setChannelName(e.target.value);
                setCreateClicked(false);
              }
            }}
          />
          {validationError && (
            <FormHelperText
              sx={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                marginLeft: 0,
              }}
              error={validationError}
            >
              Give your channel a name and emoji to continue. You can always
              change the name later.
            </FormHelperText>
          )}
        </FormControl>
        {showSaveBtn && (
          <div
            style={{
              ...theme.fontConfig.semiBold,
              backgroundColor: btnDisabled ? '#c8c8c8' : '#4CA6D0',
              borderRadius: 4,
              paddingLeft: 35,
              paddingRight: 35,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
            onClick={onRename}
          >
            {isUpdating ? 'Please Wait...' : 'Save'}
          </div>
        )}
      </div>
      <div
        style={{
          ...theme.fontConfig.regular,
          color: '#808285',
          fontSize: 16,
          lineHeight: '22px',
        }}
      >
        Channels forum can be used for conversations. Use a name that is easy to
        find and understandable.
      </div>
    </div>
  );
};
