import React from 'react';
import Drawer from '@mui/material/Drawer';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ProductImage, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { useProductRemapDrawer } from './hooks/use-product-remap-drawer';
import './product-remap-drawer.scss';
import { ProductTitleWithImage } from '@zonofi/commerce-common';

interface ProductRemapDrawerProps {
  drawerData: { open: boolean; id: string };
  onClose: () => void;
  invoiceName: string;
}

export const ProductRemapDrawer: React.FC<ProductRemapDrawerProps> = ({
  drawerData,
  onClose,
  invoiceName,
}) => {
  const {
    data,
    isLoading,
    onSearchEnter,
    pageNo,
    pageSize,
    pagination,
    setPageNo,
    setPageSize,
  } = useProductRemapDrawer();

  return (
    <Drawer
      open={drawerData?.open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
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
              right={['search', 'break', 'pagination']}
              search={{
                placeholderText: 'Search Products',
                handleKeyEnter: onSearchEnter,
                showEnterIcon: true,
              }}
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
                    {invoiceName}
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
                      <ProductTitleWithImage
                        product={product?.productVariants?.[0]}
                        onClick={() => {}}
                      />
                    </div>
                    <div className="product-item-right">
                      <span className="product-item-right-btn primary-font-semibold">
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
    </Drawer>
  );
};
