import {
  EditedOrderLine,
  OrderDetailsResponse,
  OrderLine,
} from '@zonofi/zono-money-store';
import React from 'react';
import './order-products-list.scss';
import { Theme, ThemeContext, colors, debounce } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/zono-money-design-system';
import { ProductCard } from './product-card';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { EditProductCard } from './edit-product-card';

/* eslint-disable-next-line */
export interface OrderProductsListProps {
  orderData: OrderDetailsResponse;
  orderId: number;
  customerId: string;
  getOrder: () => void;
}

const mapDataForEdit = (orderlines: OrderLine[]): EditedOrderLine[] => {
  return orderlines.map((line) => ({
    ...line,
    deleted: false,
    isEdited: false,
  }));
};

export const OrderProductsList: React.FC<OrderProductsListProps> = ({
  orderData,
  orderId,
  getOrder,
  customerId,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const [isEdit, setIsEdit] = React.useState(false);
  const [searchKey, setSearchKey] = React.useState('');
  const [editableData, setEditableData] = React.useState<EditedOrderLine[]>([]);

  const onSearchHandler = debounce(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchKey(e.target.value);
    },
    isEdit ? 500 : 0
  );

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
          className="action-button"
          // onClick={onSaveChanges}
        >
          <Icon
            color={colors.steelBlue.color}
            type="antdesign"
            name="check"
            size={22}
          />
        </div>
        <div
          className="action-button"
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
      className="action-button"
      onClick={() => {
        setIsEdit(true);
      }}
    >
      <SVGS.EditIcon />
    </div>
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
  }, [orderData?.lines]);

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
        {isEdit ? (
          <>
            <ActionButton
              theme={theme}
              icon={{ name: 'check', type: 'antdesign' }}
              onClick={() => {}}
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
              onClick={() => setIsEdit(true)}
            />
          </>
        )}
      </section>
      <section className="product-card-container">
        {
          // editOrderResponse.isLoading ? (
          //   <LoadingSpinner />
          // ) : isEdit ? (
          //   editableData
          //     ?.filter((editline) => !editline.deleted)
          //     .map((editline, index) => (
          //       <EditProductCard
          //         key={index}
          //         editline={editline}
          //         updateEditableData={updateEditableData}
          //       />
          //     ))
          // ) :
          filteredOrderLines?.map((orderline, index) => {
            const editOrderLine = editableData.find(
              (line) => line.id === orderline.id
            );
            return isEdit ? (
              editOrderLine && (
                <EditProductCard key={index} orderline={editOrderLine} />
              )
            ) : (
              <ProductCard key={index} orderline={orderline} />
            );
          })
        }
      </section>
      {/* {isEdit &&
        editSearchValue &&
        !isEmpty(productSearchResponse.data?.products) && (
          <ProductSearchCard
            productData={productSearchResponse.data?.products ?? []}
            updateEditableData={updateEditableData}
            editlines={editableData}
            customerId={customerId}
          />
        )}
      {editSearchValue && productSearchResponse.isLoading && (
        <div className="product-search-card">
          <LoadingSpinner />
        </div>
      )} */}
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
