import React from 'react';
import {
  ThemeContext,
  Theme,
  colors,
  Tag,
  getFormattedAmount,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import Icon from 'react-native-easy-icon';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { LineData } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface ProductCard {
  orderline: LineData;
}

type stylekey =
  | 'container'
  | 'greyText'
  | 'blackText'
  | 'totalItemText'
  | 'divider';

const getStyles = (theme: Theme): Record<stylekey, React.CSSProperties> => ({
  container: {
    background: '#FFFFFF',
    boxShadow: '0px 3px 6px #00000014',
    borderRadius: 8,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
  },
  greyText: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: colors.gray.primary,
  },
  blackText: {
    ...theme.fontConfig.regular,
    fontSize: 14,
    color: colors.raisinBlack.primary,
  },
  totalItemText: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: colors.raisinBlack.secondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray.opacity20,
    width: '100%',
    marginBlock: 8,
  },
});

export const ProductCard: React.FC<ProductCard> = ({ orderline }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const tagStyle = {
    text: theme.status.success,
    borderColor: colors.transparent.color,
    backgroundColor: '#E8FFE0',
    borderRadius: 4,
  };

  const actionItems = () => {
    return (
      <div
        style={{
          display: 'flex',
          gap: 4,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            color: 'red',
          }}
        >
          <COMMS_SVGS.DeleteIcon />
        </div>
        <div
          style={{
            color: colors.gray.primary,
          }}
        >
          <COMMS_SVGS.EditIcon />
        </div>
      </div>
    );
  };
  return (
    <main style={styles.container}>
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <section
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...styles.greyText,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 2,
            }}
          >
            <div>{`SKU: ${orderline.productVariant.sku}`}</div>
            {!isEmpty(orderline.promotionIds) && (
              <Tag
                label="OFFER APPLIED"
                style={tagStyle}
                fontSize={8}
                iconLeft={
                  <img
                    src={Z_SVGS.DoubleTick}
                    style={{ height: 12, width: 12 }}
                    alt="double tick check"
                  />
                }
              />
            )}
          </div>
          <div>Quantity</div>
        </section>
        <section
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...styles.blackText,
          }}
        >
          <div>{orderline.productVariant.translations?.[0]?.name ?? ''}</div>
          <div>{orderline.quantity ?? '0'}</div>
        </section>
      </section>
      <section style={styles.greyText}>{`Price: ${getFormattedAmount(
        Number(orderline.unitPrice ?? 0)
      )} · MOQ: ${orderline.minOrderQty}`}</section>
      <div style={styles.divider} />
      <footer
        style={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <div style={styles.totalItemText}>{`Total: ${getFormattedAmount(
            Number(orderline.linePriceWithTax ?? 0)
          )}`}</div>

          <Icon
            type="antdesign"
            name="infocirlce"
            size={10}
            color={colors.gray.opacity80}
          />
        </div>
        {actionItems()}
      </footer>
    </main>
  );
};
