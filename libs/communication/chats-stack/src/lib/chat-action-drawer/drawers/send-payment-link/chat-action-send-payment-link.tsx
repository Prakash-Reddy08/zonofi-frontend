import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import './send-payment.scss';
import { ThemeContext, colors } from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import Icon from 'react-native-easy-icon';
import { RequestPayment } from './request-payment';

interface Accordion {
  title: string;
  subTitle: string;
  content: JSX.Element;
}

export const ChatActionSendPaymentLink: React.FC = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = React.useContext(ThemeContext);

  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const { open, entityId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const [openCard, setOpenCard] = useState(0);

  const accordionData: Accordion[] = [
    {
      title: 'Request Payment',
      subTitle:
        'Enter the invoice amount and send the payment request. You can also manage your QR code image from here to receive the payment.',
      content: <RequestPayment />,
    },
    {
      title: 'Select Invoices',
      subTitle: 'Select invoices and send the payment request.',
      content: <div>Select Invoice</div>,
    },
  ];

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar
                size="x_mini"
                title={channelName}
                id={id}
                emoji={emojiId}
              />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="accordion-list">
          {accordionData.map(({ title, content, subTitle }, index) => (
            <div className="accordion-item" onClick={() => setOpenCard(index)}>
              <div className="header-card">
                <div className="title">
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      color: theme.text.primary,
                      fontSize: 16,
                    }}
                  >
                    {title}
                  </div>
                  <div
                    style={{
                      ...theme.fontConfig.regular,
                      color: colors.gray.primary,
                      fontSize: 12,
                      letterSpacing: -0.12,
                    }}
                  >
                    {subTitle}
                  </div>
                </div>
                <Icon
                  type="fontisto"
                  name={index === openCard ? 'angle-up' : 'angle-down'}
                  color={theme.secondary}
                  size={20}
                />
              </div>
              {openCard === index && <div className="panel">{content}</div>}
            </div>
          ))}
        </div>
      </main>
    </DrawerWrapper>
  );
};
