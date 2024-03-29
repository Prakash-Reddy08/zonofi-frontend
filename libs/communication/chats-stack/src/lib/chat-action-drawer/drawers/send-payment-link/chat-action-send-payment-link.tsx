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
import { Theme, ThemeContext, colors } from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import Icon from 'react-native-easy-icon';
import { RequestPayment } from './request-payment';
import { PendingInvoiceList } from './pending-invoice-list';

export const ChatActionSendPaymentLink: React.FC = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);

  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const { open } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const [openCard, setOpenCard] = useState(0);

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
          <div
            className="accordion-item"
            onClick={() => setOpenCard(0)}
            style={openCard === 0 ? styles.borderOpen : styles.border}
          >
            <div className="header-card">
              <div className="title">
                <div style={styles.accordionTitle}>Request Payment</div>
                <div style={styles.accordionSubtitle}>
                  Enter the invoice amount and send the payment request. You can
                  also manage your QR code image from here to receive the
                  payment.
                </div>
              </div>
              <Icon
                type="fontisto"
                name={0 === openCard ? 'angle-up' : 'angle-down'}
                color={theme.secondary}
                size={20}
              />
            </div>
            {openCard === 0 && (
              <div className="panel">
                <RequestPayment />
              </div>
            )}
          </div>
          <div style={styles.orText}>Or</div>
          <div
            className="accordion-item"
            onClick={() => setOpenCard(1)}
            style={openCard === 1 ? styles.borderOpen : styles.border}
          >
            <div className="header-card">
              <div className="title">
                <div style={styles.accordionTitle}>Select Invoices</div>
                <div style={styles.accordionSubtitle}>
                  Select invoices and send the payment request.
                </div>
              </div>
              <Icon
                type="fontisto"
                name={1 === openCard ? 'angle-up' : 'angle-down'}
                color={theme.secondary}
                size={20}
              />
            </div>
            {openCard === 1 && (
              <div className="panel">
                <PendingInvoiceList />
              </div>
            )}
          </div>
        </div>
      </main>
    </DrawerWrapper>
  );
};

type styleKeys =
  | 'accordionTitle'
  | 'accordionSubtitle'
  | 'orText'
  | 'border'
  | 'borderOpen';

const getStyles = (theme: Theme): Record<styleKeys, React.CSSProperties> => ({
  accordionTitle: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 16,
  },
  accordionSubtitle: {
    ...theme.fontConfig.regular,
    color: colors.gray.primary,
    fontSize: 12,
    letterSpacing: -0.12,
  },
  orText: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 14,
    textAlign: 'center',
  },
  border: {
    border: '1px solid #dfe0e0',
  },
  borderOpen: {
    border: `1px solid ${theme.secondary}`,
    boxShadow: '0px 3px 6px #00000029',
  },
});
