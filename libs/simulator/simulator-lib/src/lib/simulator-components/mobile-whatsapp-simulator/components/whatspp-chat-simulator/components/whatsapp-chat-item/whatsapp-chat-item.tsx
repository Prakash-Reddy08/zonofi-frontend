import { Button } from '@mui/material';
import { useGetMessageData } from '@zonofi/simulator-chats-common/hooks/get-message-data';
import { TemplateComponents } from '@zonofi/simulator-chats-web/message-template/template-components';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import { TemplateButtonTypeEnum } from '@zonofi/simulator-common/schema/message/enum';
import { theme } from '@zonofi/simulator-common/theme/theme';
import { useRenderTemplateUi } from '@zonofi/simulator-common/hooks/render-template-ui';

import React, { useState, useRef, useEffect } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
import { dispatch, upsertMessage } from '@zonofi/simulator-store';
import { JTBD_SVGS } from '../../../../../../assets';
import { CustomInputText } from '../../../custom-input-text/custom-input-text';
import { isEmpty } from 'lodash';
import { isColorDark } from '../../../../../../common';

interface WhatsappChatItemProps {
  changeToZonoMoneySimulator?: (url: string) => void;
  clickOnReplyMessage: (val: {
    key: string;
    msgId: string;
    replyForMessage: WidgetMessageEnvelope;
  }) => void;
  envelope: WidgetMessageEnvelope;
  key: string;
  onMenuClick: (val: any[], msgId: string) => void;
  publishInputMessage: (message: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  scrollToItem: (key: string) => void;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  changeToZonoMoneySimulator,
  clickOnReplyMessage,
  envelope,
  key,
  onMenuClick,
  publishInputMessage,
  publishQuickReply,
  scrollToItem,
}) => {
  const {
    variant,
    buttons,
    template,
    userName,
    msgId,
    bannerData,
    msgType,
    deleted,
    intent,
    chatWidgetTheme,
    inputs,
  } = useGetMessageData(envelope);

  const renderedComponents = useRenderTemplateUi(
    template,
    bannerData,
    TemplateComponents(variant)
  );

  const [inputValues, setInputValues] = useState<string[]>([]);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (inputs && inputs.length > 0) {
      const firstVisibleInputIndex = inputs.findIndex(
        (input) => !input.hideInput
      );
      if (
        firstVisibleInputIndex !== -1 &&
        inputRefs.current[firstVisibleInputIndex]
      ) {
        setTimeout(() => {
          inputRefs.current[firstVisibleInputIndex]?.focus();
        }, 100);
      }
    }
  }, [inputs]);

  if (deleted || msgType === MessageType.CHANNEL_UPDATE) return null;

  const sendInputMessage = (envelope: WidgetMessageEnvelope, index: number) => {
    const updatedInputs = envelope.inputs.map((inp) => ({
      ...inp,
      hideInput: true,
    }));
    dispatch(upsertMessage({ ...envelope, inputs: updatedInputs }));
    publishInputMessage(inputValues[index] || '');
  };

  console.log(
    'isColorDark ============>',
    isColorDark(chatWidgetTheme?.branding?.primaryColor)
  );

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      } primary-font-regular`}
      data-key={msgId}
    >
      <div
        className={`message-template tertiary-font-regular whatsapp-chat-item-body ${
          variant === 'sender' ? 'sender-chat-item' : 'receiver-chat-item'
        }`}
        style={
          variant !== 'sender'
            ? {
                paddingTop: '2px',
                background: chatWidgetTheme?.branding?.primaryColor,
                color: isColorDark(chatWidgetTheme?.branding?.primaryColor)
                  ? '#fff'
                  : '#000',
              }
            : {
                background: '#F5F5F5',
                color: '#000',
              }
        }
      >
        {variant === 'sender' && (
          <span className="whatsapp-chat-item-name tertiary-font-semibold">
            {userName}
          </span>
        )}
        {renderedComponents}

        {!isEmpty(inputs) && (
          <div className="inputs-container">
            {inputs.map((input, index) => {
              if (input.hideInput) return null;
              return (
                <div key={index} className="input-item tertiary-font-regular">
                  <CustomInputText
                    name={`input-${index}`}
                    value={inputValues[index] || ''}
                    onBlur={(val) =>
                      setInputValues((prev) => {
                        const newValues = [...prev];
                        newValues[index] = val;
                        return newValues;
                      })
                    }
                    inputFieldProps={{
                      onChange: (e) => {
                        setInputValues((prev) => {
                          const newValues = [...prev];
                          newValues[index] = e.target.value;
                          return newValues;
                        });
                      },
                      onKeyDown: (e) => {
                        if (e.key === 'Enter') {
                          if (!isEmpty(inputValues[index])) {
                            sendInputMessage(envelope, index);
                          }
                        }
                      },
                    }}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    focusInput={
                      index === inputs.findIndex((inp) => !inp.hideInput)
                    }
                    placeholder={
                      input.options?.labels?.placeholder || 'Enter value'
                    }
                  />
                  <div
                    className="input-item-send"
                    onClick={() => {
                      if (!isEmpty(inputValues[index])) {
                        sendInputMessage(envelope, index);
                      }
                    }}
                    style={{
                      backgroundColor: chatWidgetTheme?.branding?.primaryColor,
                    }}
                  >
                    <img
                      src={JTBD_SVGS.SendIcon}
                      alt=""
                      className="input-item-send-icon"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!isEmpty(buttons) && (
          <div className="button-container">
            {buttons?.map(
              (
                { text, color, isLoading = false, navigateTo, type, menuItems },
                index
              ) => {
                let isDisabled = !(
                  type === TemplateButtonTypeEnum.QUICK_REPLY ||
                  type === TemplateButtonTypeEnum.URL ||
                  type === TemplateButtonTypeEnum.INTERACTIVE
                );
                if (
                  intent === MessageType.TRIAL &&
                  type === TemplateButtonTypeEnum.INTERACTIVE
                )
                  return null;
                return (
                  <Button
                    variant="text"
                    key={index}
                    style={{
                      color: isDisabled ? theme.text.secondary : color,
                    }}
                    onClick={() => {
                      if (navigateTo) {
                        changeToZonoMoneySimulator?.(navigateTo);
                      }
                      if (type === TemplateButtonTypeEnum.QUICK_REPLY) {
                        publishQuickReply(msgId, text);
                        isDisabled = true;
                      } else if (
                        type === TemplateButtonTypeEnum.INTERACTIVE &&
                        menuItems
                      ) {
                        onMenuClick(menuItems, msgId);
                      }
                    }}
                    className={`template-button comms-font-size-regular tertiary-font-semibold ${
                      isDisabled ? 'disabled' : ''
                    } ${text?.toLowerCase().replace(/\s+/g, '-')}`}
                    disabled={isDisabled}
                    startIcon={
                      type === TemplateButtonTypeEnum.QUICK_REPLY ? (
                        <ReplyIcon fontSize="small" />
                      ) : type === TemplateButtonTypeEnum.URL ? (
                        <LaunchIcon fontSize="small" />
                      ) : type === TemplateButtonTypeEnum.INTERACTIVE ? (
                        <ListIcon fontSize="small" />
                      ) : null
                    }
                  >
                    {isLoading ? 'Please Wait...' : text}
                  </Button>
                );
              }
            )}
          </div>
        )}
      </div>
    </div>
  );
};
