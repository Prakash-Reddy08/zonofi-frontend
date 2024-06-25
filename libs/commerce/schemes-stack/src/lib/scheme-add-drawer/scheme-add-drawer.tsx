import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Drawer } from '@mui/material';
import {
  CfaDivisionCode,
  ErrorVariants,
  Location,
  Product,
  dispatch,
  getWorkspaceId,
  isOpenDrawerProps,
  showToast,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SchemeAddDrawerDetails } from './views/details';
import { SchemeAddDrawerSlabs } from './views/slabs';
import './scheme-add-drawer.scss';
import { SchemeAddDrawerProducts } from './views/products';
import { SchemeAddDrawerConfigs } from './views/configs';
import { ActiveView, SchemeDetails, Slab } from './model';

export interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
}

export const SchemeAddDrawer: React.FC<SchemeAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = useContext(ThemeContext);

  const [createSchemeFreeProduct, createSchemeFreeProductResponse] =
    useCreateBuyXGetYMutation();
  const [createSchemeDiscount, createSchemeDiscountResponse] =
    useCreateProductDiscountMutation();

  const [viewBlocks, setViewBlocks] = useState<string[]>(['name']);
  const [activeView, setActiveView] = useState<ActiveView>('details');
  const [isHovered, setIsHovered] = useState(false);
  const [schemeDetails, setSchemeDetails] = useState<SchemeDetails>({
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
  });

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
    let cfaDivisionCodes: CfaDivisionCode[] = [];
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
        startsAt: schemeDetails?.startDate,
        endsAt: schemeDetails?.endDate,
        promotionCode: schemeDetails?.code,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: ['All'],
        stateCodes: ['All'],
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
        customerCodes: ['All'],
        stateCodes: ['All'],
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
      console.log(
        'createSchemeFreeProductResponse: ',
        createSchemeFreeProductResponse
      );
      setIsOpenDrawer({
        open: false,
        type: 'new',
      });
      dispatch(
        showToast({
          message: 'Scheme created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [createSchemeFreeProductResponse]);

  useEffect(() => {
    if (createSchemeDiscountResponse?.isSuccess) {
      console.log(
        'createSchemeDiscountResponse: ',
        createSchemeDiscountResponse
      );
      setIsOpenDrawer({
        open: false,
        type: 'new',
      });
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

  console.log('schemeDetails: ', schemeDetails);

  return (
    <div>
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
            Add Scheme
          </span>
          {renderProgress()}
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
          {activeView === 'details' ? (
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
              {isLoading ? 'Please wait...' : 'Create Scheme'}
            </button>
          </div>
        )}
      </Drawer>
    </div>
  );
};
