import { ThemeContext, debounce } from '@zonofi/shared';
import { BottomSheetWeb } from '@zonofi/zono-money-design-system';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import {
  EditedPOLine,
  getCustomerInvite,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { AddProductCard } from './add-product-card';

interface AddProductsModalProps {
  isVisible: boolean;
  onClose: () => void;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedPOLine,
    poFileLineId?: string
  ) => void;
  editableData: EditedPOLine[];
}

export const AddProductsModal: React.FC<AddProductsModalProps> = ({
  isVisible,
  onClose,
  updateEditableData,
  editableData,
}) => {
  const { theme } = useContext(ThemeContext);

  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const [searchKey, setSearchKey] = useState('');

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [fetchProducts, productResponse] = useGetProductsMutation();

  const onSearchHandler = debounce((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKey(e.target.value);
  }, 500);

  useEffect(() => {
    fetchProducts({
      workspaceId: seller?.workspaceId,
      params: { customerId: inviteId, pageSize: 40, pageNo: 1 },
      body: { searchKey: searchKey },
    });
  }, [seller, inviteId, searchKey]);

  return (
    <BottomSheetWeb isVisible={isVisible} onClose={onClose}>
      <div
        className="add-product-modal"
        style={{ backgroundColor: theme.primary }}
      >
        <div
          className="header"
          style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
        >
          Search and add product
          <div style={{ cursor: 'pointer' }} onClick={onClose}>
            <Icon
              name="close"
              type="antdesign"
              size={18}
              color={theme.text.primary}
            />
          </div>
        </div>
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
        </section>
        <div className="product-card-container">
          {productResponse?.data?.products?.map((x) => (
            <AddProductCard
              product={x?.productVariants[0]}
              updateEditableData={updateEditableData}
              editableData={editableData}
            />
          ))}
        </div>
      </div>
    </BottomSheetWeb>
  );
};
