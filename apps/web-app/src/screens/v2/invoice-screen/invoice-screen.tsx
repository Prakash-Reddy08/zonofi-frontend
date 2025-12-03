import React from 'react';
import './invoice-screen.scss';
import { useInvoiceScreen } from './hooks/use-invoice-screen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import {
  CategoryButton,
  FallBackScreen,
  InvoiceHeader,
} from '@zonofi/zono-money-whatsapp-stack';

export const InvoiceScreen: React.FC = () => {
  const {
    showSearch,
    setShowSearch,
    searchKey,
    setSearchKey,
    filters,
    selectedFilters,
    invoiceList,
    isEmpty,
    setIsEmpty,
    error,
    setError,
    isLoading,
    pageNo,
    lastItemRef,
    onScroll,
    getInvoiceListAPIResponse,
  } = useInvoiceScreen();

  return (
    <div className="invoice-screen">
      <div className="invoice-screen-header-category-container">
        <InvoiceHeader
          showSearch={showSearch}
          setShowSearch={setShowSearch}
          searchKey={searchKey}
          setSearchKey={setSearchKey}
          showCategory={true}
        />
        {filters &&
          searchKey?.length <= 0 &&
          filters?.map((i, id) => {
            return (
              <CategoryButton
                key={id}
                item={filters}
                className={`category-button ${
                  selectedFilters?.some((c) => c?.id === i?.id)
                    ? 'selected'
                    : ''
                }`}
                onClick={(val) => {}}
                buttonName={i?.name || ''}
              />
            );
          })}
      </div>
      {error?.show && (
        <div className="invoice-screen-error-section font-primary">
          <h2 className=" font-primary">{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      {isLoading ? (
        <div className="invoice-screen-loading">
          <LoadingSpinner />
        </div>
      ) : isEmpty ? (
        <FallBackScreen
          image={SVGS.EmptySearch}
          message="Oops! No products found."
          description=""
          contentStyle={{
            justifyContent: 'flex-start',
          }}
        />
      ) : invoiceList?.length > 0 ? (
        <>
          <div className={`invoice-list`} onTouchMove={onScroll}>
            {/* <CatalogList
              catalogueView={catalogueView}
              products={productsList}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onAddToCart={onAddToCart}
              onDelete={onDelete}
              onChangeQuantity={onChangeQuantity}
              showImage={showImage}
              showPrice={showPrice}
              listView={listView}
            /> */}
            <div ref={lastItemRef} className="lastItemRef" />
          </div>
          {getInvoiceListAPIResponse?.isLoading && pageNo !== 1 && (
            <div className="invoice-screen-list-loading font-primary">
              <LoadingSpinner size={'small'} />
            </div>
          )}
        </>
      ) : (
        !error?.show && (
          <div className="invoice-screen-loading">
            <LoadingSpinner />
          </div>
        )
      )}
      {/* main section end  */}
    </div>
  );
};
