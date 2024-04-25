import React, {
  ChangeEvent,
  KeyboardEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MessageType, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './zoey-footer.scss';
import uuid from 'react-native-uuid';
import {
  MessagePayload,
  getUserData,
  getZoeyChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/comms-helpers';
import { usePubNub } from 'pubnub-react';

export const ZoeyFooter: React.FC = () => {
  const pubnub = usePubNub();
  const { theme } = useContext(ThemeContext);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState('');
  const [loader, setLoader] = useState(false);

  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;
  const zoeyChannel = useAppSelector(getZoeyChannel) || `${userId}_inbound_v1`;
  const { publishMessage } = usePublishMessage(pubnub);

  const sendMessage = async () => {
    if (loader || sendBtnDisabled) return;
    try {
      const messageId = uuid.v4() as string;
      const message = {
        _id: messageId,
        text: value,
        type: MessageType.TEXT,
        sId: userDetails.id,
        cId: zoeyChannel,
        cAt: moment().valueOf(),
        user: {
          name: userDetails?.firstName,
          lName: userDetails?.lastName,
          fName: userDetails?.firstName,
          mbl: userDetails?.mobile,
          email: userDetails?.email,
          id: userDetails?.id,
        },
        chnType: 'zo.ai',
        isZoey: true,
        _v: 2,
      } as MessagePayload;
      setLoader(true);

      publishMessage(zoeyChannel, message, userDetails?.id);
    } catch (e) {
      console.error('ERROR: ', e);
    } finally {
      setLoader(false);
      setValue('');
    }
  };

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
        sendMessage();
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
        <button
          aria-label="Send"
          className={
            sendBtnDisabled
              ? 'zoey-input-send-icon-disabled'
              : 'zoey-input-send-icon'
          }
          disabled={sendBtnDisabled}
          onClick={sendMessage}
          title="Send"
        >
          {loader ? <COMMS_SVGS.SpinnerIcon /> : <COMMS_SVGS.Airplane />}
        </button>
      </div>
    </div>
  );
};
