import React from 'react';
import Drawer from '@mui/material/Drawer';
import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
} from '@zonofi/seller-design-system';
import { ProductImage, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { useProductRemapDrawer } from './hooks/use-product-remap-drawer';
import './product-remap-drawer.scss';
import {
  dispatch,
  getSearchActiveScreen,
  ListInputItemOptions,
  MultiToastType,
  SiftScreenEnum,
  StringInputItemOptions,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ProductRemapDrawerProps {
  drawerData: {
    open: boolean;
    id: string;
    lineId: string;
    customerId: string;
    productName: string;
  };
  onClose: () => void;
  productName: string;
  onSuccess: () => void;
}

export const ProductRemapDrawer: React.FC<ProductRemapDrawerProps> = ({
  drawerData,
  onClose,
  productName,
  onSuccess,
}) => {
  const {
    actionToastData,
    data,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    onSearchEnter,
    onCancelSearch,
    remapProduct,
    effectiveSearchDefaultValue,
  } = useProductRemapDrawer({
    invoiceId: drawerData?.id,
    invoiceLineId: drawerData?.lineId,
    customerId: drawerData?.customerId ?? '',
    onClose: onClose,
    onSuccess: onSuccess,
    drawerOpen: drawerData?.open ?? false,
    invoiceProductName: productName,
  });

  const isSearchActive =
    useAppSelector(getSearchActiveScreen) === 'product-remap-drawer';

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const threshold = 100;
    if (
      hasMore &&
      !isLoadingMore &&
      el.scrollHeight - el.scrollTop - el.clientHeight < threshold
    ) {
      loadMore();
    }
  };

  return (
    <Drawer
      open={drawerData?.open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '670px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="product-remap-drawer">
        <div className="product-remap-drawer-header">
          <div className="product-remap-drawer-header-left">
            <CustomHeader
              left={['other']}
              right={['search', 'filter', 'break']}
              extraJSXElements={
                !isSearchActive
                  ? [
                      <div
                        key="find-replace-title"
                        className="product-remap-drawer-header-text"
                      >
                        <span className="product-remap-drawer-header-text-heading primary-font-semibold">
                          Find/Replace Product Title
                        </span>
                        <span className="product-remap-drawer-header-text-description primary-font-regular">
                          {productName || drawerData?.productName || '—'}
                        </span>
                      </div>,
                    ]
                  : undefined
              }
              search={{
                placeholderText: 'Search by Invoice Product Name',
                handleKeyEnter: onSearchEnter,
                onCancelSearch,
                showEnterIcon: true,
                searchActiveScreen: 'product-remap-drawer',
                width: '100%',
                defaultValue: effectiveSearchDefaultValue,
              }}
              filter={{
                stringInputItemOptions: [StringInputItemOptions.skuCode],
                listInputItemOptions: [
                  ListInputItemOptions.activeStatus,
                  ListInputItemOptions.divisions,
                  ListInputItemOptions.categories,
                  ListInputItemOptions.ProductSegments,
                  ListInputItemOptions.cfa,
                ],
                sales: true,
              }}
              SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
            />
          </div>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="close-drawer-icon"
            onClick={onClose}
          />
        </div>
        <AppliedSmartFilterView />
        <div className="product-remap-drawer-body">
          {isLoading ? (
            <div className="product-remap-drawer-body-loading">
              <TableSkeleton columnCount={2} />
            </div>
          ) : (
            <div
              className="product-remap-drawer-body-table"
              onScroll={handleScroll}
            >
              {!data?.length ? (
                <div className="product-remap-drawer-body-empty primary-font-regular">
                  No product found
                </div>
              ) : (
                <>
                  {data?.map((product) => {
                    return (
                      <div className="product-item">
                        <div className="product-item-left">
                          <ProductImage
                            productImage={
                              product?.productVariants?.[0]?.assets?.[0]
                                ?.redirectUrl
                            }
                            size="600"
                          />
                          <div className="product-item-left-text">
                            <span className="product-item-left-text-title primary-font-semibold">
                              {product?.productVariants?.[0]?.name}
                            </span>
                            <span className="product-item-left-text-sku primary-font-regular">
                              SKU: {product?.productVariants?.[0]?.sku}
                            </span>
                          </div>
                          {/* <ProductTitleWithImage
                        product={product?.productVariants?.[0]}
                        onClick={() => {
                          remapProduct(product);
                        }}
                      /> */}
                        </div>
                        <div className="product-item-right">
                          <span
                            className="product-item-right-btn primary-font-semibold"
                            onClick={() => {
                              remapProduct(product);
                            }}
                          >
                            Select
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {isLoadingMore && (
                    <div className="product-remap-drawer-body-table-loading-more">
                      <TableSkeleton columnCount={2} />
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type || MultiToastType.SUCCESS,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </Drawer>
  );
};
