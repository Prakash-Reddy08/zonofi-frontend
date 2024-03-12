import {
  EditedPOLine,
  POLine,
  PoOrderDetailsResponse,
  UpdatedLine,
  getCustomerInvite,
  useUpdateOrderByCfaMutation,
} from '@zonofi/zono-money-store';
import React from 'react';
import UserDetails from '../user-details/user-details';
import { ActionButton, SearchBar } from '../common';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import './order-edit.scss';
import { ProductCard } from './product-card';
import { AddProductsModal } from '../order-products-list/add-products-modal';

interface OrderEditViewProps {
  orderData: PoOrderDetailsResponse;
  getOrder: () => void;
}

const mapDataForEdit = (orderlines: POLine[]): EditedPOLine[] => {
  return orderlines.map((line) => ({
    ...line,
    deleted: false,
    isEdited: false,
    newQty: line.quantity || 0,
  }));
};

export const OrderEditView: React.FC<OrderEditViewProps> = ({
  orderData,
  getOrder,
}) => {
  const [searchKey, setSearchKey] = React.useState('');
  const [isEdit, setIsEdit] = React.useState(false);
  const [editableData, setEditableData] = React.useState<EditedPOLine[]>([]);
  const [addProduct, setAddProduct] = React.useState(false);

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();

  React.useEffect(() => {
    setEditableData(mapDataForEdit(orderData?.lines ?? []));
  }, [orderData?.lines]);

  const filteredOrderLines = React.useMemo(
    () =>
      searchKey
        ? editableData?.filter(
            (line) =>
              line?.productVariant?.translations?.[0]?.name
                ?.toLocaleLowerCase()
                ?.includes(searchKey.toLocaleLowerCase()) ||
              line?.productVariant?.sku
                ?.toLocaleLowerCase()
                ?.includes(searchKey.toLocaleLowerCase())
          )
        : editableData,
    [searchKey, editableData]
  );

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedPOLine
  ) => {
    const selectedLineIndex = editableData?.findIndex(
      (line) => line?.productVariantId === productVariantId
    );

    switch (actionType) {
      case 'addLine':
        setEditableData((prevState) => {
          return [updatedLineData, ...prevState];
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
            data?.productVariantId === productVariantId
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
    const newLines = [...editableData];
    const updatedLines: UpdatedLine[] = [];
    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        const lineData: UpdatedLine = {
          productVariantId: line?.productVariantId || 0,
          quantity: line?.deleted
            ? '0'
            : line?.newQty?.toString() ?? line?.quantity?.toString() ?? '0',
        };
        if (line?.poFileLineId) lineData.poFileLineId = line.poFileLineId;
        updatedLines?.push(lineData);
      });

    if (updatedLines?.length) {
      editOrder({
        customerId: inviteId,
        workspaceId: seller?.workspaceId,
        lines: updatedLines,
        orderId: orderData?.lines?.[0]?.orderId?.toString() || '',
      });
    }
    if (!updatedLines.length) setIsEdit && setIsEdit(false);
  };

  React.useEffect(() => {
    if (editOrderResponse.isSuccess) {
      getOrder();
      setIsEdit && setIsEdit(false);
    }
  }, [editOrderResponse]);

  return (
    <div className="container" style={{ height: '94%' }}>
      <UserDetails variant="order" />
      <div className="order-edit-view">
        <section className="search-section">
          <SearchBar
            setSearchKey={setSearchKey}
            placeholder="Search SKU, product name"
            delay={500}
          />
          {isEdit ? (
            <>
              <ActionButton
                icon={{ name: 'check', type: 'antdesign' }}
                onClick={onSaveChanges}
              />
              <ActionButton
                icon={{ name: 'close', type: 'antdesign' }}
                onClick={() => setIsEdit(false)}
              />
            </>
          ) : (
            <>
              <ActionButton
                icon={{ name: 'edit-2', type: 'feather' }}
                onClick={() => setIsEdit(true)}
              />
              <ActionButton
                icon={{ name: 'plus', type: 'antdesign' }}
                onClick={() => setAddProduct(true)}
              />
            </>
          )}

          {/* {orderData?.orderState === OrderStatusEnum.ADDING_ITEMS &&
          (isEdit ? (
            <>
              <ActionButton
                icon={{ name: 'check', type: 'antdesign' }}
                onClick={onSaveChanges}
              />
              <ActionButton
                icon={{ name: 'close', type: 'antdesign' }}
                onClick={() => setIsEdit(false)}
              />
            </>
          ) : (
            <>
              <ActionButton
                icon={{ name: 'edit-2', type: 'feather' }}
                onClick={() => setIsEdit(true)}
              />
              <ActionButton
                icon={{ name: 'plus', type: 'antdesign' }}
                onClick={() => setAddProduct(true)}
              />
            </>
          ))} */}
        </section>
        <div className="product-card-container">
          {filteredOrderLines
            ?.filter((x) => !isEdit || (isEdit && !x.deleted))
            ?.map((orderline, index) => (
              <ProductCard
                key={index}
                orderline={orderline}
                isEdit={isEdit}
                updateEditableData={updateEditableData}
              />
            ))}
        </div>
      </div>
      <AddProductsModal
        isVisible={addProduct}
        onClose={() => {
          onSaveChanges();
          setAddProduct(false);
        }}
        updateEditableData={updateEditableData}
        editableData={editableData}
      />
    </div>
  );
};
