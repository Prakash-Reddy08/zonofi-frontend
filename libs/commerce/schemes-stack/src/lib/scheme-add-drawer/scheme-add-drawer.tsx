import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Drawer } from '@mui/material';
import {
  CfaDivisionCode,
  ErrorVariants,
  Location,
  Product,
  Scheme,
  SchemeTypes,
  dispatch,
  getWorkspaceId,
  isOpenDrawerProps,
  showToast,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SchemeAddDrawerDetails } from './views/details';
import { SchemeAddDrawerSlabs } from './views/slabs';
import './scheme-add-drawer.scss';
import { SchemeAddDrawerProducts } from './views/products';
import { SchemeAddDrawerConfigs } from './views/configs';
import { ActiveView, SchemeDetails, Slab } from './model';
import dayjs from 'dayjs';

const initialSchemeState: SchemeDetails = {
  name: '',
  code: '',
  type: '',
  product: null,
  cfas: [],
  startDate: '',
  endDate: '',
  slabs: [
    {
      minOrderQty: '',
      maxOrderQty: '',
      freeQty: '',
      discount: '',
    },
  ],
  customerCodes: [],
  stateCodes: [],
};

export interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
  refreshList: () => any;
  schemeDetailsResponse: Scheme;
  schemeDetailsResponseIsLoading: boolean;
}

export const SchemeAddDrawer: React.FC<SchemeAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  refreshList,
  schemeDetailsResponse,
  schemeDetailsResponseIsLoading,
}) => {
  const workspaceId: string = useAppSelector(getWorkspaceId);
  const { theme } = useContext(ThemeContext);

  const [createSchemeFreeProduct, createSchemeFreeProductResponse] =
    useCreateBuyXGetYMutation();
  const [createSchemeDiscount, createSchemeDiscountResponse] =
    useCreateProductDiscountMutation();
  const [fetchProductDetailsAPI] = useGetProductsListMutation();

  const [viewBlocks, setViewBlocks] = useState<string[]>(['name']);
  const [activeView, setActiveView] = useState<ActiveView>('details');
  const [isHovered, setIsHovered] = useState(false);
  const [schemeDetails, setSchemeDetails] =
    useState<SchemeDetails>(initialSchemeState);

  const isLoading = useMemo(() => {
    return (
      createSchemeDiscountResponse?.isLoading ||
      createSchemeFreeProductResponse?.isLoading
    );
  }, [createSchemeDiscountResponse, createSchemeFreeProductResponse]);

  const addViewBlock = (val: string) => {
    setViewBlocks((prevState) => [...prevState, val]);
  };

  const onCloseDrawer = () => {
    setSchemeDetails(initialSchemeState);
    setActiveView('details');
    setViewBlocks(['name']);
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
  };

  const onChange = (
    val: string | Product | Location[] | Slab[] | null,
    key: string
  ) => {
    setSchemeDetails({
      ...schemeDetails,
      [key]: val,
    });
  };

  const onSubmit = () => {
    let cfaDivisionCodes: any[] = [];
    schemeDetails?.cfas?.forEach((cfa) => {
      const temp = cfa?.divisionData?.map((division) => {
        return {
          cfaCode: cfa?.fulfillmentLocationCode,
          divisionCode: division?.code,
        };
      });
      cfaDivisionCodes?.push(...temp);
    });

    console.log('cfaDivisionCodes: ', cfaDivisionCodes);

    if (schemeDetails?.type === 'freeProduct') {
      createSchemeFreeProduct({
        workspaceId: workspaceId,
        name: schemeDetails?.name,
        enabled: true,
        startsAt: schemeDetails?.startDate?.toString(),
        endsAt: schemeDetails?.endDate?.toString(),
        promotionCode: schemeDetails?.code,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: schemeDetails?.customerCodes,
        stateCodes: schemeDetails?.stateCodes,
        slabs: schemeDetails?.slabs?.map((slab) => {
          return {
            qtyXFrom: slab?.minOrderQty,
            qtyXTo: slab?.maxOrderQty,
            qtyY: slab?.freeQty,
            type: 'inclusive',
            SkusX: [schemeDetails?.product?.productVariants?.[0]?.sku || ''],
            SkusY: [schemeDetails?.product?.productVariants?.[0]?.sku || ''],
          };
        }),
      });
    } else {
      createSchemeDiscount({
        workspaceId: workspaceId,
        name: schemeDetails?.name,
        enabled: true,
        startsAt: schemeDetails?.startDate?.toString(),
        endsAt: schemeDetails?.endDate?.toString(),
        promotionCode: schemeDetails?.code,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: schemeDetails?.customerCodes,
        stateCodes: schemeDetails?.stateCodes,
        skus: [schemeDetails?.product?.productVariants?.[0]?.sku || ''],
        slabs: schemeDetails?.slabs?.map((slab) => {
          return {
            minimumQty: Number(slab?.minOrderQty),
            maximumQty: Number(slab?.maxOrderQty),
            discountPercentage: Number(slab?.discount),
            entity: 'product',
          };
        }),
      });
    }
  };

  const renderProgress = () => {
    const steps = ['Details', 'Products', 'Slabs', 'Configs'];

    return (
      <div
        className="scheme-progress"
        style={{
          fontSize: 16,
          ...theme.fontConfig.semiBold,
        }}
      >
        {steps?.map((step, index) => {
          const getClasses = () => {
            if (activeView === step?.toLowerCase()) {
              return {
                circle: 'scheme-progress-step-circle-active',
                text: 'scheme-progress-step-text-active',
              };
            }
            if (
              index <
              steps
                ?.map((i) => i?.toLowerCase())
                ?.indexOf(activeView?.toLowerCase())
            ) {
              return {
                circle: 'scheme-progress-step-circle-completed',
                text: 'scheme-progress-step-text-completed',
              };
            }
            return {
              circle: 'scheme-progress-step-circle-inactive',
              text: 'scheme-progress-step-text-inactive',
            };
          };
          return (
            <>
              <div
                className={`scheme-progress-step-circle ${
                  getClasses()?.circle
                }`}
              >
                {index + 1}
              </div>
              <span
                className={`scheme-progress-step-text scheme-progress-step-text-1  ${
                  getClasses()?.text
                }`}
              >
                {step}
              </span>
              {steps?.length !== index + 1 && (
                <div className="scheme-progress-step-divider" />
              )}
            </>
          );
        })}
      </div>
    );
  };

  useEffect(() => {
    if (createSchemeFreeProductResponse?.isSuccess) {
      setIsOpenDrawer({
        open: false,
        type: 'new',
      });
      refreshList();
      dispatch(
        showToast({
          message: schemeDetailsResponse?.id
            ? 'Scheme updated successfully!'
            : 'Scheme created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [createSchemeFreeProductResponse]);

  useEffect(() => {
    if (createSchemeDiscountResponse?.isSuccess) {
      setIsOpenDrawer({
        open: false,
        type: 'new',
      });
      refreshList();
      dispatch(
        showToast({
          message: 'Scheme created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [createSchemeDiscountResponse]);

  useEffect(() => {
    if (schemeDetailsResponse?.id) {
      let selectedProduct;
      let variantId;
      if (
        schemeDetailsResponse?.productVariantIds ||
        schemeDetailsResponse?.variantIdsX
      ) {
        variantId = JSON.parse(
          schemeDetailsResponse?.productVariantIds ||
            schemeDetailsResponse?.variantIdsX
        )?.[0];
        (async () => {
          selectedProduct = await fetchProductDetailsAPI({
            workspaceId: workspaceId,
            body: {
              includeFacets: true,
              includeDivisions: true,
              includeCfas: true,
              productVariantId: variantId,
            },
            params: {
              pageNo: 1,
              pageSize: 10,
            },
          })
            ?.unwrap()
            ?.then((res) => {
              return res.products?.[0];
            });

          setViewBlocks(['details', 'code', 'type', 'dates']);
          setSchemeDetails({
            id: schemeDetailsResponse?.id,
            name: schemeDetailsResponse?.name,
            code: schemeDetailsResponse?.promotionCode || '',
            type:
              schemeDetailsResponse?.promotionType === SchemeTypes.BUYXGETY
                ? 'freeProduct'
                : 'discount',
            product: selectedProduct || null,
            cfas: [],
            startDate: dayjs(schemeDetailsResponse?.startsAt),
            endDate: dayjs(schemeDetailsResponse?.endsAt),
            slabs: schemeDetailsResponse?.slabs?.map((slab) => {
              const res = {
                minOrderQty: '',
                maxOrderQty: '',
                freeQty: '',
                discount: '',
              };
              slab?.args?.forEach((arg) => {
                if (arg?.name === 'minimumQty' || arg?.name === 'qtyXFrom') {
                  res.minOrderQty = arg?.value?.toString();
                }
                if (arg?.name === 'maximumQty' || arg?.name === 'qtyXTo') {
                  res.maxOrderQty = arg?.value?.toString();
                }
                if (arg?.name === 'qtyY') {
                  res.freeQty = arg?.value?.toString();
                }
                if (arg?.name === 'discount') {
                  res.discount = arg?.value?.toString();
                }
              });
              return res;
              // return {
              //   minOrderQty: ,
              //   maxOrderQty: schemeDetailsResponse?.name,
              //   freeQty: schemeDetailsResponse?.name,
              //   discount: schemeDetailsResponse?.name,
              // };
            }),
            customerCodes: [],
            stateCodes: [],
          });
        })();
        console.log('selectedProduct: ', selectedProduct);
      }
    }
  }, [isOpenDrawer?.open, schemeDetailsResponse?.id]);

  console.log('schemeDetails: ', schemeDetails);

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={onCloseDrawer}
      anchor="right"
      className="scheme-add-drawer"
      PaperProps={{
        sx: { width: '60%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        className="scheme-add-drawer-header"
        style={{
          backgroundColor: theme.drawer.header,
        }}
      >
        <span
          style={{
            fontSize: 20,
            ...theme.fontConfig.semiBold,
          }}
        >
          {schemeDetailsResponseIsLoading || schemeDetailsResponse?.id
            ? 'Edit Scheme'
            : 'Add Scheme'}
        </span>
        {schemeDetailsResponseIsLoading ? null : renderProgress()}
        {isHovered ? (
          <img
            src={SHARED_SVGS.HoverActive}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onCloseDrawer()}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        ) : (
          <img
            src={SHARED_SVGS.Default}
            onMouseEnter={() => setIsHovered(true)}
            onClick={() => onCloseDrawer()}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        )}
      </div>
      <div className="scheme-add-drawer-body">
        {schemeDetailsResponseIsLoading ? (
          <LoadingSpinner size={'large'} />
        ) : activeView === 'details' ? (
          <SchemeAddDrawerDetails
            onChange={onChange}
            schemeDetails={schemeDetails}
            onContinue={() => setActiveView('products')}
            viewBlocks={viewBlocks}
            addViewBlock={addViewBlock}
          />
        ) : activeView === 'products' ? (
          <SchemeAddDrawerProducts
            onChange={onChange}
            schemeDetails={schemeDetails}
            onBack={() => setActiveView('details')}
            onContinue={() => setActiveView('slabs')}
          />
        ) : activeView === 'slabs' ? (
          <SchemeAddDrawerSlabs
            onChange={onChange}
            schemeDetails={schemeDetails}
            onBack={() => setActiveView('products')}
            onContinue={() => setActiveView('configs')}
          />
        ) : (
          <SchemeAddDrawerConfigs
            onChange={onChange}
            schemeDetails={schemeDetails}
            onBack={() => setActiveView('slabs')}
          />
        )}
      </div>
      {activeView === 'configs' && (
        <div className="scheme-add-drawer-footer">
          <div></div>
          <button
            style={theme.fontConfig.semiBold}
            onClick={onSubmit}
            className="scheme-add-drawer-footer-btn"
            disabled={isLoading}
          >
            {isLoading
              ? 'Please wait...'
              : schemeDetailsResponse?.id
              ? 'Save'
              : 'Create Scheme'}
          </button>
        </div>
      )}
    </Drawer>
  );
};
