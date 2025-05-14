import React, { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import TabHeader from './Tabs/TabHeader';
import DetailsTab from './Details/DetailsTab';
import ImagesTab from './Images/ImagesTab';
import CFAsTab from './CFAs/CFAsTab';
import {
  dispatch,
  getActiveChecklistTaskItem,
  getChecklistSidebarCompletionStatus,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  getShowChecklistSidebar,
  getUserId,
  getWorkspaceId,
  updateActiveChecklistTaskItem,
  updateChecklistItemCompleted,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import './ProductDetails.scss';
import { useLocation, useSearchParams } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import { Tooltip } from '@mui/material';
import { Spinner } from '@zonofi/seller-design-system';
import { get } from 'lodash';

interface ProductDetailsProps {
  onClose?: () => void;
  selectedId?: string;
  setDrawerOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenEditDrawer?: () => void;
  open?: boolean;
  getForSpecificCustomer?: boolean;
  productId?: number;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
  onClose,
  selectedId,
  onOpenEditDrawer,
  open,
  setDrawerOpen,
  getForSpecificCustomer,
  productId,
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'images' | 'cfas'>(
    'details'
  );
  const [getProducts, { data, isLoading }] = useGetProductsListMutation();
  const [getCustomerProduct, getCustomerProductResponse] =
    useGetCfaProductsListMutation();
  const location = useLocation();
  const [params] = useSearchParams();
  const workspaceId = useAppSelector(getWorkspaceId);

  const userID = useAppSelector(getUserId);
  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);
  const currentActiveChecklistItem = useAppSelector(getActiveChecklistTaskItem);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const updatedChecklistItemsStatus = useAppSelector(
    getChecklistSidebarCompletionStatus
  );

  const customerId =
    selectedCustomerDetails?.id ||
    location.state?.customerId ||
    params.get('customerId') ||
    '';
  const fetchProductDetails = useCallback(() => {
    if (getForSpecificCustomer) {
      getCustomerProduct({
        workspaceId,
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          productVariantId: Number(selectedId),
          customerId,
        },
        params: {
          pageNo: 1,
          pageSize: 10,
          customerId,
        },
      });
    } else {
      getProducts({
        workspaceId,
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          productVariantId: Number(selectedId),
          customerId,
        },
        params: {
          pageNo: 1,
          pageSize: 10,
          customerId,
        },
      });
    }
  }, [
    customerId,
    getCustomerProduct,
    getForSpecificCustomer,
    getProducts,
    selectedId,
    workspaceId,
  ]);
  useEffect(() => {
    if (selectedId) {
      fetchProductDetails();
    }
  }, [fetchProductDetails, selectedId]);

  const productDetails = React.useMemo(
    () =>
      getForSpecificCustomer
        ? getCustomerProductResponse.data?.products?.[0].productVariants?.[0]
        : data?.products?.[0]?.productVariants?.[0] ?? null,
    [
      getForSpecificCustomer,
      getCustomerProductResponse.data?.products,
      data?.products,
    ]
  );

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '100%',
        }}
      >
        <Spinner color="var(--secondary-green-p-g6)" size="medium" />
      </div>
    );
  }

  if (!productDetails) {
    return <div>No product details found</div>;
  }

  const transformedProduct = {
    sku: productDetails.sku || '-',
    name: productDetails.name || '-',
    packSize: productDetails.packSize?.toString() || '-',
    taxCategory: productDetails.taxCategory?.name || '-',
    price: `₹${(productDetails.price / 100).toFixed(2)}`,
    tags: [],
    description: productDetails.shortDescription || '-',
    hsnCode: productDetails.hsnCode || '-',
    baseUom: productDetails.baseUom || '-',
    packSizeValue: productDetails.packSize?.toString() || '-',
    maxOrderQty: productDetails?.maxOrderQty,
    qtyMultiplier: productDetails?.qtyMultiplier,
    expiryDate: productDetails?.expiryDate || '-',
    minRemShelfLife: productDetails?.minRemShelfLife,
    condition: productDetails?.condition || '-',
    sortOrder: productDetails?.sortOrder || '-',
    grossWeight: productDetails?.grossWeight || '-',
    netWeight: productDetails?.netWeight || '-',
    volume: productDetails?.volume || '-',
    redirectUrl: productDetails?.assets?.[0]?.redirectUrl || '-',
    MRP: productDetails?.MRP
      ? `₹${(productDetails.MRP / 100).toFixed(2)}`
      : '-',
    promotions: productDetails?.promotions,
    boxQuantity: productDetails?.quantity?.toString() || '-',
    categories: productDetails?.categories || [],
    // isFreeProduct: productDetails.isFreeProduct || false
  };

  console.log(transformedProduct, 'transformedProduct', productDetails);

  return (
    <div className="product-details">
      <div className="product-details-header">
        <span className="product-details-header-heading primary-font-semibold">
          Product Details
        </span>
        <div className="product-details-header-right">
          <Tooltip title="Edit" arrow>
            <img
              src={SHARED_SVGS.EditPencilBlack}
              alt="edit-icon"
              className="product-details-header-right-edit-icon icon-button"
              onClick={() => {
                isChecklistSidebarRendering &&
                  (() => {
                    !updatedChecklistItemsStatus?.[userID]?.find(
                      (item) => item?.title === 'View and Edit Products'
                    )?.isCompleted &&
                      (() => {
                        dispatch(
                          updateChecklistItemCompleted('View and Edit Products')
                          // dispatch(updateActiveChecklistTaskItem('Add Product'));
                        );
                      })();
                    currentActiveChecklistItem === 'Review Product List'
                      ? dispatch(
                          updateActiveChecklistTaskItem(
                            'View and Edit Products'
                          )
                        )
                      : dispatch(updateActiveChecklistTaskItem('Add Product'));
                  })();
                setDrawerOpen && setDrawerOpen(false);
                onOpenEditDrawer && onOpenEditDrawer();
              }}
            />
          </Tooltip>
          <Tooltip title="Close" arrow>
            {/* <img
              src={SHARED_SVGS.CloseIconNew}
              alt=""
              onClick={onClose}
              className="product-details-header-close-icon"
            /> */}
            <div
              className="product-details-header-right-close-icon"
              onClick={() => {
                isChecklistSidebarRendering &&
                  (() => {
                    !updatedChecklistItemsStatus?.[userID]?.find(
                      (item) => item?.title === 'View and Edit Products'
                    )?.isCompleted &&
                      (() => {
                        dispatch(
                          updateChecklistItemCompleted('View and Edit Products')
                          // dispatch(updateActiveChecklistTaskItem('Add Product'));
                        );
                      })();
                    currentActiveChecklistItem === 'Review Product List'
                      ? dispatch(
                          updateActiveChecklistTaskItem(
                            'View and Edit Products'
                          )
                        )
                      : dispatch(updateActiveChecklistTaskItem('Add Product'));
                  })();
                onClose?.();
              }}
            >
              <SHARED_SVGS.CloseIconNewComp
                onClick={onClose}
                className="product-details-header-close-icon icon-button"
              />
            </div>
          </Tooltip>
        </div>
      </div>

      <div className="tabs primary-font-semibold">
        <TabHeader
          activeTab={activeTab}
          onTabChange={(tab) =>
            setActiveTab(tab as 'details' | 'images' | 'cfas')
          }
        />

        <div
          className="tab-content"
          style={{
            background:
              activeTab === 'details' || activeTab === 'cfas'
                ? '#ECF0F5'
                : '#fff',
          }}
        >
          {activeTab === 'details' && (
            <DetailsTab
              product={transformedProduct}
              onOpenEditDrawer={onOpenEditDrawer}
            />
          )}
          {activeTab === 'images' && data && (
            <ImagesTab
              fetchProductDetails={fetchProductDetails}
              data={data}
              images={[]}
              productId={productId}
            />
          )}
          {activeTab === 'cfas' && data && (
            <CFAsTab
              fetchProductDetails={fetchProductDetails}
              data={data}
              productId={productId}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
