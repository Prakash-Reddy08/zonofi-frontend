import React, { forwardRef, Ref } from 'react';
import { ChatActionType, theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  BannerTypeKeys,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  OrderSubTag,
  PaymentSubTag,
  SupportSubTag,
  TemplateComponentsProps,
  chatStyles,
  useGetMessageData,
  useRenderComponent,
} from '@zonofi/chats-common';
import { DocumentView } from './document-view';
import {
  Button,
  MenuItem,
  Popper,
  MenuList,
  ClickAwayListener,
  Paper,
  Grow,
} from '@mui/material';
import { ImageView } from './image-view';
import './message-template.scss';
import { ReplyView } from './reply-view';
import { MessageTag } from './message-tag';
import { MessageBody } from './message-body';
import { Banner } from './banner';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { MessageTagPopover } from './message-tag-popover';
import {
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannel,
  store,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ApplyTagPopover } from './apply-tag-popover';

const MessageTemplateView = forwardRef(
  (props: MessageTemplateProps, ref: Ref<HTMLDivElement>) => {
    const { envelope, scrollToItem = () => {}, customStyles } = props;
    const {
      chat: { message: msgTheme },
    } = theme;

    const {
      variant,
      userName,
      userNameColor,
      seen,
      delivered,
      msgTime,
      buttons,
      template,
      isForwarded,
      repliedForMessage,
      tag,
      actionButton,
      connectedThread,
      failedToSend,
      bannerData,
      messageTag,
    } = useGetMessageData(envelope);

    const renderedComponents = useRenderComponent(
      template,
      bannerData,
      TemplateComponents(variant)
    );
    const currentChannel = useAppSelector(getCurrentChannel);
    const { customerId = '' } = currentChannel || {};

    const actionPress = (type: ChatActionType) => {
      dispatch(
        updateChatActionDrawer({
          open: true,
          type,
          customerId,
        })
      );
    };



    const paymentActions = [
      {
        text: 'Upload Payment',
        icon: (
          <img
            src={SHARED_SVGS.FileUpload}
            style={{ width: 10, height: 10, marginRight: 4 }}
          />
        ),
        onPress: () => {
          actionPress(ChatActionType?.UPLOAD_PAYMENT);
        },
      },
      {
        text: 'Send Payment Request',
        icon: (
          <img
            src={SHARED_SVGS.SendArrowBlack}
            style={{ width: 10, height: 10, marginRight: 4 }}
          />
        ),
        onPress: () => {
          actionPress(ChatActionType?.SEND_PAYMENT_REQUEST);
        },
      },
    ];

    const orderActions = [
      {
        text: 'Create Order',
        icon: (
          <img
            src={SHARED_SVGS.EditPencilIcon}
            style={{ width: 10, height: 10, marginRight: 4 }}
          />
        ),
        onPress: () => {
          actionPress(ChatActionType?.CREATE_ORDER);
        },
      },
      {
        text: 'Send Order',
        icon: (
          <img
            src={SHARED_SVGS.SendArrowBlack}
            style={{ width: 10, height: 10, marginRight: 4 }}
          />
        ),
        onPress: () => {
          actionPress(ChatActionType?.SEND_ORDER_RECEIPT);
        },
      },
    ];

    const orderExtraActions = [
      {
        text: 'Send Campaign',
        onPress: () => {
          actionPress(ChatActionType?.SEND_CAMPAIGNS);
        },
      },
      {
        text: 'Send Template',
        onPress: () => {
          actionPress(ChatActionType?.SEND_TEMPLATE);
        },
        
      },
      {
        text: 'Send Invoice',
        onPress: () => {
          actionPress(ChatActionType?.SEND_INVOICES);
        },
      },
      {
        text: 'Upload Dispatch',
        onPress: () => {
          actionPress(ChatActionType?.CREATE_DISPATCH_NOTES);
        },
      },
      {
        text: 'Send Dispatch',
        onPress: () => {
          actionPress(ChatActionType?.SEND_DISPATCH_NOTES);
        },
      },
      {
        text: 'Send Payment Receipt',
        onPress: () => {
          actionPress(ChatActionType?.SEND_PAYMENT_RECEIPT);
        },
      },
    ];

    const paymentExtraActions = [
      {
        text: 'Send Invoice',
        onPress: () => {
          actionPress(ChatActionType?.SEND_INVOICES);
        },
      },
      {
        text: 'Upload Invoice',
        onPress: () => {
          actionPress(ChatActionType?.CREATE_INVOICE);
        },
      },
      {
        text: 'Send Ledger',
        onPress: () => {
          actionPress(ChatActionType?.SEND_LEDGER);
        },
      },
      {
        text: 'Send Dispatch',
        onPress: () => {
          actionPress(ChatActionType?.SEND_DISPATCH_NOTES);
        },
      },
      {
        text: 'Upload Dispatch',
        onPress: () => {
          actionPress(ChatActionType?.CREATE_DISPATCH_NOTES);
        },
      },
      {
        text: 'Send Payment Receipt',
        onPress: () => {
          actionPress(ChatActionType?.SEND_PAYMENT_RECEIPT);
        },
      },
    ];

    const isOrderTag = Object.values(OrderSubTag).includes(
      messageTag?.sub_tag as OrderSubTag
    );
    const isPaymentTag = Object.values(PaymentSubTag).includes(
      messageTag?.sub_tag as PaymentSubTag
    );

    const isSupportTag = Object.values(SupportSubTag).includes(
      messageTag?.sub_tag as SupportSubTag
    );

    return (
      <div
        ref={ref}
        className={`message-template ${variant} ${envelope?.message?.type} ${
          connectedThread && 'have-reply'
        }`}
        style={{
          ...(customStyles || {}),
          background: failedToSend
            ? msgTheme.background.failure
            : msgTheme.background[variant],
        }}
      >
        {variant === 'receiver' && (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              className="user-name comms-font-size-small"
              style={{ ...chatStyles.fontSemiBold12, color: userNameColor }}
            >
              {userName}
            </div>
            {messageTag?.tag && (
              <>
                {(messageTag?.tag !== 'personal' ||
                  messageTag?.sub_tag !== 'null') && (
                  <div
                    style={{
                      height: 10,
                      width: 1,
                      backgroundColor: theme.text.secondary,
                      margin: '0 4px',
                      opacity: 0.5,
                    }}
                  />
                )}
                {messageTag?.tag !== 'personal' && (
                  <MessageTagNew tagKey={messageTag?.tag} />
                )}
                {messageTag?.sub_tag &&
                  messageTag?.sub_tag !== 'unknown' &&
                  messageTag?.sub_tag !== 'null' && (
                    <MessageTagNew tagKey={messageTag?.sub_tag} />
                  )}
                {(messageTag?.tag !== 'personal' ||
                  messageTag?.sub_tag !== 'null') && (
                    <ApplyTagPopover />
                  // <MessageTagPopover
                  //   content={
                  //     <div style={{ width: 250 }}>
                  //       <div className="header">
                  //         <h3>Tags</h3>
                  //         <a href="#" className="remove-all">
                  //           Remove All
                  //         </a>
                  //       </div>
                  //       <div className="info-box">
                  //         Well done! 🎉 Apply tags to quickly find the messages
                  //         that are important to you.
                  //       </div>
                  //       <div className="tag-list">
                  //         <div className="tag-item">
                  //           <div className="checkbox checked"></div>
                  //           <img
                  //             src={SHARED_SVGS.TagBlackIcon}
                  //             style={{ width: 16, height: 16 }}
                  //             className="tag-icon"
                  //           />
                  //           <span className="tag-name">Personal</span>
                  //         </div>
                  //         <div className="tag-item">
                  //           <div className="checkbox"></div>
                  //           <img
                  //             src={SHARED_SVGS.TagBlackIcon}
                  //             style={{ width: 16, height: 16 }}
                  //             className="tag-icon"
                  //           />
                  //           <span className="tag-name">Business</span>
                  //         </div>
                  //         <div className="tag-item">
                  //           <div className="checkbox checked"></div>
                  //           <img
                  //             src={SHARED_SVGS.TagBlackIcon}
                  //             style={{ width: 16, height: 16 }}
                  //             className="tag-icon"
                  //           />
                  //           <span className="tag-name">Invoice</span>
                  //         </div>
                  //         <div className="tag-item">
                  //           <div className="checkbox"></div>
                  //           <img
                  //             src={SHARED_SVGS.TagBlackIcon}
                  //             style={{ width: 16, height: 16 }}
                  //             className="tag-icon"
                  //           />
                  //           <span className="tag-name">Payment</span>
                  //         </div>
                  //         <div className="tag-item">
                  //           <div className="checkbox"></div>
                  //           <img
                  //             src={SHARED_SVGS.TagBlackIcon}
                  //             style={{ width: 16, height: 16 }}
                  //             className="tag-icon"
                  //           />
                  //           <span className="tag-name">Dispatch</span>
                  //         </div>
                  //       </div>
                  //       <div className="footer">
                  //         <a href="#">+ Add</a>
                  //         <a href="#">Manage</a>
                  //       </div>
                  //     </div>
                  //   }
                  //   position="bottom"
                  // />
                )}
              </>
            )}
          </div>
        )}
        {isForwarded && (
          <div
            className="forwarded-msg comms-font-size-small"
            style={chatStyles.fontRegular10SecondaryItalic}
          >
            <ChatSVGS.Forward
              height={16}
              width={16}
              color={theme.text.secondary}
            />
            Forwarded
          </div>
        )}
        {repliedForMessage && (
          <ReplyView envelope={repliedForMessage} scrollToItem={scrollToItem} />
        )}
        <MessageTag text={tag} />
        {renderedComponents}
        {actionButton && (
          <div
            className="wa-action comms-font-size-regular"
            onClick={actionButton?.onPress}
            style={
              actionButton?.color === 'green'
                ? { borderColor: '#6BBE4E', color: '#6BBE4E' }
                : { borderColor: '#4500ff', color: '#4500ff' }
            }
          >
            {actionButton?.text}
            <Icon
              {...(actionButton?.color === 'green'
                ? {
                    name: 'checkcircle',
                    type: 'antdesign',
                    color: '#6BBE4E',
                  }
                : {
                    name: 'paper-airplane',
                    type: 'octicon',
                    color: '#4500ff',
                  })}
              style={{ transform: 'translateY(1px)' }}
              size={14}
            />
          </div>
        )}
        {variant === 'sender' && failedToSend && (
          <div className="chat-flexRowAlCenter message-failure">
            <img src={ChatSVGS.WarningRed} className="message-failure-icon" />
            <span
              className="comms-font-size-small message-failure-text"
              style={theme.fontConfig.regular}
            >
              Failed to send
            </span>
          </div>
        )}
        <span
          className="chat-flexRowAlCenter message-footer comms-font-size-mini"
          style={{
            ...chatStyles.fontRegular10Secondary,
            marginBottom: buttons.length > 0 ? 8 : 0,
          }}
        >
          {variant === 'sender' && (
            <>
              <ChatSVGS.Eye
                height={6}
                width={12}
                color={theme.text.secondary}
              />
              {`${seen}/${delivered}`}
              <Icon
                name="dot-single"
                type="entypo"
                size={12}
                color={theme.text.secondary}
              />
            </>
          )}
          {msgTime}
          {variant === 'receiver' && envelope?.message?.type === 'text' && (
            <>
              {' '}
              <div
                style={{
                  height: 10,
                  width: 1,
                  backgroundColor: theme.text.secondary,
                  margin: '0 4px',
                  opacity: 0.5,
                }}
              />
              <WhatssappAccountTag
                displayName={
                  envelope?.message?.waConfig?.displayName ||
                  envelope?.message?.waConfig?.whatsappPhoneNo
                }
              />
            </>
          )}
        </span>
        {messageTag?.tag &&
          messageTag?.sub_tag !== 'null' &&
          messageTag?.sub_tag && !isSupportTag && (
            <>
              {' '}
              <div
                style={{
                  width: '100%',
                  height: 1,
                  backgroundColor: '#E5E5E5',
                  margin: '8px 0',
                }}
              />
              <span
                style={{ display: 'flex', padding: 10, alignItems: 'center' }}
              >
                {isOrderTag &&
                  orderActions.map((action) => (
                    <ActionButtonOnMessage
                      icon={action.icon}
                      text={action.text}
                      onPress={action.onPress}
                    />
                  ))}
                {isPaymentTag &&
                  paymentActions.map((action) => (
                    <ActionButtonOnMessage
                      icon={action.icon}
                      text={action.text}
                      onPress={action.onPress}
                    />
                  ))}
                <ActionsOptionsPopover paymentExtraActions={paymentExtraActions} orderExtraActions={orderExtraActions} isPaymentTag={isPaymentTag} isOrderTag={isOrderTag} />
              </span>
            </>
          )}
        <div className="button-container">
          {buttons?.map(
            (
              {
                text,
                onPress,
                color = theme.text.highlight,
                isLoading = false,
                disabled = false,
              },
              index
            ) => {
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    ...chatStyles.fontSemiBold14Highlight,
                    color: disabled ? theme.text.secondary : color,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                  }}
                  onClick={onPress}
                  className="comms-font-size-regular"
                  disabled={disabled}
                >
                  {isLoading ? 'Please Wait...' : text}
                </Button>
              );
            }
          )}
        </div>
      </div>
    );
  }
);

const TemplateComponents = (
  variant: MessageVariant
): TemplateComponentsProps => ({
  header: (_: string, text: string) => (
    <div
      className={`message-header message-header-${variant} comms-font-size-regular`}
      style={chatStyles.fontSemiBold14Primary}
    >
      {text}
    </div>
  ),
  image: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className={`message-header message-header-${variant} comms-font-size-regular`}
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ link, filename }, index) => (
        <ImageView
          key={index}
          link={link}
          filename={filename}
          templateName={templateName}
        />
      ))}
    </div>
  ),
  body: (_: string, text: string) => <MessageBody text={text} />,
  document: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className="message-header comms-font-size-medium"
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ link, filename }, index) => (
        <DocumentView
          key={index}
          link={link}
          filename={filename || templateName}
        />
      ))}
    </div>
  ),
  banner: (type: string, text: string) => (
    <Banner type={type as BannerTypeKeys} timetoken={text} />
  ),
  button: (_x: string, _y: string) => null,
});

export const MessageTemplate = React.memo(MessageTemplateView);

const tagDataMap = {
  business: {
    backgroundColor: '#8C8C8C',
    displayText: 'Business',
  },
  personal: {
    backgroundColor: '#8C8C8C',
    displayText: 'Personal',
  },
  urgent: {
    backgroundColor: '#8C8C8C',
    displayText: 'Urgent',
  },
  order: {
    backgroundColor: '#DD360C',
    displayText: 'Order',
  },
  payment: {
    backgroundColor: '#2ABB7F',
    displayText: 'Payment',
  },
};

const MessageTagNew: React.FC<any> = ({ tagKey }) => {
  const { theme } = React.useContext(ThemeContext);

  if (!tagKey) return null;

  const isOrderTag = Object.values(OrderSubTag).includes(tagKey as OrderSubTag);
  const isPaymentTag = Object.values(PaymentSubTag).includes(
    tagKey as PaymentSubTag
  );
  const isSupportTag = Object.values(SupportSubTag).includes(tagKey as SupportSubTag);

  const formatTagText = (text: string) => {
    return text
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  //@ts-ignore
  const tagData = tagDataMap[tagKey];
  const displayText = isOrderTag
    ? formatTagText(tagKey)
    : isPaymentTag
    ? formatTagText(tagKey)
    : isSupportTag
    ? formatTagText(tagKey)
    : tagData?.displayText || 'Unknown';
  const backgroundColor = isOrderTag
    ? '#DD360C'
    : isPaymentTag
    ? '#2ABB7F'
    : tagData?.backgroundColor || '#8C8C8C';

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        color: 'white',
        ...theme.fontConfig.semiBold,
        padding: '2px 4px',
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        marginLeft: 4,
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img src={SHARED_SVGS.TagWhiteIcon} style={{ width: 10, height: 10 }} />
      <span>{displayText}</span>
    </div>
  );
};

const WhatssappAccountTag: React.FC<any> = ({ displayName }) => {
  const { theme } = React.useContext(ThemeContext);

  const capitalizeWords = (str: string) => {
    return str
      ?.split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
    <div
      style={{
        color: '#595959',
        ...theme.fontConfig.regular,
        fontSize: 16,
        padding: '2px 4px',
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        maxWidth: 150,
        marginLeft: 4,
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img src={SHARED_SVGS.LeftDown} style={{ width: 10, height: 10 }} />
      <span
        style={{
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {' '}
        {capitalizeWords(displayName)}
      </span>
    </div>
  );
};

const ActionButtonOnMessage: React.FC<any> = ({ text, onPress, icon }) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <span
      className="action-button-message"
      style={{
        ...theme.fontConfig.regular,
        fontSize: 10,
        marginRight: 4,
        cursor: 'pointer',
        color: '#000000',
        border: '1px solid #D9D9D9',
        padding: '4px 8px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
      onClick={onPress}
    >
      {icon} {text}
    </span>
  );
};

const ActionsOptionsPopover: React.FC<any> = ({paymentExtraActions, orderExtraActions, isPaymentTag, isOrderTag}) => {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }
    setOpen(false);
  };

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div>
      <Button
        ref={anchorRef}
        onClick={handleToggle}
        style={{
          minWidth: 'unset',
          padding: '4px 8px',
          border: '0px solid #D9D9D9',
          borderRadius: 4,
          color: '#000000',
          textTransform: 'none',
          fontSize: 10,
        }}
      >
        <img
          src={SHARED_SVGS.KebabMenuIcon}
          style={{ width: 12, height: 12, marginRight: 4 }}
        />
      </Button>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        disablePortal
        sx={{ zIndex: 9999999 }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom-start' ? 'left top' : 'left bottom',
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList
                  autoFocusItem={open}
                  id="composition-menu"
                  aria-labelledby="composition-button"
                  onKeyDown={handleListKeyDown}
                >
                  
                {isPaymentTag && paymentExtraActions.length > 0 && paymentExtraActions.map((action) => (
                  <MenuItem
                    onClick={action.onPress}
                    className="comms-font-size-regular"
                    sx={{
                      '&.MuiMenuItem-root:hover': {
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                      },
                      ...theme.fontConfig.regular,
                    }}

                  >
                    {action.text}
                  </MenuItem>
                ))}
                 {isOrderTag && orderExtraActions.length > 0 && orderExtraActions.map((action) => (
                  <MenuItem
                    onClick={action.onPress}
                    className="comms-font-size-regular"
                    sx={{
                      '&.MuiMenuItem-root:hover': {
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                      },
                      ...theme.fontConfig.regular,
                    }}

                  >
                    {action.text}
                  </MenuItem>
                ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </div>
  );
};
