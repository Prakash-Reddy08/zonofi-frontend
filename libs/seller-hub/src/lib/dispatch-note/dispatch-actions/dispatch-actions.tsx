import React, { useMemo, useRef } from 'react';
import Popup from 'reactjs-popup';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { PopupActions } from 'reactjs-popup/dist/types';
import { SVGS } from '../../assets';
import { TouchableOpacity } from '../../common';

interface DispatchActionsProps {
  onSendDispatch: () => void;
}

export const DispatchActions: React.FC<DispatchActionsProps> = ({
  onSendDispatch,
}) => {
  const popupRef = useRef<PopupActions>(null);

  const toolTipAction = useMemo(
    () => [
      {
        key: 'sendDispatch',
        icon: SVGS.Notepad,
        text: 'Send Dispatch Notes',
        onPress: onSendDispatch,
      },
    ],
    [onSendDispatch]
  );

  return (
    <Popup
      ref={popupRef}
      trigger={
        <div className="tool-tip-trigger">
          <ThreeDot color="#ffffff" />
        </div>
      }
      position="bottom right"
      closeOnDocumentClick
      nested
      arrow={false}
    >
      <div className="tool-tip-container">
        {toolTipAction.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="tool-tip-container--content"
            onPress={() => {
              item?.onPress();
              popupRef.current?.close();
            }}
          >
            <img src={item.icon} alt="" />
            <span className="tool-tip-container--text font-regular">
              {item?.text}
            </span>
          </TouchableOpacity>
        ))}
      </div>
    </Popup>
  );
};
