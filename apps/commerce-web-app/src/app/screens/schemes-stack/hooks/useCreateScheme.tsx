import React, { useEffect, useState } from 'react';
import {
  CreateSchemeInitialState,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';

const schemeInitialState = {
  schemeName: '',
  schemeCode: '',
  schemeType: '',
  slabs: {
    minOrderQuantity: [0],
    maxOrderQuantity: [0],
    freeProduct: [0],
  },
  startDate: '',
  startTime: '',
  endDate: '',
  endTime: '',
  applySchemeFor: 'customers',
  isSpecific: false,
  customers: [],
  cfas: [],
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

  return {
    createSchemeData,
    selectedProduct: productDetailsAPIResponse?.data?.products?.[0]?.productVariants?.[0],
    onChange,
    currentStep,
    setCurrentStep,
    steps,
    onClose,
  };
};
