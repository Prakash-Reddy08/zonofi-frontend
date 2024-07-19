import React, {
  ChangeEvent,
  FC,
  KeyboardEvent,
  ReactElement,
  useEffect,
  useRef,
  DetailedHTMLProps,
  TextareaHTMLAttributes,
  useMemo,
  useContext,
} from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { EmojiPickerElementProps } from '../types';
import { useResizeObserver } from '../helpers';
import './message-input.scss';
import MessageOptionsMenu from './message-options-menu';
import { ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import { MediaPreview } from '../media-preview';
import { TextInput } from '../text-input';
import { ReplyingToMessage } from '../replying-to-message/replying-to-message';
import {
  CommonMessageInputProps,
  useMessageInputCore,
} from '@zonofi/pubnub-common';
import {
  MessageType,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FileUploadOutput } from '@zonofi/common';
import { Toast } from '@zonofi/seller-design-system';

export type MessageInputProps = CommonMessageInputProps & {
  /** Option to hide the Send button. */
  hideSendButton?: boolean;
  /** Option to pass in an emoji picker if you want it to be rendered in the input. For more details, refer to the Emoji Pickers section in the docs. */
  emojiPicker?: ReactElement<EmojiPickerElementProps>;
  /** Callback to handle an event when the text value changes. */
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  /** Callback to handle an event when the key is pressed in textarea. */
  onKeyPress?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  hidden?: boolean;
} & Omit<
    DetailedHTMLProps<
      TextareaHTMLAttributes<HTMLTextAreaElement>,
      HTMLTextAreaElement
    >,
    | 'className'
    | 'data-testid'
    | 'disabled'
    | 'onChange'
    | 'onKeyPress'
    | 'placeholder'
    | 'ref'
    | 'rows'
    | 'value'
  >;

/**
 * Allows users to compose messages using text and emojis
 * and automatically publish them on PubNub channels upon sending.
 */
export const MessageInput: FC<MessageInputProps> = (
  props: MessageInputProps
) => {
  const { typingIndicator, hidden } = props;
  const { theme } = useContext(ThemeContext);
  const [toastMsg, setToastMsg] = React.useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const {
    file,
    setFile,
    isValidInputText,
    loader,
    sendMessage,
    setText,
    text,
    startTypingIndicator,
    stopTypingIndicator,
    messageType,
    setMessageType,
    disabled,
  } = useMessageInputCore();

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resizeTextAreaEntry = useResizeObserver(inputRef);
  const textAreaWidth = resizeTextAreaEntry?.contentRect.width;

  /*
  /* Helper functions
  */

  const autoSize = () => {
    const input = inputRef.current;
    if (!input) return;

    setTimeout(() => {
      input.style.cssText = `height: auto;`;
      input.style.cssText = `height: ${input.scrollHeight}px;`;
    }, 0);
  };

  /*
  /* Event handlers
  */

  const handleInputChange = (newText: string) => {
    if (typingIndicator) {
      newText.length ? startTypingIndicator() : stopTypingIndicator();
    }
    setText(newText);
  };

  const handleFileChange = (file: FileUploadOutput[]) => {
    try {
      setMessageType(MessageType.MEDIA);
      setFile(file);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRemoveFile = (index: number) => {
    autoSize();
    const updatedFiles = [...file];
    updatedFiles.splice(index, 1);
    setFile(updatedFiles);
  };

  const handleSendClick = () => {
    sendMessage();
  };

  useEffect(() => {
    autoSize();
  }, [file, textAreaWidth, text]);

  /*
  /* Renderers
  */

  const inputDisabled = useMemo(
    () => loader || disabled || !isValidInputText(),
    [disabled, isValidInputText, loader]
  );

  const userData = useAppSelector(getUserData);

  return (
    <div className={`msg-input-root ${hidden ? 'msg-input-root__hidden' : ''}`}>
      <ReplyingToMessage />
      <div
        className="msg-input"
        style={{
          alignItems: 'center',
        }}
      >
        <MessageOptionsMenu
          handleFileChange={handleFileChange}
          isMember={userData?.workspaceRoles?.[0] === 'member'}
          disabled={disabled}
          setToastMsg={setToastMsg}
        />
        <div className={`wrapper ${disabled ? 'wrapper__disabled' : ''}`}>
          <TextInput
            className="msg-input__textarea comms-font-size-regular"
            placeholder={
              disabled
                ? 'You can send only template messages'
                : 'Type message...'
            }
            onInputChange={handleInputChange}
            onEnterPress={sendMessage}
            initialText={text}
            emojiEnabled={true}
            rows={1}
            disabled={disabled}
          />
          {file?.length ? (
            <MediaPreview
              type={messageType}
              files={file}
              handleRemoveFile={handleRemoveFile}
            />
          ) : null}
        </div>
        <button
          aria-label="Send"
          className={`${isValidInputText() ? 'send__active' : 'send'}`}
          disabled={inputDisabled}
          onClick={handleSendClick}
          title="Send"
          style={{ color: inputDisabled ? '#BFC0C2' : theme.secondary }}
        >
          {loader ? <COMMS_SVGS.SpinnerIcon /> : <COMMS_SVGS.Airplane />}
        </button>
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </div>
  );
};
