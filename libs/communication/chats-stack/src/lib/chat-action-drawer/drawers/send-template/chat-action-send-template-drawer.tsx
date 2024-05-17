import React, { useContext, useState } from 'react';
import { Button } from '@mui/material';
import {
  LoadingSpinner,
  MessageType,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import uuid from 'react-native-uuid';

import { Avatar } from '../../../avatar';
import {
  GetWhatsappTemplateResponse,
  MessagePayload,
  TemplateFormat,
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
import { COMMS_SVGS } from '@zonofi/communication-components';
import { DrawerWrapper } from '../../drawer-wrapper';
import Icon from 'react-native-easy-icon';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import moment from 'moment';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/pubnub-common';

interface ChatDrawerForSendTemplateProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}
function parseTemplate(templateName) {
  // Replace underscores with spaces and split the string into an array of words
  const words = templateName.split('_');

  // Capitalize the first letter of each word
  const capitalizedWords = words.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1)
  );

  // Join the words back together with spaces
  return capitalizedWords.join(' ');
}

const AccordionNonExpandDefault: React.FC<{
  item: GetWhatsappTemplateResponse;
  setSelectedTemplate: any;
  selectedTemplate: any;
}> = ({ item, setSelectedTemplate, selectedTemplate }) => {
  const { theme } = useContext(ThemeContext);

  const previewArray = [];

  const str = item?.data?.components[0]?.text;
  const placeHolderArray =
    item?.data?.components?.[0]?.example?.body_text?.[0] || [];

  const preview = str.split('\n').map((line, index) => {
    line.split(/(\{\{\d+\}\})/).map((part, index) => {
      // Check if the part matches the pattern {{number}}
      if (part.match(/\{\{\d+\}\}/)) {
        // If it matches, render it as a separate component
        const number = Number(part.match(/\d+/)?.[0]);

        placeHolderArray[number - 1] &&
          previewArray.push(placeHolderArray[number - 1]);
      } else {
        previewArray.push(part);
      }
    });
  });
  return (
    <div style={{ marginBottom: 16 }}>
      <Accordion
        expanded={item?.data?.name === selectedTemplate}
        onClick={() => setSelectedTemplate(item?.data?.name)}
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
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            border: '1px #DFE0E0 solid',
            borderRadius: 8,
          }}
        >
          {/* <ExpandMoreIcon style={{ color: '#4481B4' }} /> */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'row',
            }}
          >
            <img
              style={{ paddingRight: 16 }}
              src={SHARED_SVGS.ChechBoxGreySVG}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: '#1D1D22',
                  ...theme.fontConfig.semiBold,
                }}
              >
                {parseTemplate(item?.data?.name)}
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: '#676769',
                  ...theme.fontConfig.regular,
                }}
              >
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

        <AccordionDetails
          style={{
            textAlign: 'left',
            backgroundColor: 'white',
            padding: 20,
            borderRight: '2px #6BBE4E solid',
            borderBottom: '2px #6BBE4E solid',
            borderLeft: '2px #6BBE4E solid',
          }}
        >
          <div
            style={{ background: '#ECF0F4', padding: 24, borderRadius: 8 }}
          ></div>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

const AccordionExpandDefault: React.FC<{
  item: any;
  setSelectedTemplate: any;
  selectedTemplate: any;
  createPayload: any;
  setInputValue: any;
  inputValues: any;
}> = ({
  item,
  setSelectedTemplate,
  selectedTemplate,
  createPayload,
  setInputValue,
  inputValues,
}) => {
  const { theme } = useContext(ThemeContext);

  const str = item.components[0]?.text;

  // Split the string into lines and handle components enclosed within double curly braces
  const parts = str.split('\n').map((line, index) => {
    const lines = line.split(/(\{\{\d+\}\})/).map((part, index) => {
      // Check if the part matches the pattern {{number}}
      if (part.match(/\{\{\d+\}\}/)) {
        // If it matches, render it as a separate component
        const number = part.match(/\d+/)?.[0];
        return (
          <>
            <input
              value={inputValues[`${item.name}_${number}`]}
              onChange={(e) => setInputValue(e.target.value, item.name, number)}
              style={{
                background: '#ECF0F4',
                border: '1px #29346280 solid',
                borderRadius: 6,
                ...theme.fontConfig.regular,
              }}
            />
          </>
        );
      } else {
        // If it doesn't match, return it as a text
        return (
          <span
            style={{
              ...theme.fontConfig.regular,
            }}
          >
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
  const previewArray = [];
  const placeHolderArray = item.components[0]?.example.body_text?.[0] || [];

  const preview = str.split('\n').map((line, index) => {
    line.split(/(\{\{\d+\}\})/).map((part, index) => {
      // Check if the part matches the pattern {{number}}
      if (part.match(/\{\{\d+\}\}/)) {
        // If it matches, render it as a separate component
        const number = part.match(/\d+/)[0];

        placeHolderArray[number - 1] &&
          previewArray.push(placeHolderArray[number - 1]);
      } else {
        previewArray.push(part);
      }
    });
  });

  return (
    <div style={{ marginBottom: 16 }}>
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
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            borderRadius: '8px 8px 0px 0px',
            borderRight: '2px #6BBE4E solid',
            borderTop: '2px #6BBE4E solid',
            borderLeft: '2px #6BBE4E solid',
            borderBottom: '1px #DFE0E0 solid',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'row',
            }}
          >
            <img
              style={{ paddingRight: 16 }}
              src={SHARED_SVGS.CheckBoxGreenSVG}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: '#1D1D22',
                  ...theme.fontConfig.semiBold,
                }}
              >
                {parseTemplate(item.name)}
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: '#676769',
                  ...theme.fontConfig.regular,
                  // visibility: 'hidden',
                }}
              >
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

        <AccordionDetails
          style={{
            textAlign: 'left',
            backgroundColor: 'white',
            padding: 20,
            borderRight: '2px #6BBE4E solid',
            borderBottom: '2px #6BBE4E solid',
            borderLeft: '2px #6BBE4E solid',
            borderRadius: '0px 0px 8px 8px',
          }}
        >
          <div
            style={{
              background: '#ECF0F4',
              padding: 24,
              borderRadius: 8,
              // display: 'flex',
              // flexDirection: 'row',
            }}
          >
            {parts}
          </div>
          <Button
            onClick={createPayload}
            variant="contained"
            style={{
              marginTop: 8,
              backgroundColor: '#4481B4',
              borderRadius: 54,
              ...theme.fontConfig.semiBold,
              fontSize: 14,
              padding: 2,
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            Send Template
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
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [inputValues, setInputvalues] = useState({});

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
    setInputvalues({});
  };
  const pubnub = usePubNub();

  const { publishMessage, publishBotMessage } = usePublishMessage(pubnub);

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
    getTemplatesAPI({ sellerWorkspaceId });
  }, []);
  const channel = useAppSelector(getCurrentChannel);

  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const { type, suggestions, timetoken } = actionDrawer;

  const createPayload = () => {
    const messageId = uuid.v4() as string;
    const parameterData = [];
    Object.keys(inputValues)
      .sort()
      .map((nameNumberKey) => {
        if (nameNumberKey.includes(selectedTemplate))
          parameterData.push({
            type: 'text',
            text: inputValues[nameNumberKey],
          });
      });
    const templateData: TemplateFormat = {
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

    const textData = getTemplatesResponse?.data
      ?.find((item) => item?.data?.name === selectedTemplate)
      ?.data?.components?.[0]?.text?.split(/(\{\{\d+\}\})/)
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

    const message: MessagePayload = {
      cId: channelId,
      sId: userId,
      type: MessageType.WHATSAPP_TEMPLATE,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        email: userDetails?.email,
        id: userDetails?.id,
      },
      chnType: channel?.channelType,
      _v: 2,
      template: templateData,
      text: textData.join(''),
    };

    publishMessage(channelId, message, userId).then(() => {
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
      <div className="chat-drawer-main" style={{}}>
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              Send template to
            </span>
            <span className="sub-heading">
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div style={headerStyle}>Select a template from below</div>
        <div className="contents">
          {getTemplatesResponse?.isSuccess &&
          getTemplatesResponse?.data?.length !== 0 ? (
            getTemplatesResponse?.data
              ?.filter((i) => i?.data?.name?.includes('custom'))
              ?.map((item) => {
                if (selectedTemplate === item?.data?.name) {
                  return (
                    <AccordionExpandDefault
                      item={item?.data}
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
    </DrawerWrapper>
  );
};
