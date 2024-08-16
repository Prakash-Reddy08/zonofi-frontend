import React, { useContext, useMemo, useEffect } from 'react';
import './order-card.scss';
import {
  InvoiceMessage,
  OrderImportSourceEnum,
  OrderMessage,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspace,
  updateChatActionDrawer,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useGetLoggedInUserType,
  OrderStatusEnum,
  MessageType,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, Theme, globalStyles } from '@zonofi/shared';
import _ from 'lodash';
import { Button } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { getOrderCardVariant, MessageCard } from '@zonofi/pubnub-common';
import { ChatActionType, MessageAction } from '@zonofi/common';

interface OrderCardProps {
  data: string | OrderMessage | InvoiceMessage;
  type?: MessageType;
  isOwn: boolean;
  actions?: MessageAction;
  isReply?: boolean;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  text: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: theme.text.tertiary,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
    lineHeight: '20px',
    letterSpacing: -0.12,
  },
  dateTimeText: {
    ...theme.fontConfig.regular,
    fontSize: 10,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
    borderRadius: 2,
    padding: '0px 6px 0px 6px',
    color: theme.text.tertiary,
    // backgroundColor: '#DBE1EA',
  },
  textBlack: {
    color: 'black',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  container: {
    display: 'flex',
    ...globalStyles.flexRow,
    // borderRadius: 4,
    cursor: 'pointer',
    paddingInline: 8,
    paddingLeft: 16,
    paddingBlock: 12,
    // borderBottom: '1px #DFE0E0 solid',
  },
  unreadCount: {
    ...theme.fontConfig.semiBold,
    color: '#FFFFFF',
    backgroundColor: theme.secondary,
    borderRadius: 6,
    paddingInline: 2,
    paddingBottom: 2,
    paddingBlock: 2,
    marginLeft: 4,
    marginRight: 4,
    width: 16,
    height: 14,
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    paddingInline: 4,
    paddingRight: 6,
    ...theme.fontConfig.semiBold,
    fontSize: 10,
    letterSpacing: -0.1,
    lineHeight: '12px',
    textTransform: 'uppercase',
    borderRadius: 3,
    background: '#E4D9FF',
    color: '#4600FF',
    display: 'flex',
    alignSelf: 'flex-start',
  },
});

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  type,
  isOwn,
  actions = {},
  isReply = false,
}) => {
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;

  const variant = useMemo(() => {
    if (!_.isUndefined(type)) return type;
    if (order?.isModified && order?.status === OrderStatusEnum.ADDING_ITEMS)
      return 'modified';
    return getOrderCardVariant(order?.status || '');
  }, [order, type]);

  const workspace = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const loadingButton: Record<string, boolean> = {};

  const { theme } = React.useContext(ThemeContext);

  const styles = getStyles(theme);

  const onButtonClick = (buttonId: string) => {
    switch (buttonId) {
      case 'viewOrder':
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.VIEW_ORDER,
            entityId:
              order?.orderType === OrderImportSourceEnum.MANUAL
                ? String(order?.orderId)
                : order?.poFileId || order?.poNumber,
            customerId: order?.inviteId || '',
            animations:
              actionDrawer.type === ChatActionType.NONE ? true : false,
          })
        );
        break;
      case 'viewInvoice':
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.VIEW_INVOICE,
            entityId: invoice?.invoiceId,
            animations:
              actionDrawer.type === ChatActionType.NONE ? true : false,
            customerId: invoice?.inviteId || '',
          })
        );
        break;
      case 'createInvoice':
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.CREATE_INVOICE,
            entityId: String(order?.orderId),
            customerId: order?.inviteId || '',
          })
        );
        break;
      case 'downloadInvoice':
        downloadInvoiceAPI({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspace?.id,
          body: {
            invoiceIds: [invoice?.invoiceId],
            downloadFormat: 'text/csv',
            includePayment: true,
            includeHeaders: true,
            startDate: '',
            endDate: '',
            downloadType: 'AIOCD',
          },
        });
        break;
      default:
        break;
    }
  };

  const loggedInUserType = useGetLoggedInUserType();

  const sellerName = useMemo(() => {
    if (
      loggedInUserType === 'principal' ||
      loggedInUserType === 'cfa' ||
      loggedInUserType === 'sales'
    ) {
      return workspace?.spaceName;
    }
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName;
    }
    return '';
  }, [loggedInUserType, workspace, selectedPrincipal]);

  const cardData = MessageCard(data)[variant];

  useMemo(() => {
    loadingButton['downloadInvoice'] = downloadInvoiceAPIResponse?.isLoading;
  }, [downloadInvoiceAPIResponse]);

  useEffect(() => {
    if (
      downloadInvoiceAPIResponse?.isSuccess &&
      downloadInvoiceAPIResponse?.data
    ) {
      const blob = new Blob([downloadInvoiceAPIResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${invoice?.invoiceNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceAPIResponse]);

  return cardData ? (
    isReply ? (
      <div className="msg">
        <span
          style={{ ...theme.fontConfig.semiBoldRegFW }}
          className="reply-view comms-font-size-medium"
        >
          <COMMS_SVGS.MsgImage />
          {`🏠 ${sellerName}`}
        </span>
        <div className="dashed-line" />
        <div
          className="comms-font-size-medium"
          style={theme.fontConfig.semiBoldRegFW}
        >
          {cardData?.title}...
        </div>
      </div>
    ) : (
      <div className="msg">
        <div className={`card ${isOwn ? 'card__isOwn' : ''}`}>
          {cardData?.image && (
            <div className="image-container">
              <img src={cardData?.image} className="image" alt={variant} />
              {cardData?.user && (
                <div
                  style={{
                    ...styles.tag,
                    marginRight: 4,
                    backgroundColor: 'rgb(250, 196, 183)',
                    color: 'rgb(123, 56, 38)',
                    padding: '2px 6px',
                    ...theme.fontConfig.semiBold,
                    textTransform: 'none',
                  }}
                  className="tag"
                >
                  Order Created By {cardData?.user?.firstName} - Sales Rep
                </div>
              )}
            </div>
          )}
          <div
            className="content"
            style={
              _.isUndefined(cardData?.buttons) || _.isEmpty(cardData?.buttons)
                ? { border: 'none' }
                : {}
            }
          >
            <span
              style={{ ...theme.fontConfig.semiBoldRegFW }}
              className="comms-font-size-medium"
            >
              {`🏠 ${sellerName}`}
            </span>

            <div className="dashed-line" />

            {cardData?.title && (
              <div
                className="text comms-font-size-medium"
                style={theme.fontConfig.semiBoldRegFW}
              >
                {cardData?.title}
              </div>
            )}
            {cardData?.subHeading && (
              <div
                className="text comms-font-size-regular"
                style={theme.fontConfig.regular}
              >
                {cardData?.subHeading}
              </div>
            )}

            {cardData?.requirement && (
              <div>
                <span
                  className="text comms-font-size-medium"
                  style={theme.fontConfig.semiBoldRegFW}
                >
                  {`Your requirement is`}
                </span>
                <br></br>
                <div
                  className="comms-font-size-regular"
                  style={{
                    ...theme.fontConfig.regular,
                    marginTop: 16,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {cardData?.requirement}
                </div>
              </div>
            )}

            {cardData?.data && (
              <div>
                {cardData?.data?.map(({ key, value }, index) => (
                  <div className="item comms-font-size-regular" key={index}>
                    <span style={theme.fontConfig.regular}>
                      {key}
                      <span style={theme.fontConfig.semiBoldRegFW}>
                        {value}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {(cardData?.data || [])?.length > 0 && (
              <div
                className="text comms-font-size-regular"
                style={theme.fontConfig.regular}
              >
                <br />
                {`Team ${sellerName}`}
              </div>
            )}
          </div>
          {cardData?.buttons?.length !== 0 && (
            <div className="button-container">
              {cardData?.buttons
                ?.filter(({ condition }) => condition)
                ?.map(({ id, text, color = theme.secondary }, index) => {
                  const isLoading = loadingButton[id];
                  return (
                    <Button
                      variant="text"
                      key={index}
                      style={{
                        ...theme.fontConfig.semiBold,
                        color,
                        borderBottomWidth:
                          index === (cardData?.buttons || [])?.length - 1
                            ? 0
                            : 1,
                      }}
                      onClick={() => onButtonClick(id)}
                      className="comms-font-size-regular"
                      disabled={isLoading || Object.keys(actions).includes(id)}
                    >
                      {isLoading ? 'Please Wait...' : text}
                    </Button>
                  );
                })}
            </div>
          )}
        </div>
        {variant === 'requirement' && (
          <div
            className={`card ${isOwn ? 'card__isOwn' : ''}`}
            style={{ marginTop: 4, padding: 16 }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontStyle: 'italic',
                fontSize: 14,
                letterSpacing: -0.14,
              }}
              aria-label=""
              role="img"
            >
              💥📄Note: Copy and send this message to get instant estimate.
              Order would be created after your confirmation.💥
            </span>
          </div>
        )}
      </div>
    )
  ) : null;
};
