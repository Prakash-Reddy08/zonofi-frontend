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
    onSearchEnter,
    onCancelSearch,
    pageNo,
    pageSize,
    pagination,
    remapProduct,
    setPageNo,
    setPageSize,
  } = useProductRemapDrawer({
    invoiceId: drawerData?.id,
    invoiceLineId: drawerData?.lineId,
    onClose: onClose,
    onSuccess: onSuccess,
    drawerOpen: drawerData?.open ?? false,
  });

  const isSearchActive =
    useAppSelector(getSearchActiveScreen) === 'product-remap-drawer';

  return (
    <Drawer
      open={drawerData?.open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '620px',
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
              right={
                isSearchActive
                  ? ['search', 'break', 'filter']
                  : ['search', 'filter', 'break', 'pagination']
              }
              search={{
                placeholderText: 'Search by Product Name, SKU Code',
                handleKeyEnter: onSearchEnter,
                onCancelSearch,
                showEnterIcon: true,
                searchActiveScreen: 'product-remap-drawer',
                searchData: data ?? [],
                showSearchCard: true,
                isLoading,
                renderSearchCard: (item: any) => (
                  <div
                    className="product-item product-item--search-card"
                    key={item?.id}
                  >
                    <div className="product-item-left">
                      <ProductImage
                        productImage={
                          item?.productVariants?.[0]?.assets?.[0]?.redirectUrl
                        }
                        size="600"
                      />
                      <div className="product-item-left-text">
                        <span className="product-item-left-text-title primary-font-semibold">
                          {item?.productVariants?.[0]?.name}
                        </span>
                        <span className="product-item-left-text-sku primary-font-regular">
                          SKU: {item?.productVariants?.[0]?.sku}
                        </span>
                      </div>
                    </div>
                    <div className="product-item-right">
                      <span
                        className="product-item-right-btn primary-font-semibold"
                        onClick={() => remapProduct(item)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            remapProduct(item);
                          }
                        }}
                      >
                        Select
                      </span>
                    </div>
                  </div>
                ),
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
              pagination={{
                startRecord: pagination?.startRecord,
                endRecord: pagination?.endRecord,
                pageNo: pageNo,
                setPageNo: setPageNo,
                lastPage: Math.ceil(pagination?.totalRecords / pageSize),
                totalRecords: pagination?.totalRecords,
                pageSize: pageSize,
                setPageSize: setPageSize,
              }}
              extraJSXElements={[
                <div className="product-remap-drawer-header-text">
                  <span className="product-remap-drawer-header-text-heading primary-font-semibold">
                    Find/Replace Product Title
                  </span>
                  <span className="product-remap-drawer-header-text-description primary-font-regular">
                    {productName}
                  </span>
                </div>,
              ]}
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
            <div className="product-remap-drawer-body-table">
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
