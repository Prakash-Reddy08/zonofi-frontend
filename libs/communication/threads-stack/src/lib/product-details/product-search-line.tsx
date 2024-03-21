import { AddToOrder } from '@zonofi/seller-design-system';
import { EditLineData, Product } from '@zonofi/seller-rtk-store';
import {
  Theme,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React from 'react';

interface Props {
  product: Product;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => void;
  editlines: EditLineData[];
  linesCount: number;
  currentIndex: number;
}

type stylekey = 'greyText' | 'blackText' | 'divider';

const getStyles = (theme: Theme): Record<stylekey, React.CSSProperties> => ({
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
  divider: {
    height: 1,
    backgroundColor: colors.gray.opacity20,
    width: '100%',
    marginBlock: 8,
  },
});

export const ProductSearchLine: React.FC<Props> = ({
  product,
  updateEditableData,
  editlines,
  linesCount,
  currentIndex,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const productInOrder = editlines
    ?.filter((editline) => !editline.deleted)
    ?.find(
      (line) =>
        line?.productVariantId ===
        product?.productVariants?.[0]?.productVariantId
    );

  return (
    <main className="product-search-line">
      <section className="product-search-line-data">
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          <div
            style={styles.greyText}
          >{`SKU: ${product.productVariants?.[0]?.sku}`}</div>
          <div style={styles.blackText}>
            {product.productVariants?.[0]?.name ?? ''}
          </div>
          <div style={styles.greyText}>
            {`Price: ${getFormattedAmount(
              Number(product.productVariants?.[0]?.price ?? 0)
            )} · MOQ: ${product.productVariants?.[0]?.minOrderQty}`}
          </div>
        </section>

        <AddToOrder
          editable={true}
          product={product.productVariants?.[0]}
          //   @ts-ignore
          productInOrder={productInOrder}
          setOrderData={updateEditableData}
        />
      </section>
      {currentIndex !== linesCount - 1 && <div style={styles.divider} />}
    </main>
  );
};
