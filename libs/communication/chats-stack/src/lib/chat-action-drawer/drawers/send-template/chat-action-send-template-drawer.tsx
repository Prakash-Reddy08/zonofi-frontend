import React, { useContext, useState } from 'react';
import { Button } from '@mui/material';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import uuid from 'react-native-uuid';
import {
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
import { MessagePayload, MessageType } from '@zonofi/common';
import { DrawerHeader } from '../drawer-header';
import './styles.scss';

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

  const str = item?.components[0]?.text || '';
  const placeHolderArray = item?.components?.[0]?.example?.body_text?.[0] || [];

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
        expanded={item?.name === selectedTemplate}
        onClick={() => setSelectedTemplate(item?.name)}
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
              src={SHARED_SVGS.ChechBoxGreySVG}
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
  inputValues: Record<string, string>;
}

const AccordionExpandDefault: React.FC<AccordionExpandDefaultProps> = ({
  item,
  setSelectedTemplate,
  selectedTemplate,
  createPayload,
  setInputValue,
  inputValues,
}) => {
  const { theme } = useContext(ThemeContext);

  const str = item.components[0]?.text ?? '';

  // Split the string into lines and handle components enclosed within double curly braces
  const parts = str.split('\n').map((line, index) => {
    const lines = line.split(/(\{\{\d+\}\})/).map((part, index) => {
      // Check if the part matches the pattern {{number}}
      if (part.match(/\{\{\d+\}\}/)) {
        // If it matches, render it as a separate component
        const number = part.match(/\d+/)?.[0];
        return (
          <input
            key={index}
            value={inputValues[`${item.name}_${number}`] ?? ''}
            onChange={(e) =>
              setInputValue(e.target.value, item.name, number ?? '')
            }
            className="custom-input primary-font-regular "
          />
        );
      } else {
        // If it doesn't match, return it as a text
        return (
          <span key={index} className="custom-text primary-font-regular ">
            {part}
          </span>
        );
      }
    });
    return (
      // Render each line with a <br/> tag
      <React.Fragment key={index}>
        {lines}
        <br />
      </React.Fragment>
    );
  });
  const previewArray: string[] = [];
  const placeHolderArray = item?.components?.[0]?.example?.body_text?.[0] || [];

  str.split('\n').forEach((line) => {
    line.split(/(\{\{\d+\}\})/).forEach((part) => {
      if (part.match(/\{\{\d+\}\}/)) {
        const number = part.match(/\d+/)?.[0];
        if (number) {
          const idx = parseInt(number, 10) - 1;
          if (placeHolderArray[idx]) {
            previewArray.push(placeHolderArray[idx]);
          }
        }
      } else {
        previewArray.push(part);
      }
    });
  });

  return (
    <div className="accordion-wrapper">
      <Accordion expanded={item.name === selectedTemplate}>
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
              src={SHARED_SVGS.CheckBoxGreenSVG}
              alt=""
            />
            <div className="accordion-info">
              <div className="accordion-title primary-font-semibold">
                {parseTemplate(item.name)}
              </div>
              <div className="accordion-preview primary-font-regular ">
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

        <AccordionDetails className="accordion-details-content">
          <div className="accordion-details-wrapper">{parts}</div>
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

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
    setInputvalues({});
  };
  const pubnub = usePubNub();

  const { publishMessage } = usePublishMessage();

  const [getTemplatesAPI, getTemplatesResponse] =
    useGetWhatsappTemplatesMutation();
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
    getTemplatesAPI({ sellerWorkspaceId, name: 'custom' });
  }, []);
  const channel = useAppSelector(getCurrentChannel);

  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const { type, timetoken } = actionDrawer;

  const createPayload = () => {
    const messageId = uuid.v4() as string;
    const parameterData = [];
    Object.keys(inputValues)
      .sort()
      .forEach((nameNumberKey) => {
        if (nameNumberKey.includes(selectedTemplate))
          parameterData.push({
            type: 'text',
            text: inputValues[nameNumberKey],
          });
      });
    console.log(
      selectedTemplate,
      parameterData,
      'selectedTemplate ========================>'
    );

    let templateData: TemplateFormat = {
      name: selectedTemplate,
      components: {
        body: {
          parameters: parameterData,
        },
        header: {
          parameters: [],
        },
      },
    };

    if (selectedTemplate === 'custom_kyc_test') {
      templateData = {
        ...templateData,
        language: 'hi',
        components: {
          ...templateData.components,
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
    const textData = getTemplatesResponse?.data
      ?.find((item) => item?.name === selectedTemplate)
      ?.components?.[0]?.text?.split(/(\{\{\d+\}\})/)
      ?.map((part, index) => {
        // Check if the part matches the pattern {{number}}
        if (part.match(/\{\{\d+\}\}/)) {
          // If it matches, render it as a separate component
          const number = part.match(/\d+/)[0];
          return inputValues[`${selectedTemplate}_${number}`];
        } else {
          // If it doesn't match, return it as a text
          return part;
        }
      });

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
      text: textData?.join(''),
    } as unknown as MessagePayload;

    publishMessage(channelId, message).then(() => {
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
                ?.filter((i) => i?.name?.includes('custom'))
                ?.map((item) => {
                  if (selectedTemplate === item?.name) {
                    return (
                      <AccordionExpandDefault
                        item={item}
                        setSelectedTemplate={setSelectedTemplate}
                        selectedTemplate={selectedTemplate}
                        createPayload={createPayload}
                        setInputValue={setInputValue}
                        inputValues={inputValues}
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
