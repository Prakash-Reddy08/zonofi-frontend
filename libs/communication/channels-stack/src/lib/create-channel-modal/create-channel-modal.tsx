import {
  FormControl,
  Input,
  InputAdornment,
  InputLabel,
  Modal,
  OutlinedInput,
  TextField,
} from '@mui/material';
import { GradientButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import InputEmoji from 'react-input-emoji';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import './styles.css';
import Icon from 'react-native-easy-icon';

export interface ICreateChannelModalProps {
  createModalOpen: boolean;
  setCreateModalOpen: (val: boolean) => void;
}

export const CreateChannelModal = (props: ICreateChannelModalProps) => {
  const { theme } = React.useContext(ThemeContext);

  const nameInput = () => (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div style={{ marginBottom: 8 }}>
        <FormControl style={{ width: '100%' }} variant="outlined">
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
          <OutlinedInput
            startAdornment={
              <InputAdornment position="start">
                {' '}
                <Emoji unified="1f423" size={16} />
              </InputAdornment>
            }
            endAdornment={<InputAdornment position="end">0/24</InputAdornment>}
            inputProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: 16,
              },
            }}
            label="Channel Name"
            style={{ width: '100%' }}
          />
        </FormControl>
      </div>
      <div style={{ ...theme.fontConfig.regular, color: '#808285' }}>
        Channels forum can be used for conversations. Use a name that is easy to
        find and understandable.
      </div>
    </div>
  );

  const createButton = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <GradientButton width="360px" height="56px" text="Create" />
    </div>
  );

  const emojiInput = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginTop: 32,
        width: '100%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          marginBottom: 8,
          color: 'black',
        }}
      >
        Pick Channel icon of your choice
      </div>
      <div>
        <EmojiPicker
          className="createChannelModalEmojiPicker"
          height={270}
          previewConfig={{ showPreview: false }}
          width={'100%'}
          searchDisabled={true}
          lazyLoadEmojis={true}
        />
      </div>
    </div>
  );

  const modalHeader = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        width: '100%',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontSize: 24,
            color: 'black',
          }}
        >
          Add Channel
        </div>
        <div style={{ ...theme.fontConfig.semiBold, color: '#808285' }}>
          <Icon type="material-community" name="broadcast" size={16} /> Updates
          / <Icon type="material-community" name="airplane" size={16} />{' '}
          Divisions
        </div>
      </div>
      <div
        style={{ cursor: 'pointer' }}
        onClick={() => props.setCreateModalOpen(false)}
      >
        {' '}
        <Icon type="antdesign" name="closecircle" color="#808285" size={32} />
      </div>
    </div>
  );

  const ModalContainer = () => {
    return (
      <div
        style={{
          background: 'white',
          width: '40vw',
          borderRadius: 10,
          height: '80vh',
          padding: 32,
          overflowY: 'scroll',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {modalHeader()}
        {nameInput()}
        {emojiInput()}
        {createButton()}
      </div>
    );
  };
  return (
    <Modal
      open={props.createModalOpen}
      onClose={() => {}}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
      }}
      // aria-labelledby="modal-modal-title"
      // aria-describedby="modal-modal-description"
    >
      <ModalContainer></ModalContainer>
    </Modal>
  );
};
