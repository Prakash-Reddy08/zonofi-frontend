import {
  Tag,
  Theme,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import { EditedOrderLine, ProductVariant } from '@zonofi/zono-money-store';
import React from 'react';
import Icon from 'react-native-easy-icon';
import AddToOrder from '../add-to-order/add-to-order';

interface AddProductCardProps {
  product: ProductVariant;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedOrderLine,
    poFileLineId?: string
  ) => void;
  editableData: EditedOrderLine[];
}

export const AddProductCard: React.FC<AddProductCardProps> = ({
  product,
  updateEditableData,
  editableData,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const tagStyle = {
    text: theme.status.success,
    borderColor: colors.transparent.color,
    backgroundColor: '#E8FFE0',
    borderRadius: 4,
  };

  const productInOrder = editableData
    ?.filter((x) => !x.deleted)
    .find((x) => x?.productVariant?.id === product?.id) as EditedOrderLine;

  const handleDeleteLine = () => {
    updateEditableData(
      'deleteLine',
      product?.id,
      productInOrder,
      productInOrder?.poFileLineId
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
          <div>{`SKU: ${product?.sku}`}</div>
          {product?.enabled && (
            <Tag label="ACTIVE" style={tagStyle} fontSize={8} />
          )}
        </div>
        <div style={styles.blackText}>{product?.name || ''}</div>
      </section>
      <div style={styles.divider} />
      <section
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <section
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: productInOrder ? 'flex-start' : 'space-between',
            width: '100%',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {!productInOrder ? (
            <div style={{ ...styles.blackTextBold, paddingBlock: 10 }}>
              {`Price: ${getFormattedAmount(product?.price ?? 0)}`}
            </div>
          ) : (
            <section
              style={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={styles.greyText}>Price</div>
              <div style={{ ...styles.blackText, paddingBlock: 10 }}>
                {getFormattedAmount(product?.price ?? 0)}
              </div>
            </section>
          )}
          <section
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {productInOrder && <div style={styles.greyText}>Quantity</div>}
            <AddToOrder
              product={product}
              productInOrder={productInOrder}
              setOrderData={updateEditableData}
              showDelete={false}
              editable={true}
              fromAddProduct={true}
            />
          </section>
        </section>
        {productInOrder && (
          <section
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              fontSize: 14,
              color: '#EA0500',
              ...theme.fontConfig.regular,
            }}
            onClick={handleDeleteLine}
          >
            Remove
            <Icon name="trash" type="evilicon" size={24} color="#EA0500" />
          </section>
        )}
      </section>
    </main>
  );
};

type stylekey =
  | 'container'
  | 'greyText'
  | 'blackText'
  | 'blackTextBold'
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
  blackTextBold: {
    ...theme.fontConfig.semiBold,
    fontSize: 12,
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
