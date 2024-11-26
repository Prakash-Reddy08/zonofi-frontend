import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ProductVariants,
  useAppSelector,
  useGetLoggedInUserType,
  useGetProductsListMutation,
  useLazyGetDivisionsQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddProductScreenEnum,
  useAddProductContext,
} from './add-product-context';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { formatToIndianCurrency } from '../../helpers';
import { modifiedCategoryPayload } from './helper';

export const useUpdateAddProductInfo = () => {
  const {
    setDivisionList,
    setSelectedDivisionId,
    setCfaWithMOQ,
    selectedCfaWithMOQ,
    setSelectedCfaWithMOQ,
    setIsLoading,
    setProduct,
    setImages,
    setNavigationStack,
    setCurrentScreen,
  } = useAddProductContext();
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const { params } = useRoute();
  const { customerId } = channel || {};
  const [divisionsAPI, divisionApiRes] = useLazyGetDivisionsQuery();
  const [fetchProduct, productsRes] = useGetProductsListMutation();
  const [fetchCustomerDetails, customerDetailsRes] =
    useLazySearchCustomerQuery();
  const isCreateOrUpdateFlow = useGetLoggedInUserType() !== 'distributor';

  React.useEffect(() => {
    if (params?.id) {
      fetchProduct({
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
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
    }

    if (isCreateOrUpdateFlow) {
      divisionsAPI({
        workspaceId,
        isNoCache: true,
      });

      fetchCustomerDetails({
        workspaceId: workspaceId,
        inviteId: customerId || selectedPrincipal.inviteId || '',
        includeInactive: true,
        includeCFA: true,
        isNoCache: true,
      });
    }
  }, [params, isCreateOrUpdateFlow]);

  React.useEffect(() => {
    if (params?.id) {
      if (productsRes.isLoading || productsRes.isUninitialized) {
        // setIsLoading(true);
      }
      if (productsRes.isSuccess) {
        const rootCategoryPayload = productsRes?.data?.categoryTree.find(
          (item) => item.name === '__root_category__'
        );
        const product: ProductVariants = productsRes?.data?.products?.[0]
          ?.productVariants?.[0] as ProductVariants;
        const assets =
          product.assets?.map((asset) => ({
            type: `image/${asset.filename.split('.')?.[1] ?? 'jpeg'}`,
            name: asset.filename.split('.')[0],
            path: asset.redirectUrl,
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
          price: formatToIndianCurrency(product?.price?.toString() || ''),
          category: modifiedCategoryPayload(rootCategoryPayload),
          sku: product.sku,
          packSize: product.packSize?.toString() || '',
          minOrderQty: product.minOrderQty?.toString() || '',
          maxOrderQty: product.maxOrderQty?.toString() || '',
          qtyMultiplier: product.qtyMultiplier?.toString() || '',
          expiryDate: product.expiryDate?.toString() || '',
          currentStock: '',
        });
        setImages(assets);
        setSelectedCfaWithMOQ(selectedCfa);
      }
      if (productsRes.isError) {
        //  ToDo
      }
    }
  }, [productsRes, params]);

  React.useEffect(() => {
    if (customerDetailsRes.isSuccess && divisionApiRes.isSuccess) {
      const customerCfaData = customerDetailsRes.data.cfa?.flatMap((currCFA) =>
        currCFA.divisions.map((div) => ({
          name: currCFA.name,
          cfaId: currCFA.id,
          divisionId: div.id,
          cfaCode: currCFA.cfaCode,
          divisionName: div.name,
          divisionCode: div.code,
          divionsCount: currCFA?.divisions?.length,
          moq: '1',
        }))
      );

      const tempCustomerAssignedDivisions =
        divisionApiRes.data.divisions.filter((division) =>
          customerCfaData?.find(
            (curDivision) => curDivision.divisionId === division.id
          )
        );

      setDivisionList(tempCustomerAssignedDivisions);

      if (
        tempCustomerAssignedDivisions.length &&
        tempCustomerAssignedDivisions?.[0]?.id
      ) {
        setCfaWithMOQ(customerCfaData);
        setSelectedDivisionId(tempCustomerAssignedDivisions[0].id);

        if (
          !params?.id &&
          !selectedCfaWithMOQ.length &&
          customerCfaData.length
        ) {
          setSelectedCfaWithMOQ([customerCfaData[0]]);
        }
      }
    }
  }, [params?.id, customerDetailsRes, divisionApiRes]);
};
