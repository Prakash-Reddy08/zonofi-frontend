import {
  EditedPOLine,
  PoOrderDetailsResponse,
  UpdatedLine,
  getCustomerInvite,
  useUpdateOrderByCfaMutation,
} from '@zonofi/zono-money-store';
import React from 'react';
import './order-products-list.scss';
import { ThemeContext, debounce } from '@zonofi/shared';
import { ProductCard } from './product-card';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { SearchBar } from '../common';

/* eslint-disable-next-line */
export interface OrderProductsListProps {
  orderData: PoOrderDetailsResponse;
  getOrder: () => void;
  isEdit?: boolean;
  setIsEdit?: (val: boolean) => void;
}

export const OrderProductsList: React.FC<OrderProductsListProps> = ({
  orderData,
  getOrder,
  isEdit,
  setIsEdit,
}) => {
  const [searchKey, setSearchKey] = React.useState('');
  const [editableData, setEditableData] = React.useState<EditedPOLine[]>([]);

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();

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
    <main className="product-details-container">
      <section className="search-section">
        <SearchBar
          setSearchKey={setSearchKey}
          placeholder="Search SKU, product name"
        />
      </section>
      <section className="product-card-container">
        {filteredOrderLines?.map((orderline, index) => (
          <ProductCard key={index} orderline={orderline} />
        ))}
      </section>
    </main>
  );
};
