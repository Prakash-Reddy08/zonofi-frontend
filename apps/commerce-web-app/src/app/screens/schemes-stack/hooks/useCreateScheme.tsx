import React, { useEffect, useMemo, useState } from 'react';
import {
  CreateSchemeInitialState,
  DivisionDaum,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';

const schemeInitialState = {
  schemeName: '',
  schemeCode: '',
  schemeType: 'freeProduct',
  slabs: {
    minOrderQuantity: [null],
    maxOrderQuantity: [null],
    freeProduct: [null],
    discountPercentage: [null],
  },
  startDate: '',
  startTime: '',
  endDate: '',
  endTime: '',
  applySchemeFor: 'customers',
  isSpecific: false,
  customers: [],
  cfas: [],
  stateCodes: [],
};

export const useCreateScheme = () => {
  const [createSchemeData, setCreateSchemeData] =
    useState<CreateSchemeInitialState>(schemeInitialState);
  const steps = ['Details', 'Config and Publish'];
  const [currentStep, setCurrentStep] = useState<string>(steps[0]);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const productId = params?.get('id') || '';
  const [productDetailsAPI, productDetailsAPIResponse] =
    useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [createSchemeFreeProduct, createSchemeFreeProductResponse] =
    useCreateBuyXGetYMutation();
  const [createSchemeDiscount, createSchemeDiscountResponse] =
    useCreateProductDiscountMutation();

  const getProductDetails = () => {
    productDetailsAPI({
      workspaceId: selectedPrincipal.sellerId || workspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCategoryCodesList: true,
        includeCfas: true,
        productVariantId: Number(productId),
      },
      params: {
        pageNo: 1,
        pageSize: 10,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  };
  useEffect(() => {
    if (productId) {
      getProductDetails();
      const schemeInitialState_ = {
        schemeName: '',
        schemeCode: '',
        schemeType: 'freeProduct',
        slabs: {
          minOrderQuantity: [null],
          maxOrderQuantity: [null],
          freeProduct: [null],
          discountPercentage: [null],
        },
        startDate: '',
        startTime: '',
        endDate: '',
        endTime: '',
        applySchemeFor: 'customers',
        isSpecific: false,
        customers: [],
        cfas: [],
        stateCodes: [],
      };
      setCreateSchemeData(schemeInitialState_);
    }
  }, []);


  const onChange = (key: string, val: any) => {
    setCreateSchemeData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const onClose = () => {
    setCurrentStep('Details');
    setCreateSchemeData(schemeInitialState);
    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
  };

  const onSubmit = () => {
    let cfaDivisionCodes: any[] = [];
    createSchemeData?.cfas?.forEach((cfa) => {
      const temp = cfa?.divisionData?.map((division: DivisionDaum) => {
        return {
          cfaCode: cfa?.fulfillmentLocationCode,
          divisionCode: division?.code,
        };
      });
      cfaDivisionCodes?.push(...temp);
    });

    const customerCodes = createSchemeData?.customers?.map(
      (customer) => customer?.distributorCode
    );

    const slabsLength = createSchemeData?.slabs?.minOrderQuantity?.length;
    const sku = [
      productDetailsAPIResponse?.data?.products?.[0]?.productVariants?.[0]
        ?.sku || '',
    ];

    if (createSchemeData?.schemeType === 'freeProduct') {
      createSchemeFreeProduct({
        workspaceId: workspaceId,
        name: createSchemeData?.schemeName,
        enabled: true,
        startsAt:   createSchemeData?.startDate,
        endsAt: createSchemeData?.endDate,
        promotionCode: createSchemeData?.schemeCode,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: customerCodes,
        stateCodes: createSchemeData?.stateCodes,
        slabs: Array(slabsLength)
          .fill(0)
          .map((_, index) => {
            return {
              qtyXFrom: String(
                createSchemeData?.slabs?.minOrderQuantity[index]
              ),
              qtyXTo: String(createSchemeData?.slabs?.maxOrderQuantity[index]),
              qtyY: String(createSchemeData?.slabs?.freeProduct[index]),
              type: 'inclusive',
              SkusX: sku,
              SkusY: sku,
            };
          }),
      });
    } else {

    const startDate = 
    `${createSchemeData?.startDate?.format('YYYY-MM-DD')} ${
      !_.isEmpty(createSchemeData?.startTime)
        ? createSchemeData?.startTime?.format('HH:mm:ss')
        : '00:00:00'
    }` || ''


    const endDate =  `${createSchemeData?.endDate?.format('YYYY-MM-DD')} ${
      !_.isEmpty(createSchemeData?.endTime)
        ? createSchemeData?.endTime?.format('HH:mm:ss')
        : '00:00:00'
    }`
      createSchemeDiscount({
        workspaceId: workspaceId,
        name: createSchemeData?.schemeName,
        enabled: true,
        startsAt: startDate,
        endsAt: endDate,
        promotionCode: createSchemeData?.schemeCode,
        cfaDivisionCodes: cfaDivisionCodes,
        customerCodes: customerCodes,
        stateCodes: createSchemeData?.stateCodes,
        skus: sku,
        slabs: Array(slabsLength)
          .fill(0)
          .map((_, index) => {
            return {
              minimumQty: createSchemeData?.slabs?.minOrderQuantity[index],
              maximumQty: createSchemeData?.slabs?.maxOrderQuantity[index],
              discountPercentage:
                createSchemeData?.slabs?.discountPercentage[index],
              entity: 'product',
            };
          }),
      });
    }
  };

  useEffect(() => {
    if (createSchemeFreeProductResponse?.isSuccess) {
      setCreateSchemeData(schemeInitialState);
      onClose();
    }
  }, [createSchemeFreeProductResponse]);

  useEffect(() => {
    if (createSchemeDiscountResponse?.isSuccess) {
      setCreateSchemeData(schemeInitialState);
      onClose();
    }
  }, [createSchemeDiscountResponse]);

  const isLoading = useMemo(() => {
    return (
      createSchemeDiscountResponse?.isLoading ||
      createSchemeFreeProductResponse?.isLoading
    );
  }, [createSchemeDiscountResponse, createSchemeFreeProductResponse]);

  const getPrimaryButtonStatus = () => {
    if (currentStep === 'Details') {
      return (
        !_.isEmpty(createSchemeData?.schemeName) &&
        !_.isEmpty(createSchemeData?.schemeCode) &&
        !_.isEmpty(createSchemeData?.schemeType) &&
        createSchemeData?.slabs?.maxOrderQuantity?.every(
          (x) => x !== 0 && x !== null
        ) &&
        createSchemeData?.slabs?.minOrderQuantity?.every(
          (x) => x !== 0 && x !== null
        ) &&
        (createSchemeData?.slabs?.freeProduct?.every(
          (x) => x !== 0 && x !== null
        ) ||
          createSchemeData?.slabs?.discountPercentage?.every(
            (x) => x !== 0 && x !== null
          ))
      );
    } else {
      return (
        !_.isEmpty(createSchemeData?.startDate) &&
        !_.isEmpty(createSchemeData?.endDate) &&
        (!createSchemeData?.isSpecific ||
          !_.isEmpty(createSchemeData?.cfas) ||
          !_.isEmpty(createSchemeData?.customers) ||
          !_.isEmpty(createSchemeData?.stateCodes))
      );
    }
  };

  return {
    createSchemeData,
    selectedProduct:
      productDetailsAPIResponse?.data?.products?.[0]?.productVariants?.[0],
    onChange,
    currentStep,
    setCurrentStep,
    steps,
    onClose,
    onSubmit,
    isLoading,
    getPrimaryButtonStatus,
  };
};
