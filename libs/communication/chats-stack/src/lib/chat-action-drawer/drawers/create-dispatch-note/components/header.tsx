import React, { useContext } from 'react';
import '../create-dispatch-note.scss';
import { COMMS_SVGS } from '../../../../assets';
import { colors, ThemeContext } from '@zonofi/shared';
import { Avatar } from '@zonofi/chats-web';
import {
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import getString from './getString';
import { DispatchNoteState } from '../create-dispatch-note';
import { useUploadFileSetup } from '../hooks/use-upload-file';
interface HeaderProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  onCloseActionDrawer: () => void;
}
const Header = (props: HeaderProps) => {
  const { theme } = useContext(ThemeContext);
  const { channelName, id, emojiId } = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const { onCloseActionDrawer } = props;
  const { cancelUpload } = useUploadFileSetup(props);
  return (
    <div className="dispatch-note-header">
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '16px',
          color: '#1D1D22',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        Upload Dispatch Note for
        <span style={{ marginLeft: '5px' }}>
          <Avatar
            size="mini"
            title={
              selectedCustomer?.name ? selectedCustomer?.name : channelName
            }
            id={id}
            emojiId={emojiId}
          />
        </span>
        {selectedCustomer?.name ? selectedCustomer?.name : channelName}
      </span>
      <div className="dispatch-note-reset-btn">
        {getString({
          text: 'Reset',
          fontSize: '14px',
          fontColor: '#32A7E8',
          fontStyle: 'semibold',
          style: { cursor: 'pointer' },
          onClick: () => {
            cancelUpload();
          },
          marginTop: '0px',
          marginBottom: '0px',
        })}
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={() => {
            onCloseActionDrawer();
          }}
          style={{ width: '16px', height: '16px', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
};

export default Header;
