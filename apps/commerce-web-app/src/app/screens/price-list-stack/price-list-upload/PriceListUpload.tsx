import React, { useEffect, useState } from 'react';
import {
  PriceListForm,
  PriceListUploadHeader,
  BottomView,
  PriceProductList,
  PriceListDetails,
} from '@zonofi/commerce-price-list-stack';
import '../price-list.scss';
import { dispatch, updateMultipleColumnsState } from '@zonofi/seller-rtk-store';

export const PriceListUpload = () => {
  const [page, setPage] = useState(1);
  const [totalProduct, setTotalProduct] = useState(0);

  useEffect(() => {
    if (page === 2) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: true },
            { toggleColumn: 'marginPrice', isVisible: true },
            { toggleColumn: 'newBuyingPrice', isVisible: false },
            { toggleColumn: 'newSellingPrice', isVisible: false },
          ],
        })
      );
    }

    if (page === 3) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: false },
            { toggleColumn: 'marginPrice', isVisible: false },
            { toggleColumn: 'newBuyingPrice', isVisible: true },
            { toggleColumn: 'newSellingPrice', isVisible: true },
          ],
        })
      );
    }
  }, [page]);

  // Switch condition for the which page is to be shown
  const getPage = () => {
    switch (page) {
      case 1:
        return <PriceListForm />;
      case 2:
        return (
          <PriceProductList
            setAllProductNumber={(val) => setTotalProduct(val)}
          />
        );
      case 3:
        return <PriceListDetails />;
      default:
        return;
    }
  };

  return (
    <div className="price-list-upload">
      <PriceListUploadHeader
        page={page}
        onClickBack={() => setPage((prev) => prev - 1)}
      />
      {getPage()}
      <BottomView
        page={page}
        onContinue={() => page < 3 && setPage((prev) => prev + 1)}
        bottomData={totalProduct}
      />
    </div>
  );
};
