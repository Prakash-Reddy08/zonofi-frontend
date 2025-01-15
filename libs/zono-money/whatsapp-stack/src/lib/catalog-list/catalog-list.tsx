import React from 'react';
import './catalog-list.scss';
import { getFormattedAmount } from '@zonofi/common';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import {
  CatalogListData,
  LineInOrder,
  SchemeTypes,
  Seller,
  getCustomerInvite,
} from '@zonofi/zono-money-store';
import { CategoryTag } from './category-tag';
import { useCatalogList } from './useCatalogList';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { isNumber } from 'lodash';

interface CatalogListProps {
  products: CatalogListData[];
  onDecrement: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onIncrement: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onAddToCart: (item: CatalogListData) => any;
  onDelete: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onChangeQuantity: (
    item: LineInOrder,
    newQty: number,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  showImage: boolean;
  showPrice: boolean;
  listView: boolean;
}

// Define a separate interface for RenderAddButton props
interface RenderAddButtonProps {
  item: CatalogListData; // Replace with the actual type for `item`
  seller: Seller; // Replace with the actual type for `seller`
  inviteId: string; // Adjust type if it's not a string
  quantityMap: Record<number, any>; // Adjust based on the structure of `quantityMap`
  setQuantityMap: React.Dispatch<React.SetStateAction<Record<number, any>>>;
  onDelete: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onDecrement: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onChangeQuantity: (
    item: LineInOrder,
    newQty: number,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onIncrement: (
    item: LineInOrder,
    sellerWorkspaceId: string,
    customerId: string
  ) => any;
  onAddToCart: (item: CatalogListData) => any;
  listView: boolean;
}

const RenderAddButton = ({
  item,
  onDelete,
  seller,
  inviteId,
  onDecrement,
  onChangeQuantity,
  quantityMap,
  setQuantityMap,
  onIncrement,
  onAddToCart,
  listView,
}: RenderAddButtonProps): React.ReactNode => {
  return item?.isAddedToCart ? (
    <div
      className={`catalog-list-item${
        listView ? '-grid-' : '-'
      }qty-selector-container`}
    >
      <div className={`catalog-list-item${listView ? '-grid-' : '-'}delete`}>
        <img
          src={SVGS.DeleteRed}
          alt="delete"
          onClick={() =>
            onDelete(item?.lineInOrder, seller?.workspaceId, inviteId)
          }
        />
      </div>

      <div
        className={`catalog-list-item${listView ? '-grid-' : '-'}qty-selector`}
      >
        <img
          src={SVGS.MinusPrimaryCyan}
          alt="semi-quantity-selector"
          width={16}
          height={16}
          onClick={() =>
            onDecrement(item?.lineInOrder, seller?.workspaceId, inviteId)
          }
        />
        {item?.isLoading ? (
          <div className="catalog-list-item-qty-selector-loader">
            <LoadingSpinner size={15} />
          </div>
        ) : (
          <input
            className={`catalog-list-item${
              listView ? '-grid-' : '-'
            }qty-selector-input`}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*[.,]?[0-9]+"
            key={item?.productVariantId}
            onKeyDown={(e) => {
              e.key === 'Enter' &&
                onChangeQuantity(
                  item?.lineInOrder,
                  quantityMap[item?.productVariantId],
                  seller?.workspaceId,
                  inviteId
                );
            }}
            onBlur={() => {
              onChangeQuantity(
                item?.lineInOrder,
                quantityMap[item?.productVariantId],
                seller?.workspaceId,
                inviteId
              );
            }}
            onChange={(e) => {
              if (!isNaN(Number(e.target.value))) {
                const initialQuantiyMap = quantityMap;
                if (item?.productVariantId) {
                  initialQuantiyMap[item?.productVariantId] = Number(
                    e.target.value
                  );
                }
                setQuantityMap({ ...initialQuantiyMap });
              }
            }}
            value={quantityMap[item?.productVariantId]}
          />
        )}
        <img
          src={SVGS.PlusPrimaryCyan}
          alt="add-quantity"
          width={16}
          height={16}
          onClick={() =>
            onIncrement(item?.lineInOrder, seller?.workspaceId, inviteId)
          }
        />
      </div>
    </div>
  ) : (
    <button
      className={`catalog-list-item${
        listView ? '-grid-' : '-'
      }add-to-cart font-primary-semibold`}
      onClick={item?.isLoading ? () => {} : () => onAddToCart(item)}
    >
      {item?.isLoading ? <LoadingSpinner size={15} /> : <span>Add</span>}
    </button>
  );
};

export const CatalogList: React.FC<CatalogListProps> = ({
  products,
  onAddToCart,
  onIncrement,
  onDecrement,
  onDelete,
  onChangeQuantity,
  showImage,
  showPrice,
  listView,
}) => {
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const { quantityMap, setQuantityMap, openProductDetails } =
    useCatalogList(products);

  return (
    <div className={listView ? `catalog-list-container-grid` : `catalog-list`}>
      {products?.map((item, index) => {
        const disc = Number(item?.promotions?.[0]?.discount);
        const discType = item?.promotions?.[0]?.promotionType;

        let showStrikeThroughPrice = false;
        let margin = 0;
        if (item?.ptr && item?.pts) {
          margin = item.ptr / 100 - item.pts / 100;
        }
        showStrikeThroughPrice =
          !isNaN(disc) &&
          discType !== 'buy_x_get_y_free' &&
          item?.isAddedToCart &&
          item?.addedQty >= item?.minOrderQty;

        return (
          <div
            className={`catalog-list-item-container${listView ? '-grid' : ''}`}
            key={index}
          >
            <div className={`catalog-list-item${listView ? '-grid' : ''}`}>
              <div
                className={`catalog-list-item-info-container${
                  listView ? '-grid' : ''
                }`}
              >
                {showImage && (
                  <div
                    className={
                      listView
                        ? 'catalog-img-container-grid'
                        : 'catalog-img-container'
                    }
                  >
                    <img
                      onClick={() => openProductDetails(item?.productVariantId)}
                      src={
                        item?.productImage
                          ? item?.productImage
                          : SVGS.DefaultProduct
                      }
                      alt="default-product"
                      className={`catalog-list-item-img${
                        listView ? '-grid' : ''
                      }`}
                    />
                    {listView && (
                      <RenderAddButton
                        item={item}
                        seller={seller}
                        inviteId={inviteId}
                        onDelete={onDelete}
                        onIncrement={onIncrement}
                        onDecrement={onDecrement}
                        onChangeQuantity={onChangeQuantity}
                        setQuantityMap={setQuantityMap}
                        quantityMap={quantityMap}
                        onAddToCart={onAddToCart}
                        listView={listView}
                      />
                    )}
                  </div>
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '8px',
                  flex: 1,
                }}
                className={listView ? 'catalog-list-info-grid' : ''}
              >
                <div className="catalog-list-item-info">
                  <span
                    className={`catalog-list-item-info-name${
                      listView ? '-grid' : ''
                    }`}
                  >
                    {item?.name}
                  </span>
                  {showPrice && (
                    <span className="catalog-list-item-info-price-container">
                      {showStrikeThroughPrice ? (
                        <div className="catalog-list-item-info-price-container">
                          <span className="catalog-list-item-info-price-container-striked">
                            {getFormattedAmount((item?.pts ?? 0) / 100) ?? 0}
                          </span>
                          {getFormattedAmount(item?.discountedPrice ?? 0) ?? 0}
                        </div>
                      ) : (
                        getFormattedAmount((item?.pts ?? 0) / 100) ?? 0
                      )}
                    </span>
                  )}
                  {item?.categories && item?.categories?.length !== 0 && (
                    <div className="catalog-list-item-info-tags">
                      {item?.categories
                        ?.slice(0, 2)
                        ?.map((category, jindex) => {
                          return (
                            <CategoryTag category={category} key={jindex} />
                          );
                        })}
                      {item?.categories?.slice(2)?.length !== 0 && (
                        <CategoryTag
                          category={{
                            categoryCode: '',
                            categoryId: 0,
                            categoryName:
                              '+' + item?.categories?.slice(2)?.length,
                          }}
                        />
                      )}
                    </div>
                  )}
                  {showPrice && (
                    <span className=" font-primary-semibold">
                      {showStrikeThroughPrice ? (
                        <div className="catalog-list-item-info-price-container">
                          <span className="catalog-list-item-info-price-container-striked">
                            {getFormattedAmount((item?.pts ?? 0) / 100) ?? 0}
                          </span>
                          {getFormattedAmount(item?.discountedPrice ?? 0) ?? 0}
                        </div>
                      ) : (
                        getFormattedAmount((item?.pts ?? 0) / 100) ?? 0
                      )}
                    </span>
                  )}
                  {showPrice && isNumber(item?.ptr) && (
                    <span className="catalog-list-item-info-margin font-primary">
                      {`Margin: ₹${margin.toFixed(2)}`}
                    </span>
                  )}
                  {item?.promotions && item?.promotions?.length !== 0 && (
                    <div className="catalog-list-item-promotion">
                      <img src={SVGS.DiscountIcon} alt="discount" />
                      <span className="catalog-list-item-promotion-text font-primary-semibold">
                        {item?.promotions?.[0]?.promotionType ===
                        SchemeTypes.BUYXGETY
                          ? `Buy ${item?.promotions?.[0]?.minQtyASC} Qty, get ${item?.promotions?.[0]?.freeQtyASC} free`
                          : `Buy ${item?.promotions?.[0]?.minQtyASC} Qty, get ${item?.promotions?.[0]?.discount} % off`}
                      </span>
                    </div>
                  )}
                </div>
                {/* {item?.isAddedToCart ? (
                <div className="catalog-list-item-qty-selector-container">
                  <img
                    src={SVGS.DeleteRed}
                    alt="delete"
                    onClick={() =>
                      onDelete(item?.lineInOrder, seller?.workspaceId, inviteId)
                    }
                  />
                  <div className="catalog-list-item-qty-selector font-primary-semibold">
                    <img
                      src={SVGS.MinusPrimaryCyan}
                      alt="semi-quantity-selector"
                      onClick={() =>
                        onDecrement(
                          item?.lineInOrder,
                          seller?.workspaceId,
                          inviteId
                        )
                      }
                    />
                    {item?.isLoading ? (
                      <div className="catalog-list-item-qty-selector-loader">
                        <LoadingSpinner size={15} />
                      </div>
                    ) : (
                      <input
                        className="catalog-list-item-qty-selector-input"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*[.,]?[0-9]+"
                        key={item?.productVariantId}
                        onKeyDown={(e) => {
                          e.key === 'Enter' &&
                            onChangeQuantity(
                              item?.lineInOrder,
                              quantityMap[item?.productVariantId],
                              seller?.workspaceId,
                              inviteId
                            );
                        }}
                        onBlur={() => {
                          onChangeQuantity(
                            item?.lineInOrder,
                            quantityMap[item?.productVariantId],
                            seller?.workspaceId,
                            inviteId
                          );
                        }}
                        onChange={(e) => {
                          if (!isNaN(Number(e.target.value))) {
                            const initialQuantiyMap = quantityMap;
                            if (item?.productVariantId) {
                              initialQuantiyMap[item?.productVariantId] =
                                Number(e.target.value);
                            }
                            setQuantityMap({ ...initialQuantiyMap });
                          }
                        }}
                        value={quantityMap[item?.productVariantId]}
                      />
                    )}
                    <img
                      src={SVGS.PlusPrimaryCyan}
                      alt="add-quantity"
                      onClick={() =>
                        onIncrement(
                          item?.lineInOrder,
                          seller?.workspaceId,
                          inviteId
                        )
                      }
                    />
                  </div>
                </div>
              ) : (
                <button
                  className="catalog-list-item-add-to-cart font-primary-semibold"
                  onClick={item?.isLoading ? () => {} : () => onAddToCart(item)}
                >
                  {item?.isLoading ? (
                    <LoadingSpinner size={15} />
                  ) : (
                    <span>Add</span>
                  )}
                </button>
              )} */}
                <div>
                  {!listView && (
                    <RenderAddButton
                      item={item}
                      seller={seller}
                      inviteId={inviteId}
                      onDelete={onDelete}
                      onIncrement={onIncrement}
                      onDecrement={onDecrement}
                      onChangeQuantity={onChangeQuantity}
                      setQuantityMap={setQuantityMap}
                      quantityMap={quantityMap}
                      onAddToCart={onAddToCart}
                      listView={listView}
                    />
                  )}
                </div>
              </div>
            </div>
            {item?.moqError && (
              <span className="catalog-list-item-container-moq-error font-primary">
                Qty cannot be less than MOQ
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
