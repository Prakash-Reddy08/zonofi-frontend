import React, { useEffect } from 'react';
import './catalog-screen.scss';
import {
  CatalogHeader,
  CatalogList,
  CatalogRecentPurchase,
  CatalogRecentSearch,
  Categories,
} from '@zonofi/zono-money-whatsapp-stack';
import { useCatalogScreen } from './hooks/useCatalogScreen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { useLocation } from 'react-router-dom';
import { isUndefined } from 'lodash';

export const CatalogScreen: React.FC = () => {
  const location = useLocation();

  const isCatalogue = location?.pathname?.includes('catalogue');
  const isPriceList = location?.pathname?.includes('pricelist');
  const isCampaign = location?.pathname?.includes('campaign');

  const {
    showSearch,
    setShowSearch,
    searchKey,
    setSearchKey,
    getName,
    categories,
    setCategories,
    selectedCategories,
    setSelectedCategories,
    onClickCategory,
    productsList,
    setProductsList,
    onScroll,
    pageNo,
    error,
    lastItemRef,
    campaignId,
    getCampaignDetailsResponse,
    addToCartAPIResponse,
    editOrderResponse,
    listProductsAPIResponse,
    isCatalogueLoading,
    pricelistDetailsAPIResponse,
    showToastError,
    setShowToastError,
    orderSummary,
    onSuccess,
    onIncrement,
    onDecrement,
    onAddToCart,
    onDelete,
    onOpenMediaSearch,
    noProductsFound,
    fromSource,
    backToCart,
    onChangeQuantity,
    showImage,
    showPrice,
    cartAPIResponse,
  } = useCatalogScreen();

  const [listView, setListView] = React.useState<boolean>(false);

  const handleView = () => {
    setListView((prev) => !prev);
  };

  return (
    <div className="catalog-screen-v2">
      <CatalogHeader
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        searchKey={searchKey}
        setSearchKey={setSearchKey}
        getName={getName}
        isCatalogue={isCatalogue}
        isPriceList={isPriceList}
        getCampaignDetailsResponse={getCampaignDetailsResponse}
        onSuccess={onSuccess}
        onOpenMediaSearch={onOpenMediaSearch}
        fromSource={fromSource}
        backToCart={backToCart}
        cartQuantity={orderSummary.skuCount}
      />
      {!showSearch && (
        <Categories
          categories={categories}
          selectedCategories={selectedCategories}
          setCategories={setCategories}
          setSelectedCategories={setSelectedCategories}
          onClickCategory={onClickCategory}
        />
      )}
      {error?.show && (
        <div className="catalog-screen-v2-error-section font-primary">
          <h2 className=" font-primary">{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      {isCatalogueLoading ? (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      ) : productsList?.length !== 0 ? (
        <>
          <div className="catalog-list" onTouchMove={onScroll}>
            <CatalogList
              products={productsList}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onAddToCart={onAddToCart}
              onDelete={onDelete}
              onChangeQuantity={onChangeQuantity}
              showImage={showImage}
              showPrice={showPrice}
            />
            <div ref={lastItemRef} className="lastItemRef" />
          </div>
          {listProductsAPIResponse?.isLoading && pageNo !== 1 && (
            <div className="catalog-screen-v2-list-loading font-primary">
              <LoadingSpinner size={'small'} />
              Loading...
            </div>
          )}
        </>
      ) : error?.show ? null : (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      )}
      {/* main section end  */}
      {/* footer section start */}
      {showToastError?.show && (
        <div className="catalog-screen-v2-toast-error font-primary">
          <span>{showToastError?.message}</span>
          <img
            src={SVGS.XCircle}
            onClick={() =>
              setShowToastError({
                show: false,
                message: '',
              })
            }
          />
        </div>
      )}
      {!cartAPIResponse?.isLoading &&
        cartAPIResponse?.isSuccess &&
        !isCatalogueLoading &&
        !isUndefined(orderSummary?.skuCount) &&
        orderSummary?.skuCount !== 0 &&
        !fromSource && (
          <div className="catalog-screen-v2-footer-container font-primary-semibold">
            <div className="catalog-screen-v2-footer-popup">
              <div className="catalog-screen-v2-footer-popup-left">
                <span>{`${orderSummary?.skuCount} Items - ${orderSummary?.totalQuantity} Qty`}</span>
              </div>
              <div
                className="catalog-screen-v2-footer-popup-right"
                onClick={onSuccess}
              >
                <span>Go To Cart</span>
                <img
                  src={SVGS.LeftArrowWhite}
                  className="catalog-screen-v2-footer-popup-right-arrow"
                />
              </div>
            </div>
          </div>
        )}
        handleView={handleView}
        listView={listView}
      />
      <Categories
        categories={categories}
        selectedCategories={selectedCategories}
        setCategories={setCategories}
        setSelectedCategories={setSelectedCategories}
        onClickCategory={onClickCategory}
      />
      {error?.show && (
        <div className="catalog-screen-v2-error-section font-primary">
          <h2 className=" font-primary">{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      {isCatalogueLoading ? (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      ) : productsList?.length !== 0 ? (
        <>
          <div
            className={`catalog-list${listView ? '-grid' : ''}`}
            onTouchMove={onScroll}
          >
            <CatalogList
              products={productsList}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onAddToCart={onAddToCart}
              onDelete={onDelete}
              onChangeQuantity={onChangeQuantity}
              showImage={showImage}
              showPrice={showPrice}
              listView={listView}
            />
            <div ref={lastItemRef} className="lastItemRef" />
          </div>
          {listProductsAPIResponse?.isLoading && pageNo !== 1 && (
            <div className="catalog-screen-v2-list-loading font-primary">
              <LoadingSpinner size={'small'} />
              Loading...
            </div>
          )}
        </>
      ) : error?.show ? null : (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      )}
      {/* main section end  */}
      {/* footer section start */}
      {showToastError?.show && (
        <div className="catalog-screen-v2-toast-error font-primary">
          <span>{showToastError?.message}</span>
          <img
            src={SVGS.XCircle}
            alt="toastXCircle-X"
            onClick={() =>
              setShowToastError({
                show: false,
                message: '',
              })
            }
          />
        </div>
      )}
      {!cartAPIResponse?.isLoading &&
        cartAPIResponse?.isSuccess &&
        !isCatalogueLoading &&
        !isUndefined(orderSummary?.skuCount) &&
        orderSummary?.skuCount !== 0 &&
        !fromSource && (
          <div className="catalog-screen-v2-footer-container font-primary-semibold">
            <div className="catalog-screen-v2-footer-popup">
              <div className="catalog-screen-v2-footer-popup-left">
                <span>{`${orderSummary?.skuCount} Items - ${orderSummary?.totalQuantity} Qty`}</span>
              </div>
              <div
                className="catalog-screen-v2-footer-popup-right"
                onClick={onSuccess}
              >
                <span>Go To Cart</span>
                <div style={{ width: '28px', height: '28px' }}>
                  <img
                    src={SVGS.LeftArrowWhite}
                    alt="checkout-footer"
                    className="catalog-screen-v2-footer-popup-right-arrow"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
