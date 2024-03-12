import {
  Tag,
  Theme,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import { EditedPOLine } from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import React from 'react';
import Icon from 'react-native-easy-icon';
import AddToOrder from '../add-to-order/add-to-order';

interface EditProductCardProps {
  orderline: EditedPOLine;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedPOLine,
    poFileLineId?: string
  ) => void;
}

export const EditProductCard: React.FC<EditProductCardProps> = ({
  orderline,
  updateEditableData,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const tagStyle = {
    text: theme.status.success,
    borderColor: colors.transparent.color,
    backgroundColor: '#E8FFE0',
    borderRadius: 4,
  };

  const handleDeleteLine = () => {
    updateEditableData(
      'deleteLine',
      orderline?.productVariantId || 0,
      orderline,
      orderline?.poFileLineId
    );
  };

  return (
    <main className="product-card" style={{ background: theme.primary }}>
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 2,
            ...styles.greyText,
          }}
        >
          <div>{`SKU: ${orderline?.productVariant?.sku || '-'}`}</div>
          {!isEmpty(orderline.promotionIds) && (
            <Tag
              label="OFFER APPLIED"
              style={tagStyle}
              fontSize={8}
              iconLeft={<SVGS.DoubleTick height={12} width={12} />}
            />
          )}
        </div>
        <div style={styles.blackText}>
          {orderline?.productVariant?.translations?.[0]?.name ||
            orderline?.distributorProductName ||
            '-'}
        </div>
      </section>
      <section
        style={{
          display: 'flex',
          marginTop: 4,
          gap: 12,
        }}
      >
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={styles.greyText}>Price</div>
          <div style={{ ...styles.blackText, paddingBlock: 10 }}>
            {getFormattedAmount(Number(orderline?.unitPrice ?? 0))}
          </div>
        </section>
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={styles.greyText}>Quantity</div>
          {orderline?.quantity && (
            <AddToOrder
              productInOrder={orderline}
              setOrderData={updateEditableData}
              showDelete={false}
              editable={true}
            />
          )}
        </section>
      </section>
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
            gap: 4,
          }}
        >
          <span style={styles.totalItemText}>Total:</span>
          <span style={styles.blackText}>
            {getFormattedAmount(
              Number(orderline?.unitPriceWithTax || 0) *
                (orderline?.newQty || orderline?.quantity || 0)
            )}
          </span>
        </div>
        {orderline?.productVariantId && (
          <div
            style={{
              color: 'red',
              cursor: 'pointer',
            }}
            onClick={handleDeleteLine}
          >
            <Icon name="trash" type="evilicon" size={24} color="#EA0500" />
          </div>
        )}
      </footer>
    </main>
  );
};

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
    paddingInline: 16,
    paddingBlock: 12,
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
    marginBlock: 4,
  },
});
