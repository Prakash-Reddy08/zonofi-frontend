import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Drawer } from '@mui/material';
import {
  CustomerData,
  DivisionDaum,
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
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SchemeAddDrawerDetails } from './views/details';
import { SchemeAddDrawerSlabs } from './views/slabs';
import './scheme-add-drawer.scss';
import { SchemeAddDrawerProducts } from './views/products';
import { SchemeAddDrawerConfigs } from './views/configs';
import { ActiveView, SchemeDetails, Slab } from './model';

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
  customers: [],
  stateCodes: [],
};

export interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
  refreshList: () => any;
  schemeDetailsResponseData: Scheme;
  schemeDetailsResponseIsLoading: boolean;
  schemeDetailsResponseIsError: boolean;
}

export const SchemeAddDrawer: React.FC<SchemeAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  refreshList,
  schemeDetailsResponseData,
  schemeDetailsResponseIsLoading,
  schemeDetailsResponseIsError,
}) => {
  const workspaceId: string = useAppSelector(getWorkspaceId);
  const { theme } = useContext(ThemeContext);

  const [createSchemeFreeProduct, createSchemeFreeProductResponse] =
    useCreateBuyXGetYMutation();
  const [createSchemeDiscount, createSchemeDiscountResponse] =
    useCreateProductDiscountMutation();
  const [fetchProductDetailsAPI] = useGetProductsListMutation();
  const [fetchCfas] = useLazyGetAllLocationsQuery();
  const [fetchCustomers] = useLazyGetCustomerListQuery();

  const [viewBlocks, setViewBlocks] = useState<string[]>([
    'name',
    'type',
    'dates',
  ]);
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
    val: string | Product | Location[] | Slab[] | CustomerData[] | null,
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
      const temp = cfa?.divisionData?.map((division: DivisionDaum) => {
        return {
          cfaCode: cfa?.fulfillmentLocationCode,
          divisionCode: division?.code,
        };
      });
      cfaDivisionCodes?.push(...temp);
    });

    const customerCodes = schemeDetails?.customers?.map(
      (customer) => customer?.distributorCode
    );

    if (schemeDetails?.type === 'freeProduct') {
      createSchemeFreeProduct({
        workspaceId: workspaceId,
        name: schemeDetails?.name,
        enabled: true,
        startsAt: schemeDetails?.startDate,
        endsAt: schemeDetails?.endDate,
        promotionCode: schemeDetails?.code,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: customerCodes,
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
        startsAt: schemeDetails?.startDate,
        endsAt: schemeDetails?.endDate,
        promotionCode: schemeDetails?.code,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: customerCodes,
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
      onCloseDrawer();
      refreshList();
      dispatch(
        showToast({
          message: schemeDetailsResponseData?.id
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
      onCloseDrawer();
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
    if (isOpenDrawer?.type === 'edit' && schemeDetailsResponseData?.id) {
      let selectedProduct;
      let variantId;
      if (
        schemeDetailsResponseData?.productVariantIds ||
        schemeDetailsResponseData?.variantIdsX
      ) {
        variantId = JSON.parse(
          schemeDetailsResponseData?.productVariantIds ||
            schemeDetailsResponseData?.variantIdsX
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

          const cfas: Location[] = [];
          const customers: CustomerData[] = [];

          if (schemeDetailsResponseData?.cfaResponse?.length !== 0) {
            schemeDetailsResponseData?.cfaResponse?.map(async (cfa) => {
              let cfaInfo = await fetchCfas({
                workspaceId: workspaceId,
                pageNo: 1,
                pageSize: 10,
                searchKey: cfa?.cfaCode,
              })
                ?.unwrap()
                ?.then((res) => {
                  return res?.cfas?.[0];
                });
              cfas.push(cfaInfo);
            });
          }

          if (schemeDetailsResponseData?.customerCodes?.length !== 0) {
            schemeDetailsResponseData?.customerCodes?.map(async (customer) => {
              let customerInfo = await fetchCustomers({
                workspaceId: workspaceId,
                pageNo: 1,
                pageSize: 10,
                searchKey: customer,
              })
                ?.unwrap()
                ?.then((res) => {
                  return res?.customers?.[0];
                });
              customerInfo && customers.push(customerInfo);
            });
          }

          setViewBlocks(['details', 'code', 'type', 'dates']);
          setSchemeDetails({
            id: schemeDetailsResponseData?.id,
            name: schemeDetailsResponseData?.name,
            code: schemeDetailsResponseData?.promotionCode || '',
            type:
              schemeDetailsResponseData?.promotionType === SchemeTypes.BUYXGETY
                ? 'freeProduct'
                : 'discount',
            product: selectedProduct || null,
            cfas: cfas,
            startDate: schemeDetailsResponseData?.startsAt,
            endDate: schemeDetailsResponseData?.endsAt,
            slabs: schemeDetailsResponseData?.slabs?.map((slab) => {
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
            }),
            customers: customers,
            stateCodes: [],
          });
        })();
        console.log('selectedProduct: ', selectedProduct);
      }
    }
  }, [isOpenDrawer?.open, schemeDetailsResponseData?.id]);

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
          {schemeDetailsResponseIsLoading || schemeDetailsResponseData?.id
            ? 'Edit Scheme'
            : 'Add Scheme'}
        </span>
        {schemeDetailsResponseIsLoading || schemeDetailsResponseIsError
          ? null
          : renderProgress()}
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
      {schemeDetailsResponseIsError ? (
        <span
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          Something went wrong!
        </span>
      ) : (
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
      )}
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
              : schemeDetailsResponseData?.id
              ? 'Save'
              : 'Create Scheme'}
          </button>
        </div>
      )}
    </Drawer>
  );
};
