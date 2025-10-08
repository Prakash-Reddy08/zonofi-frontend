import React, { useContext, useState } from 'react';
import { Button, Menu, MenuItem, TextField } from '@mui/material';
import {
  LoadingSpinner,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { v4 as uuidv4 } from 'uuid';
import {
  CampaignMessage,
  TemplateFormat,
  WhatsappTemplateData,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetWhatsappTemplatesMutation,
  useGetCampaignCustomTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { DrawerWrapper } from '../../drawer-wrapper';
import Icon from 'react-native-easy-icon';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import moment from 'moment';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/chats-common';
import {
  MessagePayload,
  MessageType,
  convertCamelCaseToRegularCase,
} from '@zonofi/common';
import { DrawerHeader } from '../drawer-header';
import './styles.scss';
import _ from 'lodash';
import { ZoSelect } from '@zonofi/zo-components';

interface ChatDrawerForSendTemplateProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

function parseTemplate(templateName: string) {
  // Replace underscores with spaces and split the string into an array of words
  const words = templateName.split('_');

  // Capitalize the first letter of each word
  const capitalizedWords = words.map(
    (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
  );

  // Join the words back together with spaces
  return capitalizedWords.join(' ');
}

interface AccordionNonExpandDefaultProps {
  item: WhatsappTemplateData;
  setSelectedTemplate: React.Dispatch<React.SetStateAction<string>>;
  selectedTemplate: string;
}

const AccordionNonExpandDefault: React.FC<AccordionNonExpandDefaultProps> = ({
  item,
  setSelectedTemplate,
  selectedTemplate,
}) => {
  const { theme } = useContext(ThemeContext);

  const previewArray: string[] = [];

  const str = item?.components?.find((x) => x?.type === 'BODY')?.text || '';
  const placeHolderArray =
    item?.components?.find((x) => x?.type === 'BODY')?.example
      ?.body_text?.[0] || [];

  str.split('\n').forEach((line) => {
    line.split(/(\{\{\d+\}\})/).forEach((part) => {
      // Check if the part matches the pattern {{number}}
      const match = part.match(/\{\{\d+\}\}/);
      if (match) {
        const number = Number(match[0].match(/\d+/)?.[0]);
        if (placeHolderArray[number - 1]) {
          previewArray.push(placeHolderArray[number - 1]);
        }
      } else {
        previewArray.push(part);
      }
    });
  });

  return (
    <div className="accordion-container">
      <Accordion
        expanded={item?.id === selectedTemplate}
        onClick={() => setSelectedTemplate(item?.id)}
        sx={{
          border: '1px solid #D9D9D9',
          boxShadow: 'none',
          borderRadius: '8px !important',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={
            <Icon
              type="ionicon"
              name="chevron-down"
              color={theme.text.primary}
              size={20}
            />
          }
          className="accordion-summary"
        >
          <div className="accordion-summary-content">
            <img
              className="checkbox-icon"
              src={SHARED_SVGS.CheckBoxDefault}
              alt=""
            />
            <div className="text-content">
              <div className="template-name primary-font-semibold">
                {parseTemplate(item?.name)}
              </div>
              <div className="template-preview">
                <CustomEllipsis
                  content={previewArray.join('')}
                  underline={false}
                  postScript={''}
                  disableHoverText={true}
                />
              </div>
            </div>
          </div>
        </AccordionSummary>

        <AccordionDetails className="accordion-details">
          <div className="accordion-details-content"></div>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

interface AccordionExpandDefaultProps {
  item: WhatsappTemplateData;
  setSelectedTemplate: (templateName: string) => void;
  selectedTemplate: string;
  createPayload: () => void;
  setInputValue: (value: string, name: string, number: string) => void;
  setSelectValue: (val: any, name: any, number: any) => void;
  inputValues: Record<string, string>;
  selectValues: Record<string, string>;
}
interface DropdownOptions {
  [key: number]: {
    id: string;
    anchorElement: HTMLElement;
  } | null;
}

const AccordionExpandDefault: React.FC<AccordionExpandDefaultProps> = ({
  item,
  setSelectedTemplate,
  selectedTemplate,
  createPayload,
  setInputValue,
  setSelectValue,
  inputValues,
  selectValues,
}) => {
  const { theme } = useContext(ThemeContext);
  const [anchorEls, setAnchorEls] = useState<DropdownOptions>({});

  const handleDropdownClick = (index: number, id: string, event: any) => {
    setAnchorEls((prev) => ({
      ...prev,
      [index]: {
        id: id,
        anchorElement: event.currentTarget,
      },
    }));
  };

  const handleDropdownClose = (index: number) => {
    setAnchorEls((prev) => ({ ...prev, [index]: null }));
  };

  const str = item?.components?.find((x) => x?.type === 'BODY')?.text ?? '';
  const placeHolderArray =
    item?.components?.find((x) => x?.type === 'BODY')?.example
      ?.body_text?.[0] || [];

  const processText = (templateDescription: string, messages: string[]) => {
    // Split the text into segments by double newline
    return templateDescription
      .split('\n\n')
      .map((segment: any, segmentIndex: number) => {
        const parts = [];
        let lastIndex = 0;
        // Regex to find tokens like {{1}}, {{2}}, etc.
        const regex = /\*?\{\{(\d)\}\}?\*?/g;
        let match;

        while ((match = regex.exec(segment)) !== null) {
          // Add any plain text before the match.
          if (match.index > lastIndex) {
            parts.push(segment.slice(lastIndex, match.index));
          }

          const num = match[1];
          const msg = messages[parseInt(num, 10) - 1];

          // Check if the message indicates a custom input.
          console.log(
            'defaultValue',
            selectValues,
            selectValues[`${item.name}_${num}`]
          );
          if (msg === '{{custom}}') {
            parts.push(
              selectValues[`${item.id}_${segmentIndex?.toString()}`] ===
                CampaignMessage.CUSTOM_MESSAGE ||
                _.isUndefined(
                  selectValues[`${item.id}_${segmentIndex?.toString()}`]
                ) ? (
                <span style={{ width: '220px' }}>
                  <TextField
                    value={
                      inputValues[`${item.id}_${segmentIndex?.toString()}`]
                    }
                    InputLabelProps={{
                      style: { fontSize: 14, lineHeight: '17px' },
                    }}
                    onChange={(e) => {
                      setInputValue(
                        e.target.value,
                        item.id,
                        segmentIndex?.toString()
                      );
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderWidth: '1px',
                          borderColor: '#D9D9D9',
                          borderRadius: '6px',
                        },
                        '&:hover fieldset': {
                          borderWidth: '1px',
                          borderColor: '#000000',
                          borderRadius: '6px',
                        },
                        '&.Mui-focused fieldset': {
                          borderWidth: '1px',
                          borderColor: '#33A7E8',
                          borderRadius: '6px',
                        },
                      },
                    }}
                    InputProps={{
                      endAdornment: (
                        <span
                          style={{
                            pointerEvents: 'auto',
                            marginLeft: '8px',
                            cursor: 'pointer',
                          }}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            handleDropdownClick(segmentIndex, item?.id, event);
                          }}
                        >
                          <img
                            src={SHARED_SVGS.DownArrow}
                            style={{ height: 16, ...globalStyles.mT4 }}
                          />
                        </span>
                      ),
                      sx: {
                        fontSize: 14,
                        color: '#1F1F1F',
                        height: '32px',
                        width: '220px',
                      },
                    }}
                    placeholder={`Enter {{${segmentIndex + 1}}}`}
                    variant="outlined"
                    className="input_text__textfield"
                  />

                  <Menu
                    anchorEl={anchorEls[segmentIndex]?.anchorElement}
                    open={anchorEls[segmentIndex]?.id === item?.id}
                    onClose={() => handleDropdownClose(segmentIndex)}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    onBlur={() => {
                      handleDropdownClose(segmentIndex);
                    }}
                    PaperProps={{
                      style: {
                        fontSize: 13,
                        height: 'auto',
                        maxHeight: '378px',
                        overflowY: 'auto',
                        width: '240px',
                        marginTop: '6px',
                        marginLeft: '30px',
                      },
                    }}
                  >
                    {Object.values(CampaignMessage)?.map(
                      (option, optionIndex) => (
                        <MenuItem
                          key={optionIndex}
                          onClick={() => {
                            setSelectValue(
                              option,
                              item.id,
                              segmentIndex?.toString()
                            );
                            const value =
                              option === 'custom_message' ? '' : option;
                            setInputValue(
                              value,
                              item.id,
                              segmentIndex?.toString()
                            );
                          }}
                          sx={{
                            display: 'flex',
                            boxSizing: 'border-box',
                            fontSize: '14px',
                          }}
                        >
                          {convertCamelCaseToRegularCase(option)}
                        </MenuItem>
                      )
                    )}
                  </Menu>
                </span>
              ) : (
                <ZoSelect
                  value={selectValues[`${item.id}_${segmentIndex?.toString()}`]}
                  options={Object.values(CampaignMessage)?.map((option) => ({
                    value: option,
                    label: option,
                  }))}
                  placeholder="Select"
                  onSelectValue={(value) => {
                    setSelectValue(value, item.id, segmentIndex?.toString());
                    const value_ = value === 'custom_message' ? '' : value;
                    setInputValue(value_, item.id, segmentIndex?.toString());
                  }}
                  singleSelect={true}
                  required={true}
                  focusInput={true}
                  disabled={false}
                  customInputStyle={{
                    height: '32px',
                    width: '220px',
                  }}
                  selectInputStyle={{
                    fontSize: '14px',
                  }}
                  fontSize={14}
                  onlySelect={true}
                  menuInputStyle={{ width: '220px', fontSize: '14px' }}
                  optionInputStyle={{ fontSize: '14px', gap: '4px' }}
                />
              )
            );
          } else if (msg) {
            // Render the message inside a styled span.
            parts.push(
              <span
                key={`span-${segmentIndex}-${num}`}
                style={{ color: '#32A7E8' }}
              >
                {`{[${msg}]}`}
              </span>
            );
          } else {
            // Fallback for missing messages.
            parts.push(
              <span
                key={`fallback-${segmentIndex}-${num}`}
                style={{ color: '#32A7E8' }}
              >
                {`{[${num}]}`}
              </span>
            );
          }
          lastIndex = regex.lastIndex;
        }

        // Add any remaining text after the last match.
        if (lastIndex < segment.length) {
          parts.push(segment.slice(lastIndex));
        }

        return (
          <div
            key={segmentIndex}
            style={{
              ...theme.fontConfig.regular,
              ...globalStyles.font14,
              lineHeight: '35px',
            }}
          >
            {parts}
          </div>
        );
      });
  };

  return (
    <div className="accordion-wrapper">
      <Accordion
        expanded={item.id === selectedTemplate}
        sx={{
          border: '1px solid #D9D9D9',
          boxShadow: 'none',
          borderRadius: '8px !important',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          onClick={() => setSelectedTemplate('')}
          expandIcon={
            <Icon
              type="ionicon"
              name="chevron-down"
              color={theme.text.primary}
              size={20}
            />
          }
          className="accordion-summary-item"
        >
          <div className="accordion-content">
            <img
              className="checkbox-image"
              src={SHARED_SVGS.CheckBoxZonoBlue}
              alt=""
            />
            <div className="accordion-info">
              <div className="accordion-title primary-font-semibold">
                {parseTemplate(item.name)}
              </div>
              <div className="accordion-preview primary-font-regular ">
                <CustomEllipsis
                  content={str}
                  underline={false}
                  postScript={''}
                  disableHoverText={true}
                />
              </div>
            </div>
          </div>
        </AccordionSummary>

        <AccordionDetails className="accordion-details-content">
          {processText(str, placeHolderArray)}
          <Button
            onClick={createPayload}
            variant="contained"
            className="send-button"
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            Send Message
          </Button>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export const ChatDrawerForSendTemplate: React.FC<
  ChatDrawerForSendTemplateProps
> = () => {
  const { theme } = React.useContext(ThemeContext);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [inputValues, setInputvalues] = useState({});
  const [selectValues, setSelectvalues] = useState({});
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
    setInputvalues({});
    setSelectvalues({});
  };
  const pubnub = usePubNub();

  const { publishMessage } = usePublishMessage();

  const [getTemplatesAPI, getTemplatesResponse] =
    useGetCampaignCustomTemplatesMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;

  const headerStyle: React.CSSProperties = {
    fontSize: 16,
    ...theme.fontConfig.semiBold,
    margin: 16,
    marginLeft: 24,
  };

  React.useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId, searchName: 'custom' });
  }, []);
  const channel = useAppSelector(getCurrentChannel);

  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const { type, timetoken } = actionDrawer;

  const createPayload = () => {
    const messageId = uuidv4() as string;

    const replaceCustomTokens = (bodyText: string[], inputValues: string[]) => {
      let valueIndex = 0;
      return bodyText?.map((item) => {
        if (item === '{{custom}}') {
          return inputValues[valueIndex++];
        }
        return item;
      });
    };

    let data_ = getTemplatesResponse?.data?.find(
      (x) => x?.id === selectedTemplate
    );
    const filteredComponents = data_?.components?.map((x) => {
      if (x?.type === 'BODY') {
        const bodyText = x?.example?.body_text?.[0] ?? [];
        const values: string[] = Object.values(inputValues);
        const value = replaceCustomTokens(bodyText, values)?.map((x) =>
          Object.values(CampaignMessage)?.includes(x as CampaignMessage)
            ? `{{${x}}}`
            : x
        );

        return { ...x, example: { ...x?.example, body_text: [value] } };
      } else {
        return x;
      }
    });
    let templateData = {
      ...data_,
      components: filteredComponents,
    };

    if (selectedTemplate === 'custom_kyc_test') {
      templateData = {
        ...templateData,
        language: 'hi',
        components: {
          ...templateData.components,
          //@ts-ignore
          button: {
            sub_type: 'url',
            index: '0',
            parameters: [
              {
                type: 'text',
                text: 'kyc',
              },
            ],
          },
        },
      };
    }
    // const textData = getTemplatesResponse?.data
    //   ?.find((item) => item?.id === selectedTemplate)
    //   ?.components?.[0]?.text?.split(/(\{\{\d+\}\})/)
    //   ?.map((part, index) => {
    //     // Check if the part matches the pattern {{number}}
    //     if (part.match(/\{\{\d+\}\}/)) {
    //       // If it matches, render it as a separate component
    //       const number = part.match(/\d+/)[0];
    //       return inputValues[`${selectedTemplate}_${number}`];
    //     } else {
    //       // If it doesn't match, return it as a text
    //       return part;
    //     }
    //   });

    const textData = templateData?.components?.find(
      (x) => x?.type === 'BODY'
    )?.text;

    const message = {
      cId: channelId,
      sId: userId,
      type: MessageType.WHATSAPP_TEMPLATE,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        email: userDetails?.email || '',
        id: userDetails?.id,
      },
      chnType: channel?.channelType,
      _v: 2,
      template: templateData,
      text: textData,
    } as unknown as MessagePayload;

    publishMessage({ channelId, message }).then(() => {
      if (timetoken)
        pubnub.addMessageAction({
          channel: channelId,
          messageTimetoken: timetoken,
          action: { type: type, value: messageId },
        });
    });
    onCloseDrawer();
  };

  const setInputValue = (val, name, number) => {
    setInputvalues({ ...inputValues, [`${name}_${number}`]: val });
  };

  const setSelectValue = (val, name, number) => {
    setSelectvalues({ ...selectValues, [`${name}_${number}`]: val });
  };

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseDrawer} variant="default">
      <div className="chat-drawer-main">
        <DrawerHeader
          onCloseActionDrawer={onCloseDrawer}
          action={actionDrawer?.type || ''}
        />
        <div style={headerStyle}>Select a template from below</div>
        <div className="contents">
          <div className="chat-action-send-template-drawer-list">
            {getTemplatesResponse?.isSuccess &&
            getTemplatesResponse?.data?.length !== 0 ? (
              getTemplatesResponse?.data
                ?.filter((i) => i?.name?.includes('custom') || i?.isCustomized)
                ?.map((item) => {
                  if (selectedTemplate === item?.id) {
                    return (
                      <AccordionExpandDefault
                        item={item}
                        setSelectedTemplate={setSelectedTemplate}
                        selectedTemplate={selectedTemplate}
                        createPayload={createPayload}
                        setInputValue={setInputValue}
                        inputValues={inputValues}
                        setSelectValue={setSelectValue}
                        selectValues={selectValues}
                      />
                    );
                  } else {
                    return (
                      <AccordionNonExpandDefault
                        item={item}
                        setSelectedTemplate={setSelectedTemplate}
                        selectedTemplate={selectedTemplate}
                      />
                    );
                  }
                })
            ) : (
              <LoadingSpinner size={'small'} />
            )}
          </div>
        </div>
      </div>
    </DrawerWrapper>
  );
};
