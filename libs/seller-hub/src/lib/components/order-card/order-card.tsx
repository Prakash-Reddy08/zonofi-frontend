import React from 'react';
import './order-card.scss';
import { SVGS } from '../../assets';
import '../../conversations/_conversation-utils.scss';
import { MessageKebabMenu } from '../message-kebab-menu/message-kebab-menu';
export const OrderCardComp: React.FC = () => {
  return (
    <div className="order-card-comp">
      <div className="order-card-comp__header">
        <div className="order-card-comp__header-left">
          <span className="font-semibold order-card-comp__header-left-title">
            <img src={SVGS.CartBlue} alt="" />
            Order Placed
          </span>
          <div className={`order-card-comp-status-details`}>Draft</div>
        </div>
        <div className="order-card-comp__header-right">
          <div className="font-regular order-card-comp__header-right-time">
            <img src={SVGS.Clock} alt="" /> 12:32 PM
          </div>
          <MessageKebabMenu />
        </div>
      </div>
      <div className="order-card-comp__body-wrapper">
        <div className="order-card-comp-message-with-image">
          <img src={'https://picsum.photos/241/122'} alt="" className="" />
          <div className="message-with-image-message font-regular">
            Place Order
          </div>
        </div>
        <img src={SVGS.Whatsapp} alt="" width={24} />
      </div>
      <div className="order-card-comp__extra-details">
        <div className="order-card-comp__extra-details-item">
          <div className="order-card-comp__extra-details-item-heading">
            Order Id
          </div>
          <div className="order-card-comp__extra-details-item-value">#-</div>
        </div>
        <div className="order-card-comp__extra-details-item">
          <div className="order-card-comp__extra-details-item-heading">
            SKUs
          </div>
          <div className="order-card-comp__extra-details-item-value">05</div>
        </div>
        <div className="order-card-comp__extra-details-item">
          <div className="order-card-comp__extra-details-item-heading">
            Order Amount
          </div>
          <div className="order-card-comp__extra-details-item-value">
            ₹39,433
          </div>
        </div>
      </div>
      <div className="order-card-comp__footer">
        <span className="order-status font-regular">
          Your action is required!
        </span>
        <button className="btn btn-primary font-regular">
          Submit Order <img src={SVGS.ArrowDown} />
        </button>
      </div>
    </div>
  );
};
