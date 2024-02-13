import React, { useMemo } from 'react';
import Icon from 'react-native-easy-icon';
import './order-card.scss';
import Parser from 'html-react-parser';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { displayData } from './display-data';
import { OrderMessage } from '@zonofi/seller-rtk-store';
import { OrderStatusEnum, currencyFormat } from '@zonofi/shared';

interface OrderCardProps {
  data: OrderMessage;
}

export const OrderCard: React.FC<OrderCardProps> = ({ data }) => {
  const variant = useMemo(() => {
    switch (data?.addInfo?.status) {
      case OrderStatusEnum.CREATED:
        return 'addingItems';
      case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
        return 'submitted';
      case OrderStatusEnum.APPROVED:
        return 'approved';
      case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
        return 'waitingForCNF';
      case OrderStatusEnum.CONFIRMED:
        return 'confirmed';
      case OrderStatusEnum.BILLED:
        return 'billed';
      default:
        return 'submitted';
    }
  }, [data?.addInfo?.status]);

  const getValue = (keys: string[]) => {
    let value = data;

    for (const key of keys) {
      value = value?.[key];
    }

    return (value as unknown as string) || '-';
  };

  const cardData = useMemo(() => {
    const values = displayData(data?.addInfo?.orderId, data?.addInfo?.inviteId)[
      variant
    ];
    const { header, information, tag, buttons } = values;

    return {
      header: header.replace
        ? header.text.replace('X', getValue(header.replace))
        : header.text,
      information: information.map(({ key, value, type }) => ({
        key,
        value:
          type === 'amount'
            ? currencyFormat.format(Number(getValue(value) || '0'))
            : getValue(value),
      })),
      tag,
      buttons,
    };
  }, [data.addInfo, variant]);

  return (
    <div className="msg-card">
      <div className={`msg-card__header msg-card__header__${variant}`}>
        <div className="msg-card__bell-icon">
          <Icon
            name="notifications-outline"
            type="ionicon"
            color="#808285"
            size={16}
          />
        </div>
        <div className="msg-card__header__text">{Parser(cardData.header)}</div>
      </div>
      <div className="msg-card__content">
        <div className="msg-card__content__left">
          {cardData.information.map(({ key, value }, index) => (
            <div className="msg-card__content__left__item">
              {index === 0 ? <COMMS_SVGS.Order /> : <COMMS_SVGS.OrderDetail />}
              <span className="msg-card__content__left__item__key">{key}</span>
              <span className="msg-card__content__left__item__value">
                {value}
              </span>
            </div>
          ))}
          <div className="msg-card__content__left__buttons">
            {cardData.buttons.map(({ text, onClick }) => (
              <div
                className="msg-card__content__left__buttons__container"
                onClick={onClick}
              >
                <div className="msg-card__content__left__buttons__text">
                  {text}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="msg-card__content__right">
          <div
            className={`msg-card__content__right__tag msg-card__content__right__tag__${variant}`}
          >
            <div className="msg-card__content__right__tag__text">
              {cardData.tag}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
