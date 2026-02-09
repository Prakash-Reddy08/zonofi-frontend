import React, { useState, useEffect, useCallback } from 'react';
import TabHeader from './Tabs/TabHeader';
import DetailsTab from './Details/DetailsTab';
import ImagesTab from './Images/ImagesTab';
import CFAsTab from './CFAs/CFAsTab';
import {
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getSelectedCustomerDetails,
  getTourDataFromFirbase,
  getWorkspaceId,
  updateActiveTourTooltipIndex,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  updateTourProgress,
} from '@zonofi/seller-rtk-store';
import './ProductDetails.scss';
import { useLocation, useSearchParams } from 'react-router-dom';
import { CustomBeacon, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { Tooltip } from '@mui/material';
import { Spinner } from '@zonofi/seller-design-system';
import { getFormattedAmount } from '@zonofi/common';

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

  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const currentChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);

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
        : (data?.products?.[0]?.productVariants?.[0] ?? null),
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
    price: getFormattedAmount(productDetails.price ?? 0),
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
    MRP: productDetails?.MRP ? getFormattedAmount(productDetails.MRP) : '-',
    segments: productDetails?.segments || [],
    promotions: productDetails?.promotions,
    collections: productDetails?.collections,
    boxQuantity: productDetails?.caseSize?.toString() || '-',
    stockOnHand: productDetails?.stock?.toString() ?? '-',
    categories: productDetails?.categories || [],
    facets: productDetails?.facets || [],
    // headerDivsion: productDetails.division?.[0]?.headDivision,
    // divisions: productDetails?.division?.[0]?.divisionCode
    headerDivsion: productDetails.division?.[0]?.headDivision
      ? {
          value: productDetails.division?.[0]?.headDivision.code || '',
          label: productDetails.division?.[0]?.headDivision.name || '',
        }
      : null,
    divisions: productDetails?.division?.[0]?.name || '',
    // isFreeProduct: productDetails.isFreeProduct || false
  };

  console.log(transformedProduct, 'transformedProduct', productDetails);

  return (
    <div className="product-details product-details-drawer-container tour-product-details-drawer">
      <div className="product-details-header">
        <span className="product-details-header-heading primary-font-semibold">
          Product Details
        </span>
        <div className="product-details-header-right">
          <Tooltip title="Edit" arrow>
            <div
              className={`product-details-header-right-edit-icon ${
                [2, 5].includes(activeTourTooltipIndex) && isTourActive
                  ? 'product-details-header-right-edit-icon-disabled'
                  : ''
              } tour-product-drawer-edit-icon`}
            >
              <SHARED_SVGS.EditIcon
                color={
                  [2, 5].includes(activeTourTooltipIndex) ? '#8c8c8c' : 'black'
                }
                onClick={() => {
                  if (isTourActive) {
                    if (![2, 5].includes(activeTourTooltipIndex)) {
                      activeTourTooltipIndex === 3 &&
                        dispatch(
                          updateActiveTourTooltipIndex(
                            activeTourTooltipIndex + 1
                          )
                        );
                      onOpenEditDrawer?.();
                    }
                  } else {
                    onOpenEditDrawer?.();
                  }
                }}
              />
              {activeTourTooltipIndex === 3 && isTourActive && (
                <CustomBeacon style={{ top: '16.5%', left: '-70%' }} />
              )}
            </div>
          </Tooltip>
          <Tooltip title="Close" arrow>
            {/* <img
              src={SHARED_SVGS.CloseIconNew}
              alt=""
              onClick={onClose}
              className="product-details-header-close-icon"
            /> */}
            <div
              className={`product-details-header-right-close-icon ${
                [2, 3].includes(activeTourTooltipIndex) && isTourActive
                  ? 'product-details-header-right-close-icon-disabled'
                  : ''
              } tour-product-drawer-close-icon`}
              onClick={() => {
                if (isTourActive) {
                  if (![2, 3].includes(activeTourTooltipIndex)) {
                    const checklistItemId = tourDataFromFirebase?.find(
                      (tour) => tour.order === currentChecklistItemIndex
                    )?.id;
                    if (activeTourTooltipIndex === 5) {
                      checklistItemId && updateTourProgress(checklistItemId);
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourTooltipIndex + 2)
                      );
                    }
                    onClose?.();
                  }
                } else {
                  onClose?.();
                }
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CloseIconNewComp}
                colors={{
                  fill: [2, 3].includes(activeTourTooltipIndex)
                    ? '#8c8c8c'
                    : '#000',
                }}
              />{' '}
              {activeTourTooltipIndex === 4 && isTourActive && (
                <CustomBeacon style={{ top: '85%', left: '50%' }} />
              )}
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
              activeTab === 'details' ||
              activeTab === 'images' ||
              activeTab === 'cfas'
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
