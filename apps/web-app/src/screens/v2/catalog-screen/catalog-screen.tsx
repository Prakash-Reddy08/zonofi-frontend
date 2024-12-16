import React from 'react';
import './catalog-screen.scss';
import {
  CatalogHeader,
  CatalogList,
  Categories,
} from '@zonofi/zono-money-whatsapp-stack';
import { useCatalogScreen } from './hooks/useCatalogScreen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { useLocation } from 'react-router-dom';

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
    getCartAPIResponse,
    listProductsAPIResponse,
    isCatalogueLoading,
    pricelistDetailsAPIResponse,
    showToastError,
    setShowToastError,
  } = useCatalogScreen();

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
      />
      <Categories
        categories={categories}
        selectedCategories={selectedCategories}
        setCategories={setCategories}
        setSelectedCategories={setSelectedCategories}
        onClickCategory={onClickCategory}
      />
      {error?.show && (
        <div className="catalog-screen-v2-error-section">
          <h2>{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      {isCatalogueLoading ? (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      ) : (
        <CatalogList
          products={productsList}
          onScroll={onScroll}
          lastItemRef={lastItemRef}
          listProductsAPIResponse={listProductsAPIResponse}
          pageNo={pageNo}
        />
      )}
      {/* main section end  */}
      {/* footer section start */}
      {showToastError?.show && (
        <div className="catalogue_toast_error">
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
    </div>
  );
};
