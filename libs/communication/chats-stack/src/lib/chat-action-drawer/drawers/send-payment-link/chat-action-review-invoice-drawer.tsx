import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, ToastType, TostMsg, colors } from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import _ from 'lodash';
import { PendingInvoiceList } from './pending-invoice-list';
import { Toast } from '@zonofi/seller-design-system';

export const ChatActionReviewInvoiceDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const currentChannel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useLazyGetInvoiceListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [toastMsg, setToastMsg] = React.useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const { open, customerId, suggestions } = actionDrawer;
  const { id, channelName, emojiId } = currentChannel || {};

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` for`}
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
        <div className="review-view">
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: theme.text.primary,
              padding: 12,
            }}
          >
            Invoices sent for payment request
          </div>
          <div className="panel">
            <PendingInvoiceList
              invoiceIds={suggestions}
              isReview={true}
              setToastMsg={setToastMsg}
            />
          </div>
        </div>
      </main>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
