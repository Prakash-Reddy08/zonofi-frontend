import React from 'react';
import {
  ThemeContext,
  Theme,
  colors,
  Tag,
  getFormattedAmount,
  LoadingSpinner,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import Icon from 'react-native-easy-icon';
import { AddToOrder, Z_SVGS } from '@zonofi/seller-design-system';
import {
  EditLineData,
  LineData,
  getOrderRequest,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useUpdateOrderByCfaMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface ProductCard {
  orderline: LineData;
  getOrder: () => void;
  orderId: number;
  customerId: string;
}
const getEditableMappedData = (line: LineData): EditLineData => {
  return {
    sequence: line?.sequence,
    skuCode: line?.productVariant?.sku,
    uploadedProductName: line?.uploadedProductName,
    productTitle: {
      text: line?.productVariant?.translations[0]?.name,
      promotionId: line?.promotionIds?.length
        ? Number(line?.promotionIds[0])
        : 0,
    },
    pts: Number(line?.unitPrice),
    uploadedQty: line?.uploadedQty,
    multiMapping: line?.isMultiMappingAvailable?.toString(),
    orderedAmt: Number(line?.proratedLinePriceWithTax),
    productVariantId: line?.productVariant?.id,
    id: line?.id,
    newQty: line?.quantity,
    orderLineId: line?.id,
    poFileLineId: line?.poFileLineId,
    isEdited: false,
    divisionId: line?.divisionId,
    divisionName: line?.divisionName,
    minOrderQty: line?.minOrderQty || 1,
    remapped: false,
    deleted: false,
    moqError: false,
  };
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

export const ProductCard: React.FC<ProductCard> = ({
  orderline,
  getOrder,
  orderId,
  customerId,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();
  const [isEdit, setIsEdit] = React.useState(false);
  const [editableData, setEditableData] = React.useState<EditLineData | null>(
    null
  );
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();
  const tagStyle = {
    text: theme.status.success,
    borderColor: colors.transparent.color,
    backgroundColor: '#E8FFE0',
    borderRadius: 4,
  };
  const handleUpdateOrderLine = () => {
    setIsEdit(false);
    if (editableData?.newQty !== orderline.quantity) {
      editOrder({
        workspaceId,
        body: {
          orderId: orderId?.toString(),
          customerId,
          lines: [
            {
              productVariantId: editableData?.productVariantId ?? 0,
              poFileLineId: editableData?.poFileLineId,
              quantity: editableData?.newQty?.toString() ?? '',
              orderLineId: editableData?.orderLineId,
            },
          ],
        },
      });
    }
  };

  const handleDeleteLine = () => {
    editOrder({
      workspaceId,
      body: {
        orderId: orderId?.toString(),
        customerId,
        lines: [
          {
            productVariantId: orderline?.productVariant?.id,
            poFileLineId: orderline?.poFileLineId,
            quantity: '0',
            orderLineId: orderline?.id,
          },
        ],
      },
    });
  };
  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => {
    switch (actionType) {
      case 'updateLine':
        const newEditableData = { ...editableData, ...updatedLineData };
        setEditableData(newEditableData as any);
        break;
      default:
        return;
    }
  };

  const viewActions = () => {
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
            cursor: 'pointer',
          }}
          onClick={handleDeleteLine}
        >
          <COMMS_SVGS.DeleteIcon />
        </div>
        <div
          style={{
            color: colors.gray.primary,
            cursor: 'pointer',
          }}
          onClick={() => {
            setIsEdit(true);
          }}
        >
          <COMMS_SVGS.EditIcon />
        </div>
      </div>
    );
  };

  const editActions = () => {
    return (
      <div
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            color: colors.steelBlue.color,
            cursor: 'pointer',
          }}
          onClick={handleUpdateOrderLine}
        >
          <Icon
            color={colors.steelBlue.color}
            type="antdesign"
            name="check"
            size={22}
          />
        </div>
        <div
          style={{
            color: colors.gray.primary,
            cursor: 'pointer',
          }}
          onClick={() => {
            setIsEdit(false);
          }}
        >
          <Icon
            color={colors.gray.primary}
            type="antdesign"
            name="close"
            size={22}
          />
        </div>
      </div>
    );
  };

  React.useEffect(() => {
    if (isEdit) {
      setEditableData(getEditableMappedData(orderline));
    }
  }, [isEdit]);

  React.useEffect(() => {}, [editableData]);

  React.useEffect(() => {
    if (editOrderResponse.isSuccess) {
      getOrder();
    }
  }, [editOrderResponse]);

  return (
    <main style={styles.container}>
      {editOrderResponse?.isLoading ? (
        <LoadingSpinner size={'small'} />
      ) : (
        <>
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
              {!isEdit && <div>Quantity</div>}
            </section>
            <section
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                ...styles.blackText,
              }}
            >
              <div>
                {orderline.productVariant.translations?.[0]?.name ?? ''}
              </div>
              {!isEdit && <div>{orderline.quantity ?? '0'}</div>}
            </section>
          </section>
          {!isEdit && (
            <section style={styles.greyText}>{`Price: ${getFormattedAmount(
              Number(orderline.unitPrice ?? 0)
            )} · MOQ: ${orderline.minOrderQty}`}</section>
          )}
          {isEdit && (
            <section
              style={{
                display: 'flex',
                marginTop: 8,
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
                  {getFormattedAmount(Number(orderline.unitPrice ?? 0))}
                </div>
              </section>
              <section
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={styles.greyText}>Quantity</div>
                {/* <div style={styles.blackText}>{orderline?.quantity ?? 0}</div> */}
                {editableData && (
                  <AddToOrder
                    product={editableData as any}
                    productInOrder={editableData as any}
                    setOrderData={updateEditableData}
                    showDelete={false}
                  />
                )}
              </section>
            </section>
          )}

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
            {loggedInUserType !== 'distributor' &&
              (isEdit ? editActions() : viewActions())}
          </footer>
        </>
      )}
    </main>
  );
};
