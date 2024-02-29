import {
  EditedOrderLine,
  Line,
  OrderDetailsResponse,
  OrderLine,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useDeletePoFileMutation,
} from '@zonofi/zono-money-store';
import React from 'react';
import './order-products-list.scss';
import { OrderStatusEnum, Theme, ThemeContext, debounce } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { ProductCard } from './product-card';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { EditProductCard } from './edit-product-card';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { AddProductsModal } from './add-products-modal';

/* eslint-disable-next-line */
export interface OrderProductsListProps {
  orderData: OrderDetailsResponse;
  getOrder: () => void;
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
}

const mapDataForEdit = (orderlines: OrderLine[]): EditedOrderLine[] => {
  return orderlines.map((line) => ({
    ...line,
    deleted: false,
    isEdited: false,
    newQty: line.quantity || 0,
  }));
};

export const OrderProductsList: React.FC<OrderProductsListProps> = ({
  orderData,
  getOrder,
  isEdit,
  setIsEdit,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const [searchKey, setSearchKey] = React.useState('');
  const [editableData, setEditableData] = React.useState<EditedOrderLine[]>([]);
  const [addProduct, setAddProduct] = React.useState(false);

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [editOrder, editOrderResponse] = useAddItemToActiveOrderMutation();
  const [deleteLines, deleteLinesResponse] = useDeletePoFileMutation();

  const onSearchHandler = debounce(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchKey(e.target.value);
    },
    isEdit ? 500 : 0
  );

  const filteredOrderLines = React.useMemo(
    () =>
      orderData?.lines?.filter(
        (line) =>
          line?.productVariant?.translations?.[0]?.name
            ?.toLocaleLowerCase()
            ?.includes(searchKey.toLocaleLowerCase()) ||
          line?.productVariant?.sku
            ?.toLocaleLowerCase()
            ?.includes(searchKey.toLocaleLowerCase())
      ),
    [searchKey, orderData?.lines]
  );

  React.useEffect(() => {
    setEditableData(mapDataForEdit(orderData?.lines ?? []));
  }, [orderData?.lines, isEdit]);

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedOrderLine
  ) => {
    const selectedLineIndex = editableData?.findIndex(
      (line) => line?.productVariant?.id === productVariantId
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
            data?.productVariant?.id === productVariantId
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
            if (data?.productVariant?.id === productVariantId) {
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

    const updatedLines: Line[] = [];
    const deletedLines: string[] = [];

    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        if (line.deleted) {
          deletedLines.push(line?.poFileLineId || '');
        } else {
          const lineData: Line = {
            productVariantId: line?.productVariant?.id,

            quantity: line?.deleted ? 0 : line?.newQty ?? line?.quantity ?? 0,
            operator: line?.newQty > (line.quantity || 0) ? 'plus' : 'minus',
          };
          if (line?.poFileLineId) lineData.poFileLineId = line.poFileLineId;
          updatedLines?.push(lineData);
        }
      });

    if (deletedLines?.length) {
      deleteLines({
        customerId: inviteId,
        workspaceId: seller?.workspaceId,
        poFileLineIds: deletedLines,
        poFileId: orderData?.poFile?.id,
        poFileImportSource: orderData?.poFile?.importSource,
      });
    }
    if (updatedLines?.length) {
      editOrder({
        customerId: inviteId,
        sellerWorkspaceId: seller?.workspaceId,
        lines: updatedLines,
        poFileId: orderData?.poFile?.id,
        source: orderData?.poFile?.importSource,
      });
    }
    if (!deletedLines.length && !updatedLines.length) setIsEdit(false);
  };

  React.useEffect(() => {
    if (editOrderResponse.isSuccess || deleteLinesResponse?.isSuccess) {
      getOrder();
      setIsEdit(false);
    }
  }, [editOrderResponse, deleteLinesResponse]);

  return (
    <main className="product-details-container">
      <section className="search-section">
        <input
          type="text"
          name="product search"
          onChange={onSearchHandler}
          placeholder="Search SKU, product name"
          autoComplete="off"
          ref={searchInputRef}
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            backgroundColor: theme.primary,
          }}
        />
        {orderData?.status === OrderStatusEnum.ADDING_ITEMS &&
          (isEdit ? (
            <>
              <ActionButton
                theme={theme}
                icon={{ name: 'check', type: 'antdesign' }}
                onClick={onSaveChanges}
              />
              <ActionButton
                theme={theme}
                icon={{ name: 'close', type: 'antdesign' }}
                onClick={() => setIsEdit(false)}
              />
            </>
          ) : (
            <>
              <ActionButton
                theme={theme}
                icon={{ name: 'edit-2', type: 'feather' }}
                onClick={() => setIsEdit(true)}
              />
              <ActionButton
                theme={theme}
                icon={{ name: 'plus', type: 'antdesign' }}
                onClick={() => setAddProduct(true)}
              />
            </>
          ))}
      </section>
      <section className="product-card-container">
        {filteredOrderLines?.map((orderline, index) => {
          const editOrderLine = editableData.find(
            (line) => line.id === orderline.id
          );
          return isEdit ? (
            editOrderLine && !editOrderLine?.deleted && (
              <EditProductCard
                key={index}
                orderline={editOrderLine}
                updateEditableData={updateEditableData}
              />
            )
          ) : (
            <ProductCard key={index} orderline={orderline} />
          );
        })}
      </section>
      <AddProductsModal
        isVisible={addProduct}
        onClose={() => {
          onSaveChanges();
          setAddProduct(false);
        }}
        updateEditableData={updateEditableData}
        editableData={editableData}
      />
    </main>
  );
};

const ActionButton: React.FC<{
  theme: Theme;
  onClick: () => void;
  icon: { name: string; type: IconType };
}> = ({ theme, onClick, icon }) => {
  const { name, type } = icon;
  return (
    <div
      className="action-button"
      style={{ backgroundColor: theme.primary }}
      onClick={onClick}
    >
      <Icon name={name} type={type} size={22} color={theme.secondary} />
    </div>
  );
};
