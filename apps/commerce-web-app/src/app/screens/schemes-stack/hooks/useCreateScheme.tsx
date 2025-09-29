import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CreateSchemeInitialState,
  DivisionDaum,
  MultiToastType,
  dispatch,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListQuery,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import dayjs from 'dayjs';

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
  const schemeId = params?.get('schemeId') || '';

  const [productDetailsAPI, productDetailsAPIResponse] =
    useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [createSchemeFreeProduct, createSchemeFreeProductResponse] =
    useCreateBuyXGetYMutation();
  const [createSchemeDiscount, createSchemeDiscountResponse] =
    useCreateProductDiscountMutation();
  const [schemeDetailsAPI, schemeDetailsAPIResponse] = useLazyGetSchemeQuery();
  const [cfaApi, cfaApiRes] = useLazyGetAllLocationsQuery();
  const [selectedProductId, setSelectedProductId] = useState<number>();
  const schemeFormRef = useRef(null);
  const [fetchCustomerList, fetchCustomerResponse] =
    useLazyGetCustomerListQuery();

  const fromSchemes = _.isEmpty(productId);

  const fromSchemeEdit = !_.isEmpty(schemeId);

  const getProductDetails = () => {
    productDetailsAPI({
      workspaceId: selectedPrincipal.sellerId || workspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCategoryCodesList: true,
        includeCfas: true,
        productVariantId: selectedProductId || Number(productId),
      },
      params: {
        pageNo: 1,
        pageSize: 10,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  };

  useEffect(() => {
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
    if (!fromSchemeEdit) {
      setCreateSchemeData(schemeInitialState_);
    }
  }, []);
  useEffect(() => {
    if (!_.isEmpty(productId) || selectedProductId) {
      getProductDetails();
    }
  }, [selectedProductId, productId]);

  useEffect(() => {
    if (!_.isEmpty(schemeId)) {
      schemeDetailsAPI({
        principalWorkspaceId: selectedPrincipal.sellerId || workspaceId,
        id: Number(schemeId),
      });
    }
  }, [schemeId]);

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
    if (fromSchemeEdit || fromSchemes) {
      navigate(CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST);
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
    }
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

    const startDate = createSchemeData?.startDate?.format('YYYY-MM-DD');

    const endDate = createSchemeData?.endDate?.format('YYYY-MM-DD');

    if (createSchemeData?.schemeType === 'freeProduct') {
      createSchemeFreeProduct({
        workspaceId: workspaceId,
        name: createSchemeData?.schemeName,
        enabled: true,
        startsAt: startDate,
        endsAt: endDate,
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
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Success',
          description: fromSchemeEdit
            ? 'Scheme updated Successfully'
            : 'Scheme Created Successfully',
          type: MultiToastType.SUCCESS,
        })
      );
      setTimeout(() => {
        dispatch(
          updateActionToastData({
            visibility: false,
            title: '',
            description: '',
            type: MultiToastType.SUCCESS,
          })
        );
      }, 3000);
      setCreateSchemeData(schemeInitialState);
      onClose();
    } else if (createSchemeFreeProductResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: fromSchemeEdit
            ? 'Failed to update Scheme'
            : 'Failed to create Scheme',
          type: MultiToastType.ERROR,
        })
      );
      setTimeout(() => {
        dispatch(
          updateActionToastData({
            visibility: false,
            title: '',
            description: '',
            type: MultiToastType.ERROR,
          })
        );
      }, 3000);
      setCreateSchemeData(schemeInitialState);
      onClose();
    }
  }, [createSchemeFreeProductResponse]);

  useEffect(() => {
    if (createSchemeDiscountResponse?.isSuccess) {
      setCreateSchemeData(schemeInitialState);
      onClose();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Success',
          description: fromSchemeEdit
            ? 'Scheme updated Successfully'
            : 'Scheme Created Successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (createSchemeDiscountResponse?.isError) {
      setCreateSchemeData(schemeInitialState);
      onClose();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: fromSchemeEdit
            ? 'Failed to update Scheme'
            : 'Failed to create Scheme',
          type: MultiToastType.ERROR,
        })
      );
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

  const handleNextClick = () => {
    if (schemeFormRef.current) {
      schemeFormRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    if (cfaApiRes?.isSuccess) {
      setCreateSchemeData((prev) => {
        return {
          ...prev,
          isSpecific: true,
          applySchemeFor: 'cfas',
          cfas: cfaApiRes?.data?.cfas,
        };
      });
    }
  }, [cfaApiRes]);

  useEffect(() => {
    if (fetchCustomerResponse?.isSuccess) {
      setCreateSchemeData((prev) => {
        return {
          ...prev,
          isSpecific: true,
          applySchemeFor: 'customers',
          customers: fetchCustomerResponse?.data?.customers.map(
            (eachCustomer) => {
              return {
                routes: eachCustomer?.routes ?? [],
                customer_segment: eachCustomer?.customer_segment ?? [],
                companyName: eachCustomer?.companyName ?? '',
                distributorCode: eachCustomer?.distributorCode,
                phone: eachCustomer?.phone ?? '-',
                id: eachCustomer?.id,
              };
            }
          ),
        };
      });
    }
  }, [fetchCustomerResponse]);

  const fetchCFAFn = (CFACodes) => {
    const payload = {
      workspaceId: workspaceId,
      fulfillmentLocationCodes: CFACodes,
      isNoCache: true,
    };
    cfaApi(payload);
  };

  const fetchCustomerFn = (customersCodes) => {
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      customerCodes: customersCodes,
    };
    fetchCustomerList(payloadObj);
  };

  useEffect(() => {
    if (schemeDetailsAPIResponse?.isSuccess && schemeDetailsAPIResponse?.data) {
      const minOrderQuantity = schemeDetailsAPIResponse?.data?.slabs?.map(
        (slab) =>
          Number(
            slab.args?.find(
              (x) => x?.name === 'minimumQty' || x?.name === 'qtyXFrom'
            )?.value
          )
      );
      const maxOrderQuantity = schemeDetailsAPIResponse?.data?.slabs?.map(
        (slab) =>
          Number(
            slab.args?.find(
              (x) => x?.name === 'maximumQty' || x?.name === 'qtyXTo'
            )?.value
          )
      );
      const discountPercentage = schemeDetailsAPIResponse?.data?.slabs?.map(
        (slab) => Number(slab.args?.find((x) => x?.name === 'discount')?.value)
      );
      const freeProduct = schemeDetailsAPIResponse?.data?.slabs?.map((slab) =>
        Number(slab.args?.find((x) => x?.name === 'qtyY')?.value)
      );

      const productIds: string[] = schemeDetailsAPIResponse?.data
        ?.productVariantIds
        ? JSON.parse(schemeDetailsAPIResponse?.data?.productVariantIds)
        : JSON.parse(schemeDetailsAPIResponse?.data?.variantIdsX);
      setSelectedProductId(Number(productIds[0]));

      const state = {
        schemeName: schemeDetailsAPIResponse?.data?.name ?? '',
        schemeCode: schemeDetailsAPIResponse?.data?.promotionCode ?? '',
        schemeType:
          schemeDetailsAPIResponse?.data?.promotionType === 'buy_x_get_y_free'
            ? 'freeProduct'
            : 'discount',
        slabs: {
          minOrderQuantity,
          maxOrderQuantity,
          freeProduct,
          discountPercentage,
        },
        startDate: schemeDetailsAPIResponse?.data?.startsAt
          ? dayjs(schemeDetailsAPIResponse?.data?.startsAt)
          : '',
        startTime: '',
        endDate: schemeDetailsAPIResponse?.data?.endsAt
          ? dayjs(schemeDetailsAPIResponse?.data?.endsAt)?.subtract(1, 'day')
          : '',
        endTime: '',
        applySchemeFor:
          schemeDetailsAPIResponse?.data?.cfaResponse?.length > 0
            ? 'cfas'
            : 'customers',
        isSpecific:
          schemeDetailsAPIResponse?.data?.customerCodes?.[0] !== 'ALL' ||
          schemeDetailsAPIResponse?.data?.cfaResponse?.length > 0,
        customers: [],
        cfas: createSchemeData?.cfas ? createSchemeData?.cfas : [],
        stateCodes: [],
      };
      setCreateSchemeData(state);
      if (
        schemeDetailsAPIResponse?.data?.customerCodes?.length > 0 &&
        schemeDetailsAPIResponse?.data?.customerCodes?.[0] !== 'ALL'
      ) {
        fetchCustomerFn(schemeDetailsAPIResponse?.data?.customerCodes);
      } else if (schemeDetailsAPIResponse?.data?.cfaResponse.length > 0) {
        const cfaCodesRes = schemeDetailsAPIResponse?.data?.cfaResponse.map(
          (each) => each?.cfaCode
        );
        fetchCFAFn(cfaCodesRes);
      }
    }
  }, [schemeDetailsAPIResponse]);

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
    fromSchemes,
    setSelectedProductId,
    selectedProductId,
    fromSchemeEdit,
    handleNextClick,
    schemeFormRef,
  };
};
