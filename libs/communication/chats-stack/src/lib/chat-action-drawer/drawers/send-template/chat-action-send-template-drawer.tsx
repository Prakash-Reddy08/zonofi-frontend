import React, { useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { MessageType, ThemeContext, colors } from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

import { COMMS_SVGS } from '@zonofi/communication-components';
import { DrawerWrapper } from '../../drawer-wrapper';

interface ChatDrawerForSendTemplateProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

function AccordionExpandDefault() {
  return (
    <div>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={
            <></> //   <ExpandMoreIcon style={{ color: '#4481B4' }} />
          }
          // aria-controls="panel1-content"
          // id="panel1-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
          }}
        >
          {/* <ExpandMoreIcon style={{ color: '#4481B4' }} /> */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ fontWeight: 600 }}>Welcome Message</div>

            <div>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. ...
            </div>
          </div>
        </AccordionSummary>

        <AccordionDetails
          style={{
            textAlign: 'left',
            backgroundColor: '#ECF0F4',
            padding: 20,
          }}
        >
          {`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Nulla
            facilisi cras fermentum odio eu feugiat. Iaculis urna id volutpat
            lacus laoreet non curabitur. Fames ac turpis egestas sed tempus urna
            et pharetra. Donec et odio pellentesque diam. Egestas erat imperdiet
            sed euismod nisi porta lorem mollis. Amet est placerat in egestas.
            Massa sed elementum tempus egestas sed. Augue ut lectus arcu
            bibendum at varius.`}
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<>Expand</>}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>Header</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}

export const ChatDrawerForSendTemplate: React.FC<
  ChatDrawerForSendTemplateProps
> = ({ publishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const headerStyle: React.CSSProperties = {
    fontSize: 16,
    ...theme.fontConfig.semiBold,
    margin: 16,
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
        <div className="contents">{AccordionExpandDefault()}</div>
      </div>
    </DrawerWrapper>
  );
};
