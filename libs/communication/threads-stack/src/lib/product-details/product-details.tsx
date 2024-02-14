import React from 'react';
import {
  CreateOrderResponse,
  EditLineData,
  LineData,
  UpdatedLine,
  getWorkspaceId,
  useAppSelector,
  useUpdateOrderByCfaMutation,
} from '@zonofi/seller-rtk-store';
import { ViewProductCard } from './view-product-card';
import { LoadingSpinner, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { EditProductCard } from './edit-product-card';

interface ProductDetails {
  orderData: CreateOrderResponse;
  orderId: number;
  customerId: string;
  getOrder: () => void;
}

const getEditableMappedData = (orderlines: LineData[]): EditLineData[] => {
  return orderlines.map((line) => ({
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
    unitPrice: line?.unitPrice,
    linePriceWithTax: line?.linePriceWithTax,
    remapped: false,
    deleted: false,
    moqError: false,
  }));
};

export const ProductDetails: React.FC<ProductDetails> = ({
  orderData,
  orderId,
  customerId,
  getOrder,
}) => {
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [editableData, setEditableData] = React.useState<EditLineData[]>([]);
  const [isEdit, setIsEdit] = React.useState(false);

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => {
    const selectedLineIndex = editableData?.findIndex(
      (line) => line?.poFileLineId === poFileLineId
    );
    switch (actionType) {
      case 'addLine':
        setEditableData((prevState) => {
          return [...prevState, updatedLineData];
        });
        break;
      case 'updateLine':
        if (selectedLineIndex !== -1) {
          const newEditableData = [...editableData];
          newEditableData[selectedLineIndex] = {
            ...updatedLineData,
          };
          setEditableData(newEditableData);
        }
        break;
      case 'deleteLine':
        setEditableData((prevState) => {
          return prevState?.map((data) =>
            data?.poFileLineId === poFileLineId
              ? {
                  ...data,
                  isEdited: true,
                  deleted: true,
                }
              : data
          );
        });
        break;
      case 'errorLine':
        setEditableData(
          editableData?.map((data) => {
            if (data?.productVariantId === productVariantId) {
              return { ...data, moqError: updatedLineData.moqError };
            } else {
              return data;
            }
          })
        );
        break;
      default:
        return;
    }
  };

  const onSaveChanges = () => {
    setIsEdit(false);
    const newLines = [...editableData];

    const updatedLines: UpdatedLine[] = [];

    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        const lineData = {
          productVariantId: line?.productVariantId,
          poFileLineId: line?.poFileLineId,
          quantity: line?.deleted ? '0' : line?.newQty?.toString() ?? '0',
        };
        updatedLines?.push(lineData);
      });

    editOrder({
      workspaceId: workspaceId,
      body: {
        orderId: orderId?.toString(),
        customerId: customerId,
        lines: updatedLines,
      },
    });
  };

  const editModeActions = () => {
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
          onClick={onSaveChanges}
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

  const viewModeActions = () => (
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
  );

  React.useEffect(() => {
    setEditableData(getEditableMappedData(orderData?.lines ?? []));
  }, [orderData.lines]);

  React.useEffect(() => {
    if (editOrderResponse.isSuccess) {
      getOrder();
    }
  }, [editOrderResponse]);
  return (
    <>
      <section className="search-section">
        <input
          type="text"
          name="product search"
          placeholder="Search SKU, product name"
        />
        {isEdit ? editModeActions() : viewModeActions()}
      </section>
      <section className="selected-tab">
        {editOrderResponse.isLoading ? (
          <LoadingSpinner />
        ) : isEdit ? (
          editableData
            ?.filter((editline) => !editline.deleted)
            .map((editline, index) => (
              <EditProductCard
                key={index}
                editline={editline}
                updateEditableData={updateEditableData}
              />
            ))
        ) : (
          orderData.lines.map((orderline, index) => (
            <ViewProductCard key={index} orderline={orderline} />
          ))
        )}
      </section>
    </>
  );
};
