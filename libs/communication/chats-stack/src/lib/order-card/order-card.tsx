import React, { useContext, useMemo } from 'react';
import './order-card.scss';
import { OrderCardData } from './order-card-data';
import {
  InvoiceMessage,
  MessageAction,
  OrderMessage,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  MessageType,
  OrderStatusEnum,
  ThemeContext,
} from '@zonofi/shared';
import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { Button } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface OrderCardProps {
  data: OrderMessage | InvoiceMessage;
  onActionButton?: (type: ChatActionType) => void;
  type?: MessageType;
  isOwn: boolean;
  buttonIsLoading: {
    [key: string]: boolean;
  };
  text?: string;
  actions?: MessageAction;
  isReply?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  data,
  onActionButton,
  type,
  isOwn,
  buttonIsLoading,
  actions = {},
  isReply = false,
}) => {
  const { theme } = useContext(ThemeContext);
  const variant = useMemo(() => {
    if (!_.isUndefined(type)) return type;
    if (
      (data as OrderMessage)?.isModified &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    )
      return 'modified';
    return getOrderCardVariant(data?.status || '');
  }, [data, type]);
  const workspace = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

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

  const cardData = OrderCardData(
    theme,
    data,
    onActionButton,
    loggedInUserType,
    buttonIsLoading
  )[variant];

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
            <div>
              <img src={cardData.image} alt={variant} />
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
            {cardData?.subHeading}
            {cardData?.subTitle && (
              <div
                className="text comms-font-size-regular"
                style={theme.fontConfig.semiBoldRegFW}
              >
                {cardData?.subTitle}
              </div>
            )}
            {cardData?.infoSection1 && (
              <div>
                {cardData?.infoSection1?.map(({ key, value }, index) => (
                  <div className="item comms-font-size-regular" key={index}>
                    <span style={theme.fontConfig.regular}>{key}</span>
                    <span style={theme.fontConfig.semiBoldRegFW}>{value}</span>
                  </div>
                ))}
              </div>
            )}

            {cardData?.footerText && (
              <div
                className="text comms-font-size-regular"
                style={theme.fontConfig.regular}
              >
                <br />
                {cardData?.footerText}
              </div>
            )}
          </div>
          {cardData?.buttons?.length !== 0 && (
            <div className="button-container">
              {cardData?.buttons?.map(
                (
                  { id, text, onClick, color = theme.secondary, isLoading },
                  index
                ) => (
                  <Button
                    variant="text"
                    key={index}
                    style={{
                      ...theme.fontConfig.semiBold,
                      color,
                      borderBottomWidth:
                        index === cardData?.buttons?.length - 1 ? 0 : 1,
                    }}
                    onClick={onClick}
                    className="comms-font-size-regular"
                    disabled={isLoading || Object.keys(actions).includes(id)}
                  >
                    {isLoading ? 'Please Wait...' : text}
                  </Button>
                )
              )}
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
