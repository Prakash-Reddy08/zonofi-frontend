import React, { useContext } from 'react';
import '../create-dispatch-note.scss';
import { COMMS_SVGS } from '../../../../assets';
import { colors, ThemeContext } from '@zonofi/shared';
import { Avatar } from '@zonofi/chats-web';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
interface HeaderProps {
  onCloseActionDrawer: () => void;
}
const Header = (props: HeaderProps) => {
  const { theme } = useContext(ThemeContext);
  const { channelName, id, emojiId } = useAppSelector(getCurrentChannel);
  const { onCloseActionDrawer } = props;
  return (
    <div className="dispatch-note-header">
      <div>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: '#1D1D22',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Create Dispatch Note for
          <span style={{ marginLeft: '5px' }}>
            <Avatar size="mini" title={channelName} id={id} emojiId={emojiId}/>
          </span>
          {channelName}
        </span>
        <div>Progress bar</div>
      </div>
      <COMMS_SVGS.CloseCross
        color={colors.gray.primary}
        onClick={() => {
          onCloseActionDrawer();
        }}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );
};

export default Header;
