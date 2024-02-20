import React from 'react';
import { Product } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';

export const ChatActionProductCard: React.FC<{
  product: Product;
  onCheckUnCheck: (id: any) => any;
  isSelected?: boolean;
  isReview?: boolean;
}> = ({ product, isSelected, onCheckUnCheck, isReview }) => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        border: '1px solid #dfe0e0',
        borderRadius: 4,
        padding: 10,
        paddingTop: 12,
        paddingBottom: 12,
        marginBottom: 10,
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          color: colors.gray.primary,
          fontSize: 12,
          marginBottom: 3,
        }}
      >
        SKU: {product?.productVariants?.[0]?.sku}
      </span>
      <span
        style={{ ...theme.fontConfig.regular, fontSize: 13, marginBottom: 3 }}
      >
        {product?.productVariants?.[0]?.name}
      </span>
      <div
        style={{
          display: 'flex',
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: colors.gray.opacity20,
          marginBottom: 10,
          paddingBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 12,
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          MOQ: {product?.productVariants?.[0]?.minOrderQty}
        </span>
        <span
          style={{
            fontSize: 12,
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Margin: {product?.productVariants?.[0]?.margin}
        </span>
        <span
          style={{
            fontSize: 12,
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Tax: {product?.productVariants?.[0]?.taxCategory?.name}
        </span>
      </div>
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
                }}
                onClick={() => onCheckUnCheck(product)}
              />
            ) : (
              <COMMS_SVGS.CheckboxUnchecked
                style={{
                  marginRight: 10,
                  cursor: 'pointer',
                }}
                onClick={() => onCheckUnCheck(product)}
              />
            ))}
          <span
            style={{
              fontSize: 12,
              ...theme.fontConfig.semiBold,
            }}
          >
            Price: ₹{(product?.productVariants?.[0]?.price / 100).toFixed(2)}
          </span>
        </div>
        {isReview && (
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
              }}
              width={20}
              onClick={() => {}}
            />
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={20}
              onClick={() => {}}
            />
          </div>
        )}
      </div>
    </div>
  );
};
