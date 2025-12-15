import React, { FC } from 'react';
import { ChatSVGS } from '@zonofi/chats-common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { dispatch, updateShortCut } from '@zonofi/seller-rtk-store';
import './shortcuts-keyboard-banner.scss';

export const ShortCutKeyBoardBanner: FC = () => {
  return (
    <div className="shortcut-keyboard-banner">
      <span
        style={{
          width: '100%',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {/* Header */}
        <span className="shortcut-keyboard-banner-header primary-font-regular">
          Keyboard shortcuts
        </span>

        {/* CTRL + F2 */}
        {/* <span className="shortcut-keyboard-banner-f2-action primary-font-regular">
          <ChatSVGS.ctrlIcon />
          <b>CTRL +</b>
          <span style={{ display: 'flex', alignContent: 'center' }}>
            <ChatSVGS.F2Icon />
          </span>
          F2
          <span className="primary-font-regular">
            To <b>Create Order</b>
          </span>
        </span> */}

        {/* Tab */}
        <span className="shortcut-keyboard-banner-each">
          <ChatSVGS.tabIcon />
          <span className="primary-font-regular">
            <b>Tab</b> to next
          </span>
        </span>

        {/* Shift + Up Arrow */}
        <span className="shortcut-keyboard-banner-each">
          <COMMS_SVGS.UpArrowKey />
          <span className="primary-font-regular">
            <b>Shift</b> +
          </span>
          <span
            style={{ display: 'flex', alignContent: 'center' }}
            className="primary-font-regular"
          >
            <ChatSVGS.tabIcon />
          </span>
          <b className="primary-font-regular">Shift</b> to previous
        </span>

        {/* Arrow keys */}
        <span className="shortcut-keyboard-banner-each">
          <COMMS_SVGS.DownArrowKey />
          <COMMS_SVGS.UpArrowKey />
          <span className="primary-font-regular">
            <b>Arrows</b> To Move
          </span>
        </span>

        {/* Enter key */}
        <span className="shortcut-keyboard-banner-each">
          <COMMS_SVGS.EnterKey />
          <span className="primary-font-regular">
            <b>Enter</b> to select
          </span>
        </span>
      </span>

      {/* Close button */}
      <span
        className="shortcut-keyboard-banner-close"
        onClick={() => {
          dispatch(updateShortCut(false));
        }}
      >
        <COMMS_SVGS.CloseCross />
      </span>
    </div>
  );
};
