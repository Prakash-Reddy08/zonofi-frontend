import React from 'react';
import {
  ThemeContext,
  Theme,
  colors,
  Tag,
  getFormattedAmount,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { AddToOrder, Z_SVGS } from '@zonofi/seller-design-system';
import { EditLineData } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface EditProductCardProps {
  editline: EditLineData;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => void;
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

export const EditProductCard: React.FC<EditProductCardProps> = ({
  editline,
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

  const handleDeleteLine = (editLine: EditLineData) => {
    updateEditableData(
      'deleteLine',
      editLine?.productVariantId,
      {
        ...editline,
        isEdited: true,
      },
      editLine?.poFileLineId
    );
  };

  return (
    <main className="product-card">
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
          <div>{`SKU: ${editline.skuCode}`}</div>
          {!isEmpty(editline.promotionIds) && (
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
        <div style={styles.blackText}>{editline.productTitle.text ?? ''}</div>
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
            {getFormattedAmount(Number(editline.unitPrice ?? 0))}
          </div>
        </section>
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={styles.greyText}>Quantity</div>
          <AddToOrder
            editable={true}
            product={editline as any}
            productInOrder={editline}
            setOrderData={updateEditableData}
            showDelete={false}
          />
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
              Number(
                (editline?.unitPriceWithTax ?? 0) * (editline?.newQty ?? 0)
              )
            )}
          </span>
        </div>
        <div
          style={{
            color: 'red',
            cursor: 'pointer',
          }}
          onClick={() => handleDeleteLine(editline)}
        >
          <COMMS_SVGS.DeleteIcon />
        </div>
      </footer>
    </main>
  );
};
