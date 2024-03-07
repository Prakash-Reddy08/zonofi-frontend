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

export interface IFolderNameInputProps {
  validationError: boolean;
  channelName: string;
  setChannelName: any;
  setCreateClicked: any;
  disableInput?: boolean;
  isNameAlreadyExists?: boolean;
}

export const FolderNameInput = (props: IFolderNameInputProps) => {
  const { channelName, setChannelName, setCreateClicked, validationError } =
    props;

  const StreamInput = (): JSX.Element => {
    return (
      <OutlinedInput
        id="channel-name"
        key="channel-name-2"
        startAdornment={
          <InputAdornment position="start">
            {' '}
            <Emoji unified="1F4C1" size={16} />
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
        label="Folder Name"
        style={{ width: '100%' }}
        onChange={(e) => {
          const maxLength = 24;

          if (e.target.value.length <= maxLength) {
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
          error={props.validationError || props.isNameAlreadyExists}
          variant="outlined"
          required
          key={'folderNameInput2'}
        >
          <InputLabel
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: 'black',
            }}
            htmlFor="outlined-adornment-password"
          >
            Name
          </InputLabel>
          {StreamInput()}
          {props.isNameAlreadyExists && (
            <FormHelperText
              sx={{ ...theme.fontConfig.regular, fontSize: 16, marginLeft: 0 }}
              error={props.isNameAlreadyExists}
            >
              Folder Name already exists
            </FormHelperText>
          )}
        </FormControl>
      </div>
      <span
        style={{
          ...theme.fontConfig.regular,
          color: '#808285',
          fontSize: 16,
          lineHeight: '22px',
        }}
      >
        Use a name that is easy to categorise the channels.
      </span>
    </div>
  );
};
