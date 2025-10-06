import { MessageInputModes } from '@zonofi/chats-common';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

interface ModeSelectorProps {
  disabled?: boolean;
  currentMode: MessageInputModes;
  handleModeSelector: (value: MessageInputModes) => void;
}

interface OptionInterface {
  key: MessageInputModes;
  label: string;
  icon: JSX.Element;
}

const OPTIONS: OptionInterface[] = [
  {
    key: 'customer',
    label: 'Send to customer',
    icon: <img src={SHARED_SVGS.UserBlackIcon} alt="" />,
  },
  {
    key: 'internal',
    label: 'Internal notes',
    icon: <img src={SHARED_SVGS.OrderIconBlack} alt="" />,
  },
];

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  disabled,
  currentMode,
  handleModeSelector,
}) => {
  const ref = useRef<PopupActions>(null);
  const [iconClass, setIconClass] = useState('');

  const handleItemPress = (key: MessageInputModes) => {
    handleModeSelector(key);
    setIconClass('');
    ref?.current?.close();
  };

  return (
    <Popup
      ref={ref}
      open={iconClass?.length !== 0}
      trigger={
        <div className={`msg-input-mode-trigger primary-font-regular`}>
          {OPTIONS.find((opt) => opt.key === currentMode)?.icon}
          <img src={SHARED_SVGS.ArrowUpNew} alt="" className={`${iconClass}`} />
        </div>
      }
      on={['click']}
      position={'top left'}
      arrow={false}
      onOpen={() => setIconClass('rotate-180')}
      onClose={() => setIconClass('')}
      closeOnDocumentClick={true}
      disabled={disabled}
    >
      <div className="msg-input-mode-options">
        {OPTIONS.map(({ icon, key, label }) => (
          <div
            key={key}
            className="item primary-font-regular comms-font-size-regular"
            onClick={() => handleItemPress(key)}
            style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
          >
            {icon}
            <span className="label">{label}</span>
            {currentMode === key && <img src={SHARED_SVGS.RightBlue} alt="" />}
          </div>
        ))}
      </div>
    </Popup>
  );
};
