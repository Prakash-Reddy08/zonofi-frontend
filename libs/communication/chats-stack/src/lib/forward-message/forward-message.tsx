import React, { useContext, useState } from 'react';
import './forward-message.scss';
import { Modal } from 'react-bootstrap';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { ForwardOptions, ForwardSelectionList } from './forward-selection-list';
import { MessageEnvelope } from '@zonofi/common';
import { MessageTemplate } from '@zonofi/chats-web';
import { useForwardMessage } from '@zonofi/chats-common';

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

  const [selectedOption, setSelectedOption] =
    useState<ForwardOptions>('channel');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { forwardMessage } = useForwardMessage(envelope);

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
          <div className="pn-forward__original">
            <div className="pn-forward__original__marker" />
            <MessageTemplate envelope={envelope} />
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
          onClick={() => {
            forwardMessage(selectedIds);
            onClose();
          }}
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
