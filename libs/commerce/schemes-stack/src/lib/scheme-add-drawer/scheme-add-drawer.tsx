import React, { useContext, useEffect, useState } from 'react';
import { Drawer } from '@mui/material';
import {
  CfaDivisionCode,
  Location,
  Product,
  getWorkspaceId,
  isOpenDrawerProps,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SchemeAddDrawerDetails } from './views/details';
import { SchemeAddDrawerSlabs } from './views/slabs';
import './scheme-add-drawer.scss';

interface Slab {
  minOrderQty: string;
  maxOrderQty: string;
  freeQty: string;
  discount: string;
}

interface SchemeDetails {
  name: string;
  code: string;
  type: 'freeProduct' | 'discount' | '';
  product: Product | null;
  cfas: Location[];
  startDate: string;
  endDate: string;
  slabs: Slab[];
}

interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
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

  const [activeView, setActiveView] = useState<'details' | 'slabs'>('details');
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

  const onCloseDrawer = () => {
    setIsOpenDrawer(false);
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
        customerCodes: [],
        skus: [schemeDetails?.product?.productVariants?.[0]?.sku || ''],
        slabs: schemeDetails?.slabs?.map((slab) => {
          return {
            minimumQty: Number(slab?.minOrderQty),
            maximumQty: Number(slab?.maxOrderQty),
            discountPercentage: Number(slab?.discount),
            entity: 'product',
          };
        }),
        stateCodes: [],
      });
    }
  };

  const renderProgress = () => {
    return (
      <div
        className="scheme-progress"
        style={{
          fontSize: 16,
          ...theme.fontConfig.semiBold,
        }}
      >
        <div
          className={`scheme-progress-step-circle scheme-progress-step-circle-1 ${
            activeView === 'details' && 'scheme-progress-active-circle'
          }`}
        >
          1
        </div>
        <span
          className={`scheme-progress-step-text scheme-progress-step-text-1  ${
            activeView === 'details' && 'scheme-progress-active-text'
          }`}
          onClick={() => setActiveView('details')}
        >
          Details
        </span>
        <div className="scheme-progress-step-divider" />
        <div
          className={`scheme-progress-step-circle scheme-progress-step-circle-2 ${
            activeView === 'slabs' && 'scheme-progress-active-circle'
          }`}
        >
          2
        </div>
        <span
          className={`scheme-progress-step-text scheme-progress-step-text-2 ${
            activeView === 'slabs' && 'scheme-progress-active-text'
          }`}
        >
          Slabs
        </span>
      </div>
    );
  };

  useEffect(() => {
    if (createSchemeFreeProductResponse?.isSuccess) {
      console.log(
        'createSchemeFreeProductResponse: ',
        createSchemeFreeProductResponse
      );
    }
  }, [createSchemeFreeProductResponse]);

  useEffect(() => {
    if (createSchemeDiscountResponse?.isSuccess) {
      console.log(
        'createSchemeDiscountResponse: ',
        createSchemeDiscountResponse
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
          sx: { width: '50%', overflowX: 'hidden', zIndex: 999999 },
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
            />
          ) : (
            <SchemeAddDrawerSlabs
              onChange={onChange}
              schemeDetails={schemeDetails}
              onBack={() => setActiveView('details')}
            />
          )}
        </div>
        <div className="scheme-add-drawer-footer">
          <div></div>
          <button
            style={theme.fontConfig.semiBold}
            onClick={() => {
              activeView === 'details' ? setActiveView('slabs') : onSubmit();
            }}
            className="scheme-add-drawer-footer-btn"
            disabled={false}
          >
            {activeView === 'details' ? 'Continue' : 'Add Scheme'}
          </button>
        </div>
      </Drawer>
    </div>
  );
};
