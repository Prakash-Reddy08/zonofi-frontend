import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface PaymentRequestCardProps {
  isOwn: boolean;
}

export const PaymentRequestCard: React.FC<PaymentRequestCardProps> = ({
  isOwn,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="payment-request">
      {/* <div className={`card ${isOwn ? 'card__isOwn' : ''}`}>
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
        </div>
        {cardData?.buttons?.length !== 0 && (
          <div className="button-container">
            {cardData?.buttons?.map(
              (
                { id, text, onClick, color = theme.secondary, isLoading },
                index
              ) => (
                <button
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
                </button>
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
            💥📄Note: Copy and send this message to get instant estimate. Order
            would be created after your confirmation.💥
          </span>
        </div>
      )} */}
    </div>
  );
};
