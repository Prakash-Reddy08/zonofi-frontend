import { Button } from '@mui/material';
import { useGetMessageData } from '@zonofi/simulator-chats-common/hooks/get-message-data';
import { TemplateComponents } from '@zonofi/simulator-chats-web/message-template/template-components';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import { TemplateButtonTypeEnum } from '@zonofi/simulator-common/schema/message/enum';
import { theme } from '@zonofi/simulator-common/theme/theme';
import { useRenderTemplateUi } from '@zonofi/simulator-common/hooks/render-template-ui';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
import { dispatch, upsertMessage } from '@zonofi/simulator-store';
import { JTBD_SVGS } from '../../../../../../assets';
import { CustomInputText } from '../../../custom-input-text/custom-input-text';
import { isEmpty } from 'lodash';
import { useWidgetContext } from '../../../../hooks/widget-context-provider';
import { isPhoneNumberValid } from '@zonofi/common/functions/format-phone';
import { isColorDark } from '@zonofi/simulator-common';
import { mobileNumberDigitsLimits } from '@zonofi/i18n';
import { CustomInputTextArea } from '../../../custom-input-textarea/custom-input-textarea';

interface WhatsappChatItemProps {
  envelope: WidgetMessageEnvelope;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  envelope,
}) => {
  const {
    changeToZonoMoneySimulator,
    closeCountriesDrawer,
    countryDrawerOpen,
    customBotName,
    onMenuClick,
    openCountriesDrawer,
    publishChatMessage,
    publishQuickReply,
    selectedCountry,
  } = useWidgetContext();
  const {
    variant,
    buttons,
    template,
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
  const [inputErrors, setInputErrors] = useState<
    {
      isError: boolean;
      errorMsg: string;
    }[]
  >([]);

  const inputRefs = useRef<(HTMLTextAreaElement | null)[]>([]);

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

  const sendInputMessage = (
    envelope: WidgetMessageEnvelope,
    index: number,
    isPhoneNumber?: boolean,
    dial_code?: string
  ) => {
    const updatedInputs = envelope.inputs.map((inp) => ({
      ...inp,
      hideInput: true,
    }));
    dispatch(upsertMessage({ ...envelope, inputs: updatedInputs }));
    publishChatMessage(
      (isPhoneNumber && dial_code ? dial_code.slice(1, 10) : '') +
        inputValues[index] || ''
    );
    setInputValues([]);
    setInputErrors([]);
  };

  const validateInput = (
    value: string,
    maskValue?: string,
    characterLimit?: number,
    hasError?: boolean
  ): boolean => {
    if (isEmpty(value)) {
      return false;
    }

    if (hasError) {
      return false;
    }

    if (characterLimit && value.length !== characterLimit) {
      return false;
    }

    if (maskValue) {
      const regex = new RegExp(maskValue);
      if (!regex.test(value)) {
        return false;
      }
    }

    return true;
  };

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      } tertiary-font-regular`}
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
        {variant === 'sender' && customBotName?.isEnabled && (
          <span className="whatsapp-chat-item-name tertiary-font-semibold">
            {customBotName.name}
          </span>
        )}
        {renderedComponents}

        {!isEmpty(inputs) && (
          <div className="inputs-container">
            {inputs.map((input, index) => {
              if (input.hideInput) return null;
              const isPhoneNumber = input?.type === 'phone number input';
              return (
                <div key={index} className="input-item tertiary-font-regular">
                  <CustomInputTextArea
                    minRows={1}
                    maxRows={isPhoneNumber ? 1 : 4}
                    adornmentPosition="bottom"
                    onChange={() => {}}
                    value={
                      isPhoneNumber
                        ? inputValues[index]?.slice(
                            0,
                            mobileNumberDigitsLimits[
                              selectedCountry?.code || 'IN'
                            ][1]
                          ) || ''
                        : inputValues[index] || ''
                    }
                    {...(isPhoneNumber
                      ? {
                          startAdornment: (
                            <span
                              onClick={() =>
                                countryDrawerOpen
                                  ? closeCountriesDrawer()
                                  : openCountriesDrawer()
                              }
                              className="input-dial-code"
                            >
                              {`${selectedCountry?.dial_code} (${selectedCountry?.code})`}{' '}
                              <img src={JTBD_SVGS.ArrowDownBlack} alt="" />{' '}
                            </span>
                          ),
                          inputType: 'number',
                        }
                      : {})}
                    onBlur={(val) => {
                      const value = val.target.value;
                      const regex = input?.options?.maskValue
                        ? new RegExp(input.options.maskValue)
                        : null;
                      if (
                        isPhoneNumber &&
                        !isPhoneNumberValid(
                          value,
                          selectedCountry?.code || 'IN'
                        )
                      ) {
                        setInputErrors((prev) => {
                          const newErrors = [...prev];
                          newErrors[index] = {
                            isError: true,
                            errorMsg: 'Invalid phone number',
                          };
                          return newErrors;
                        });
                      } else if (regex && value !== '' && !regex.test(value)) {
                        setInputErrors((prev) => {
                          const newErrors = [...prev];
                          newErrors[index] = {
                            isError: true,
                            errorMsg: 'Invalid input format',
                          };
                          return newErrors;
                        });
                      } else {
                        setInputErrors((prev) => {
                          const newErrors = [...prev];
                          newErrors[index] = {
                            isError: false,
                            errorMsg: '',
                          };
                          return newErrors;
                        });
                      }
                    }}
                    inputFieldProps={{
                      onChange: (e) => {
                        const inputValue = e.target.value;
                        const maxLen = isPhoneNumber
                          ? mobileNumberDigitsLimits[
                              selectedCountry?.code || 'IN'
                            ][1]
                          : input?.options?.characterLimit;

                        if (!maxLen || inputValue.length <= maxLen) {
                          setInputValues((prev) => {
                            const newValues = [...prev];
                            newValues[index] = inputValue;
                            return newValues;
                          });
                        }

                        if (inputErrors[index]?.isError) {
                          const regex = input?.options?.maskValue
                            ? new RegExp(input.options.maskValue)
                            : null;
                          const updatedErrors = [...inputErrors];

                          if (
                            isPhoneNumber &&
                            !isPhoneNumberValid(
                              inputValue,
                              selectedCountry?.code || 'IN'
                            )
                          ) {
                            updatedErrors[index] = {
                              isError: true,
                              errorMsg: 'Invalid phone number',
                            };
                          } else if (
                            regex &&
                            inputValue !== '' &&
                            !regex.test(inputValue)
                          ) {
                            updatedErrors[index] = {
                              isError: true,
                              errorMsg: 'Invalid input format',
                            };
                          } else {
                            updatedErrors[index] = {
                              isError: false,
                              errorMsg: '',
                            };
                          }

                          setInputErrors(updatedErrors);
                        }
                      },
                      onKeyDown: (e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          const value = inputValues[index];
                          const regex = input?.options?.maskValue
                            ? new RegExp(input.options.maskValue)
                            : null;
                          const updatedErrors = [...inputErrors];
                          if (
                            isPhoneNumber &&
                            !isPhoneNumberValid(
                              value,
                              selectedCountry?.code || 'IN'
                            )
                          ) {
                            updatedErrors[index] = {
                              isError: true,
                              errorMsg: 'Invalid phone number',
                            };
                          } else if (
                            regex &&
                            value !== '' &&
                            !regex.test(value)
                          ) {
                            updatedErrors[index] = {
                              isError: true,
                              errorMsg: 'Invalid input format',
                            };
                          } else {
                            updatedErrors[index] = {
                              isError: false,
                              errorMsg: '',
                            };
                          }

                          setInputErrors(updatedErrors);

                          const isValid = validateInput(
                            value,
                            input?.options?.maskValue,
                            input?.options?.characterLimit,
                            updatedErrors?.[index]?.isError
                          );

                          if (isValid) {
                            sendInputMessage(
                              envelope,
                              index,
                              isPhoneNumber,
                              selectedCountry?.dial_code
                            );
                          }
                        }
                      },
                    }}
                    {...(input?.options?.characterLimit || isPhoneNumber
                      ? {
                          maxLength: isPhoneNumber
                            ? mobileNumberDigitsLimits[
                                selectedCountry?.code || 'IN'
                              ][1]
                            : input?.options?.characterLimit,
                        }
                      : {})}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    inputTextAreaStyle={{ resize: 'none' }}
                    focusInput={
                      index === inputs.findIndex((inp) => !inp.hideInput)
                    }
                    placeholder={
                      input.options?.labels?.placeholder || 'Enter value'
                    }
                    // error={inputErrors[index]?.isError}
                    // helperText={inputErrors[index]?.errorMsg}
                  />
                  <div
                    className="input-item-send"
                    onClick={() => {
                      const isValid = validateInput(
                        inputValues[index],
                        input?.options?.maskValue,
                        input?.options?.characterLimit,
                        inputErrors[index]?.isError
                      );

                      if (isValid) {
                        sendInputMessage(
                          envelope,
                          index,
                          isPhoneNumber,
                          selectedCountry?.dial_code
                        );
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
