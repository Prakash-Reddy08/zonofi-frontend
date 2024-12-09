import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ProductVariants,
  useAppSelector,
  useGetLoggedInUserType,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddProductScreenEnum,
  useAddProductContext,
} from './add-product-context';
import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { formatToIndianCurrency } from '../../helpers';
import { modifiedCategoryPayload } from './helper';
import { SellerActionStackParamList } from '../../navigation';
import { cloneDeep } from 'lodash';
import { v4 as uuidv4 } from 'uuid';
/**
 * Custom hook to handle adding or updating product information.
 *
 * **Add Product Case:**
 * - Fetch selected customer details (like cfa and division).
 * - Assign default division and CFA.
 * - Fetch the list of CFAs and divisions.
 *
 * **Update Product Case:**
 * - Fetch product details.
 * - Fetch the list of CFAs and divisions.
 *
 */
export const useUpdateAddProductInfo = () => {
  const {
    setDivisionList,
    setSelectedDivisionId,
    setCfaWithMOQ,
    setSelectedCfaWithMOQ,
    setProduct,
    setImages,
    setNavigationStack,
    setCurrentScreen,
    setIsProductDetailLoading,
    setProductDetail,
    isRefetchProductDetail,
    setIsRefetchProductDetail,
  } = useAddProductContext();
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const { params } =
    useRoute<RouteProp<SellerActionStackParamList, 'AddProductScreen'>>();
  const isProductDetail = React.useMemo(
    () => Boolean(params?.id),
    [params?.id]
  );

  const { customerId } = channel || {};
  const [divisionsAPI, divisionApiRes] = useLazyGetDivisionsQuery();
  const [fetchProduct, productsRes] = useGetProductsListMutation();
  const [cfaApi, cfaApiRes] = useLazyGetAllLocationsQuery();
  const [fetchCustomerDetails, customerDetailsRes] =
    useLazySearchCustomerQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const isCreateOrUpdateFlow = loggedInUserType !== 'distributor';
  const getProductDetailData = () => {
    fetchProduct({
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryTreeList: true,
        productVariantId: params?.id,
      },
      params: {
        pageNo: 1,
        pageSize: 1,
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      },
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
    setNavigationStack([]);
    setCurrentScreen(AddProductScreenEnum.PREVIEW_SCREEN);
    setIsRefetchProductDetail(false);
  };

  React.useEffect(() => {
    if (isProductDetail) {
      getProductDetailData();
    }
    if (isCreateOrUpdateFlow) {
      divisionsAPI({
        workspaceId,
        isNoCache: true,
      });

      cfaApi({
        workspaceId,
        isNoCache: true,
      });

      if (params?.isForCurrentCustomer) {
        fetchCustomerDetails({
          workspaceId: workspaceId,
          inviteId: customerId || selectedPrincipal?.inviteId || '',
          // inviteId: '69e93da3-8d58-40b8-a740-f864c0d8764e',
          includeInactive: true,
          includeCFA: true,
          isNoCache: true,
        });
      }
    }
  }, [isProductDetail, isCreateOrUpdateFlow]);

  React.useEffect(() => {
    if (isRefetchProductDetail) {
      getProductDetailData();
    }
  }, [isRefetchProductDetail]);

  React.useEffect(() => {
    if (isProductDetail) {
      if (productsRes.isLoading || productsRes.isUninitialized) {
        setIsProductDetailLoading(true);
      }
      if (productsRes.isSuccess) {
        const rootCategoryPayload = productsRes?.data?.categoryTree?.find(
          (item) => item.name === '__root_category__'
        );
        let product: ProductVariants = productsRes?.data?.products?.[0]
          ?.productVariants?.[0] as ProductVariants;
        const cfaId =
          (loggedInUserType === 'cfa' ? product?.cfas?.[0]?.cfaId : '') ||
          undefined;
        product = {
          ...product,
          isLocked: cfaId
            ? !product?.isActiveForOrderCfaIds?.includes(cfaId)
            : false,
        };

        const assets =
          cloneDeep(product?.assets)
            ?.sort((img1, img2) => img1?.sequenceNo - img2?.sequenceNo)
            .map((asset) => ({
              type: `image/${asset.filename.split('.')?.[1] ?? 'jpeg'}`,
              name: asset?.filename,
              path: asset?.redirectUrl,
              id: uuidv4(),
            })) || [];

        const division = productsRes?.data?.divisionSummary?.[0];
        const selectedCfa =
          productsRes?.data?.cfaSummary?.map((cfa) => ({
            name: cfa.supplierName,
            cfaId: cfa.cfaId,
            divisionId: division.divisionId,
            divisionName: division.name,
            divisionCode: division.divisionCode,
            cfaCode: cfa.cfaCode,
            divionsCount: 1,
            moq: String(cfa.minOrderQty || '1'),
          })) || [];

        setProduct({
          title: product.name || product.shortName || '',
          description: product.shortDescription || '',
          price: formatToIndianCurrency(
            (product?.price / 100).toString() || ''
          ),
          category: modifiedCategoryPayload(rootCategoryPayload),
          sku: product.sku,
          packSize: product.packSize?.toString() || '',
          minOrderQty: product.minOrderQty?.toString() || '',
          maxOrderQty: product.maxOrderQty?.toString() || '',
          qtyMultiplier: product.qtyMultiplier?.toString() || '',
          expiryDate: product.expiryDate?.toString() || '',
          currentStock: '',
          id: product?.id?.toString(),
        });
        setImages(assets);
        setSelectedCfaWithMOQ(selectedCfa);
        setSelectedDivisionId(division?.divisionId);
        setProductDetail(product);
        setIsProductDetailLoading(false);
      }
      if (productsRes.isError) {
        setIsProductDetailLoading(false);
      }
    }
  }, [productsRes, params]);

  React.useEffect(() => {
    if (
      // check product details flow not present
      !params?.id &&
      // check add product for current cutomer (price list) flow
      params?.isForCurrentCustomer &&
      customerDetailsRes.isSuccess &&
      divisionApiRes.isSuccess
    ) {
      const firstcustomerCfa = customerDetailsRes.data?.cfa?.[0];
      const defaultSelectedCustomerCfa = {
        name: firstcustomerCfa?.name,
        cfaId: firstcustomerCfa?.id,
        divisionId: firstcustomerCfa?.divisions?.[0]?.id,
        cfaCode: firstcustomerCfa?.cfaCode,
        divisionName: firstcustomerCfa?.divisions?.[0]?.name,
        divisionCode: firstcustomerCfa?.divisions?.[0]?.code,
        divionsCount: firstcustomerCfa?.divisions?.length,
        moq: '1',
        isDefault: true,
      };

      if (defaultSelectedCustomerCfa.divisionId) {
        setSelectedDivisionId(defaultSelectedCustomerCfa.divisionId);
        setSelectedCfaWithMOQ([defaultSelectedCustomerCfa]);
      }
    }
  }, [params, customerDetailsRes, divisionApiRes]);

  React.useEffect(() => {
    if (isCreateOrUpdateFlow && divisionApiRes.data?.divisions?.length) {
      const divisionData = cloneDeep(divisionApiRes.data?.divisions);
      setDivisionList(divisionData);
    }
  }, [isCreateOrUpdateFlow, divisionApiRes]);

  React.useEffect(() => {
    if (isCreateOrUpdateFlow && cfaApiRes.data?.cfas?.length) {
      const cfaData = cfaApiRes.data?.cfas.map((item) => ({
        name: item?.supplierName || item?.name || '',
        cfaId: item?.id || '',
        cfaCode: item?.fulfillmentLocationCode || '',
        moq: item?.minOrderQty?.toString() || '1',
      }));
      setCfaWithMOQ(cfaData);
    }
  }, [isCreateOrUpdateFlow, cfaApiRes]);
};
