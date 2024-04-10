import React, {
  ChangeEvent,
  KeyboardEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './zoey-footer.scss';

export const ZoeyFooter: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState('');

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      setValue(newText);
      event.target.style.height = 'auto';
      event.target.style.height = event.target.scrollHeight + 'px';
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    try {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        inputRef.current?.setAttribute('rows', String(1));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const sendBtnDisabled = useMemo(() => {
    return value?.length === 0;
  }, [value]);

  useEffect(() => {
    const input = inputRef?.current;
    if (input && value?.length === 0) {
      input?.setAttribute('rows', String(1));
      input.style.height = 'auto';
    }
  }, [value]);
  return (
    <div className="zoey-footer">
      {/* <COMMS_SVGS.ZoeyMic className="zoey-mic-icon" /> */}
      <div className="zoey-input-box">
        <COMMS_SVGS.ZoeyIcon className="zoey-input-zoey-icon" />
        <textarea
          placeholder={'Enter your query'}
          className={'zoey-input-textarea comms-font-size-regular'}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          ref={inputRef}
          rows={1}
          value={value}
          style={{
            ...theme.fontConfig.regular,
            alignItems: inputRef?.current?.rows === 1 ? 'center' : 'flex-start',
          }}
        />
        <COMMS_SVGS.Airplane
          className={
            sendBtnDisabled
              ? 'zoey-input-send-icon-disabled'
              : 'zoey-input-send-icon'
          }
        />
      </div>
    </div>
  );
};
