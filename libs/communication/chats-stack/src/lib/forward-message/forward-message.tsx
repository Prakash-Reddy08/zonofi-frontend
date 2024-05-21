import React, { useContext, useState } from 'react';
import './forward-message.scss';
import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import { Modal } from 'react-bootstrap';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { TextInput } from '../text-input';
import { MessageItem } from '../message-item';
import { ForwardOptions, ForwardSelectionList } from './forward-selection-list';
import { useForwardMessage } from '@zonofi/pubnub-common';

interface ForwardMessageProps {
  envelope: MessageEnvelope;
  openModal: boolean;
  onClose: () => void;
}

export const ForwardMessage: React.FC<ForwardMessageProps> = ({
  openModal,
  onClose,
  envelope,
}) => {
  const { theme } = useContext(ThemeContext);

  const [text, setText] = useState('');
  const [selectedOption, setSelectedOption] =
    useState<ForwardOptions>('channel');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { onForwardMessage } = useForwardMessage(
    envelope,
    selectedIds,
    onClose,
    text
  );

  return (
    <Modal
      show={openModal}
      fullscreen
      centered
      style={{ ...globalStyles.modalBackdrop }}
    >
      <div className="pn-forward">
        <div className="pn-forward__header">
          <div>
            <div className="pn-forward__header__text">Forward message</div>
            <div className="pn-forward__header__subText">
              to channels, threads, customers and to your own team members
            </div>
          </div>
          <div style={{ cursor: 'pointer' }} onClick={onClose}>
            <CustomSvg
              svg={SHARED_SVGS.CloseIcon}
              colors={{ fill: theme.closeIcon }}
            />
          </div>
        </div>
        <div className="pn-forward__message">
          {selectedOption !== 'customer' && (
            <>
              <TextInput
                className="pn-forward__message__textarea"
                placeholder="Add a message if you like…"
                emojiEnabled={true}
                initialText={text}
                onInputChange={(txt) => setText(txt)}
                rows={1}
              />
              <div className="pn-forward__message__divider" />
            </>
          )}
          <div className="pn-forward__original">
            <div className="pn-forward__original__marker" />
            <MessageItem envelope={envelope} />
          </div>
        </div>
        <ForwardSelectionList
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />
        <div
          className={`pn-forward__button ${
            selectedIds.length === 0 ? 'pn-forward__button__disabled' : ''
          }`}
          onClick={onForwardMessage}
        >
          <div
            className={`pn-forward__button__text ${
              selectedIds.length === 0
                ? 'pn-forward__button__disabled__text'
                : ''
            }`}
          >
            Forward
          </div>
        </div>
      </div>
    </Modal>
  );
};
