import React, { useEffect } from 'react';
import { Scheme } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ActionCardWrapper } from './action-card-wrapper';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

interface ChatActionSchemeCardProps {
  scheme: Scheme;
  onCheckUnCheck: (id: Scheme) => void;
  isSelected?: boolean;
  isReview?: boolean;
  updatePrice?: (schemeId: number, newPrice: string) => void;
}

export const ChatActionSchemeCard: React.FC<ChatActionSchemeCardProps> = ({
  scheme,
  isSelected,
  onCheckUnCheck,
  isReview,
  updatePrice,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [isEdit, setIsEdit] = React.useState(false);
  const [price, setPrice] = React.useState((scheme?.pts / 100).toFixed(2));

  const onSaveEdit = () => {
    if (price?.length > 0) {
      updatePrice(scheme?.id, price);
    }
    setIsEdit(false);
  };

  useEffect(() => {
    setPrice((scheme?.pts / 100).toFixed(2));
  }, [scheme?.pts, isEdit]);

  // const promotion = useMemo(() => {
  //   if (product?.promotions?.length > 0) {
  //     const item = product?.promotions[0];
  //     if (item.promotionType === SchemeTypes.BUYXGETY) {
  //       return `Order ${item.minQtyASC} quantity and get ${item.freeQtyASC} free`;
  //     } else {
  //       return `Order ${item.minQtyASC} quantity, get ${item.discount}% off`;
  //     }
  //   }
  //   return '';
  // }, [product?.promotions]);

  return (
    <ActionCardWrapper selected={isSelected}>
      <span
        style={{
          ...theme.fontConfig.regular,
          color: colors.gray.primary,
          fontSize: 12,
          marginBottom: 3,
        }}
      >
        SKU: {scheme?.sku}
        <span
          style={{
            backgroundColor: scheme?.enabled ? '#4F9E521A' : '#EA05001A',
            color: scheme?.enabled ? '#4F9E52' : '#EA0500',
            borderRadius: 2,
            ...theme.fontConfig.semiBold,
            letterSpacing: 1.2,
            paddingBlock: 1,
            paddingInline: 4,
            fontSize: 10,
            marginLeft: 8,
          }}
        >
          {scheme?.enabled ? 'ACTIVE' : 'INACTIVE'}
        </span>
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 14,
          marginBottom: 3,
          color: theme.secondary,
          textDecoration: 'underline',
        }}
      >
        {scheme?.title}
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'end',
        }}
      >
        <span
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Scheme Code: {scheme?.id}
        </span>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors.gray.primary}
          size={14}
        />
        <span
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          MOQ: {scheme?.minimumQty}
        </span>
      </div>
      <div
        style={{
          background: colors.gray.opacity20,
          height: 1,
          width: '100%',
          marginTop: 8,
          marginBottom: 8,
        }}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {!isReview &&
            (isSelected ? (
              <COMMS_SVGS.CheckboxChecked
                style={{
                  marginRight: 10,
                  cursor: 'pointer',
                  color: theme.secondary,
                }}
                onClick={() => onCheckUnCheck(scheme)}
              />
            ) : (
              <COMMS_SVGS.CheckboxUnchecked
                style={{
                  marginRight: 10,
                  cursor: 'pointer',
                }}
                onClick={() => onCheckUnCheck(scheme)}
              />
            ))}
          {isEdit ? (
            <span
              style={{
                fontSize: 12,
                ...theme.fontConfig.semiBold,
              }}
            >
              Price:{' '}
              <input
                style={{
                  borderRadius: 8,
                  borderColor: colors.gray.opacity20,
                  paddingLeft: 6,
                  paddingRight: 6,
                  paddingTop: 4,
                  paddingBottom: 4,
                  fontSize: 12,
                  borderWidth: 1,
                }}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </span>
          ) : (
            <span
              style={{
                fontSize: 12,
                ...theme.fontConfig.semiBold,
              }}
            >
              Price: ₹{(scheme?.pts / 100).toFixed(2)}{' '}
            </span>
          )}
        </div>
        {isReview && !isEdit && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <COMMS_SVGS.EditIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.gray.primary,
              }}
              width={20}
              onClick={() => setIsEdit(true)}
            />
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={20}
              onClick={() => onCheckUnCheck(scheme)}
            />
          </div>
        )}
        {isReview && isEdit && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <COMMS_SVGS.CloseCross
              style={{
                marginLeft: 14,
                cursor: 'pointer',
                color: '#EA0500',
              }}
              width={12}
              onClick={() => setIsEdit(false)}
            />
            <COMMS_SVGS.DoneTick
              style={{
                marginLeft: 14,
                cursor: 'pointer',
                color: '#4481B4',
              }}
              width={14}
              onClick={onSaveEdit}
            />
          </div>
        )}
      </div>
    </ActionCardWrapper>
  );
};
