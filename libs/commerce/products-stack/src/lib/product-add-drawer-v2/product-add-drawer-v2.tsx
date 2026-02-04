import React, { useState } from 'react';
import {
  isOpenDrawerProps,
  Product,
  ProductDivisionSummary,
  usePostProductDetailsMutation,
  useGetCategoriesMutation,
  useAssignCategoryToProductMutation,
  dispatch,
  showToast,
  ErrorVariants,
  getWorkspaceId,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  CreateProductRequest,
  useGetProductsListMutation,
  updateShowChecklistCompletionModal,
  getTourDataFromFirbase,
  getIsTourActive,
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  updateActiveTourTooltipIndex,
  ProductVariants,
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { ProductForm } from './components/ProductForm/ProductForm';
import dayjs from 'dayjs';
import { CompleteProductFormData } from './types';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { Spinner } from '@zonofi/commerce-common';
import { toMajorCurrency, toMinorCurrency } from '@zonofi/common';

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

interface ProductAddDrawerV2Props {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => void;
  getProducts: () => void;
  productDetailsResponse: Product[];
  productDetailsResponseIsLoading: boolean;
  productDetailsDivisionSummary: ProductDivisionSummary | undefined;
  selectedId: number;
  setIsOpenDeatilsDrawer: (val: boolean) => void;
  editOpenedFromList: boolean;
  productId?: number;
}

// Add interface for complete form data

export const ProductAddDrawerV2: React.FC<ProductAddDrawerV2Props> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getProducts,
  productDetailsResponse,
  productDetailsResponseIsLoading,
  selectedId,
  setIsOpenDeatilsDrawer,
  editOpenedFromList,
  productId,
}) => {
  // RTK Queries
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const [assignCategoriesToProduct] = useAssignCategoryToProductMutation();
  const [listCategoriesAPI] = useGetCategoriesMutation();
  const [openAddDrawer, setOpenAddDrawer] = useState(false);

  // Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    msg: '',
    title: '',
  });
  // Add form state at drawer level
  const [formData, setFormData] = useState<CompleteProductFormData>({
    // Basic details
    title: '',
    description: '',
    price: '',
    sku: '',
    categories: [],

    // Organize product
    hsn: '',
    upc: '',
    headDivision: { value: '', label: '' },
    division: '',
    cfas: [],
    cfaMap: {},
    // Pricing and tax
    mrp: '',
    tax: { value: '', label: '' },
    ptr: '',
    taxCategory: '',

    // Base unit and pack size
    baseUom: '',
    packSize: '',
    boxQty: '',
    uom: { value: '', label: '' },

    // Product attributes
    sortOrder: '',
    shelfLife: '',
    maxOrderQty: '',
    qtyMultiplier: '',
    expiryDate: '',
    expiryBeforeAfter: { value: '', label: '' },
    period: { value: '', label: '' },
    conditions: '',

    // Shipping and size
    grossWeight: '',
    netWeight: '',
    volume: '',
    facets: [],

    additionalUOM: '',
    weightUOM: '',
    stockOnHand: '1',
  });

  React.useEffect(() => {
    if (isOpenDrawer?.open) {
      setOpenAddDrawer(isOpenDrawer?.open);
    }
  }, [isOpenDrawer?.open]);

  React.useEffect(() => {
    if (openAddDrawer) {
      setFormData({
        // Basic details
        title: '',
        description: '',
        price: '',
        sku: '',
        categories: [],

        // Organize product
        hsn: '',
        upc: '',
        headDivision: { value: '', label: '' },
        division: '',
        cfas: [],
        cfaMap: {},

        // Pricing and tax
        mrp: '',
        ptr: '',
        tax: { value: '', label: '' },
        taxCategory: '',

        // Base unit and pack size
        baseUom: '',
        packSize: '',
        boxQty: '',
        uom: { value: '', label: '' },

        // Product attributes
        sortOrder: '',
        shelfLife: '',
        maxOrderQty: '',
        qtyMultiplier: '',
        expiryDate: '',
        expiryBeforeAfter: { value: '', label: '' },
        period: { value: '', label: '' },
        conditions: '',

        // Shipping and size
        grossWeight: '',
        netWeight: '',
        volume: '',
        facets: [],
        additionalUOM: '',
        weightUOM: '',
        stockOnHand: '1',
      });
    }
  }, [isOpenDrawer]);

  const handleCreateProduct = async (formData: CompleteProductFormData) => {
    const isCFAError = formData.division && formData.cfas?.length === 0;

    // Return early if there's a CFA error
    if (isCFAError) {
      dispatch(
        showToast({
          message: 'Please select at least one CFA when division is selected',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      return;
    }

    // Create: stockOnHand must be > 1
    if (isOpenDrawer?.type !== 'edit') {
      const stockVal = Number(formData?.stockOnHand);
      if (isNaN(stockVal) || stockVal <= 1) {
        dispatch(
          showToast({
            message: 'Stock on Hand must be a number greater than 1',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
        return;
      }
    }

    const updatedFacets = (formData?.facets || [])
      ?.filter((f) => f?.name && f?.value)
      ?.map((facet) => ({
        name: facet?.name,
        facetCode: `${facet?.name}Facet`,
        facetValues: [
          {
            facetValue: facet?.value,
            facetValueCode: facet?.value,
          },
        ],
        facetValueCode: `${facet?.name}Value`,
      }));
    try {
      // Create product variant with all fields
      let productVariant: ProductVariants = {
        name: formData?.title,
        sku: formData?.sku,
        sortOrder: Number(formData?.sortOrder) || 0,
        shortName: formData?.title,
        shortDescription: formData?.description,
        taxCategoryCode: formData?.taxCategory,
        hsnCode: formData?.hsn,
        baseUom: formData?.baseUom,
        packSize: Number(formData?.packSize),
        minOrderQty: 1, // Default value
        maxOrderQty: Number(formData?.maxOrderQty),
        qtyMultiplier: Number(formData?.qtyMultiplier),
        grossWeight: Number(formData?.grossWeight),
        netWeight: Number(formData?.netWeight),
        volume: Number(formData?.volume),
        warrentyInformation: '', // Add if needed
        condition: formData?.conditions,
        facets: updatedFacets as any,
        MRP: toMinorCurrency(Number(formData?.mrp)),
        price: toMinorCurrency(Number(formData?.price)),
        PTR: toMinorCurrency(Number(formData?.ptr)),
        upcCode: formData?.upc,
        stock: 0, // Add if needed
        ZINS: false, // Add if needed
        listPrice: 0,
        sales: 0, // Add if needed
        minRemShelfLife: Number(formData?.shelfLife),

        expiryDate: formData?.expiryDate
          ? dayjs(formData?.expiryDate).format('YYYY-MM-DD')
          : '',
        manufacturingDate: '', // Add if needed
        bestBeforeOrAfter: formData?.expiryBeforeAfter?.value,
        bestAfter: formData?.period?.value,
        caseSize: Number(formData?.boxQty),
        additionalUOM: formData?.additionalUOM,
        weightUOM: formData?.weightUOM,
        stockOnHand:
          isOpenDrawer?.type === 'edit'
            ? formData?.stockOnHand === '' ||
              formData?.stockOnHand === undefined
              ? 0
              : Number(formData?.stockOnHand)
            : (Number(formData?.stockOnHand) || 0) > 0
              ? Number(formData?.stockOnHand)
              : 1,
      };

      if (isOpenDrawer?.type === 'edit') {
        productVariant = {
          ...productVariant,
          id: selectedId,
        };
      }

      const divisionCFACodes = formData.cfas?.map((cfa) => ({
        divisionCode: formData.division,
        cfaCode: cfa.cfaCode,
        isActive: true,
      }));

      // Create main product payload
      const createBody: CreateProductRequest = {
        parentSku:
          formData?.parentSku ||
          productDetailsResponse?.[0]?.parentSku ||
          formData?.sku,
        name: productVariant?.name,
        productVariants: [productVariant],
        customFields: {},
        productAttributes: [
          {
            baseUom: formData?.uom?.value ?? '0',
            packSize: Number(formData?.packSize),
          },
        ],
        divisionCFACodes: divisionCFACodes,
      };

      // Create product
      if (isOpenDrawer?.type === 'edit') {
        await createProduct({
          workspaceId: selectedPrincipal?.sellerId,
          body: {
            ...createBody,
            ...(formData?.parentSku === productDetailsResponse?.[0]?.parentSku
              ? {
                  id: productId || productDetailsResponse?.[0]?.id,
                }
              : {}),
          },
        })
          .unwrap()
          .then((res) => {
            console.log(res, 'res');
          });
      } else {
        await createProduct({
          workspaceId: selectedPrincipal?.sellerId,
          body: createBody,
        })
          .unwrap()
          .then((res) => {
            console.log(res, 'res');
          });
      }

      dispatch(
        showToast({
          message: 'Product created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setOpenAddDrawer(false);
      onCloseAddProductDrawer(true);
    } catch (error: any) {
      setToastMsg({
        title: 'Error',
        toastType: ToastType.ERROR,
        msg:
          (createProductResponse?.error as any)?.data?.message ??
          'Product with SKU already exists',
        toast: true,
      });
    }
  };

  React.useEffect(() => {
    if (createProductResponse?.isSuccess) {
      if (isTourActive) {
        const checklistItemId = tourDataFromFirebase?.find(
          (tour) => tour.order === activeChecklistItemIndex
        )?.id;
        console.log('checklistItemId', checklistItemId);
        checklistItemId && updateTourProgress(checklistItemId);
        isOpenDrawer.type !== 'edit' &&
          dispatch(updateShowChecklistCompletionModal(2));
      } else {
        isOpenDrawer.type !== 'edit' &&
          updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 6);
      }
      createProductResponse?.data &&
        assignCategoriesToProduct({
          workspaceId,
          sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
          productIds: createProductResponse?.data?.productVariantId
            ? [createProductResponse?.data?.product]
            : [],
          categoryIds: formData?.categories.map((item) => Number(item)),
        });

      if (isOpenDrawer?.type === 'edit') {
        if (isTourActive) {
          const checklistItemId = tourDataFromFirebase?.find(
            (tour) => tour.order === activeChecklistItemIndex
          )?.id;
          console.log('checklistItemId', checklistItemId);
          if (activeTourTooltipIndex === 4) {
            checklistItemId && updateTourProgress(checklistItemId);
            dispatch(updateActiveTourTooltipIndex(7));
          }
        } else {
          updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 5);
          setIsOpenDeatilsDrawer(true);
        }
        getProducts();
      }
    } else if (createProductResponse?.isError) {
      setToastMsg({
        title: 'Error',
        toastType: ToastType.ERROR,
        msg:
          (createProductResponse?.error as any)?.data?.message ??
          'Product with SKU already exists',
        toast: true,
      });
    }
  }, [createProductResponse]);

  const onCloseAddProductDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getProducts();
    }
  };

  const [getProductDetails, { data, isLoading }] = useGetProductsListMutation();
  const customerId = selectedPrincipal?.inviteId;

  React.useEffect(() => {
    if (selectedId) {
      getProductDetails({
        workspaceId,
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          productVariantId: Number(selectedId),
        },
        params: {
          pageNo: 1,
          pageSize: 10,
          customerId,
        },
      });
    }
  }, [selectedId, workspaceId, customerId, getProducts]);

  // Add useEffect to set form data when productDetails is available
  React.useEffect(() => {
    if (data && isOpenDrawer?.type === 'edit') {
      const productDetails = data?.products?.[0]?.productVariants?.[0] ?? null;
      console.log('productDetails', productDetails);
      if (productDetails) {
        setFormData({
          // Basic details
          parentSku: data?.products?.[0]?.parentSku,
          facets:
            productDetails?.facets?.map((i) => {
              return {
                name: i?.name || 'NA',
                value: i?.values?.[0]?.facetValue || 'NA',
              };
            }) || [],
          title: productDetails.name || '',
          description: productDetails.shortDescription || '',
          price: productDetails.price
            ? toMajorCurrency(productDetails.price).toString()
            : '',
          sku: productDetails.sku || '',
          ptr: productDetails.PTR
            ? toMajorCurrency(productDetails.PTR).toString()
            : '',

          categories:
            productDetails.categories?.map((cat) =>
              cat.categoryId.toString()
            ) || [],
          cfas:
            data?.cfaSummary?.map((cfa) => ({
              cfaCode: cfa.cfaCode,
              id: cfa.cfaId,
              supplierName: cfa.supplierName,
              minOrderQty: cfa.minOrderQty,
            })) || [],
          // Organize product
          hsn: productDetails.hsnCode || '',
          upc: productDetails.upcCode || '',
          headDivision: productDetails.division?.[0]?.headDivision
            ? {
                value: productDetails.division[0].headDivision?.code || '',
                label: productDetails.division[0].headDivision?.name || '',
              }
            : { value: '', label: '' },
          division: productDetails.division?.[0]?.divisionCode
            ? productDetails?.division[0]?.divisionCode
            : '',

          // Pricing and tax
          mrp: productDetails.MRP
            ? toMajorCurrency(productDetails.MRP).toString()
            : '',
          tax: productDetails.taxCategory
            ? {
                value: productDetails.taxCategory.id?.toString() || '',
                label: productDetails.taxCategory.name || '',
              }
            : { value: '', label: '' },
          taxCategory: productDetails.taxCategory?.name || '',

          // Base unit and pack size
          baseUom: productDetails.baseUom || '',
          packSize: productDetails.packSize?.toString() || '',
          boxQty: productDetails.caseSize?.toString() || '',
          uom: productDetails.erpUOM
            ? { value: productDetails.erpUOM, label: productDetails.erpUOM }
            : { value: '', label: '' },

          // Product attributes
          sortOrder: productDetails.sortOrder?.toString() || '',
          shelfLife: productDetails.minRemShelfLife?.toString() || '',
          maxOrderQty: productDetails.maxOrderQty?.toString() || '',
          qtyMultiplier: productDetails.qtyMultiplier?.toString() || '',
          expiryDate: productDetails.expiryDate || '',
          expiryBeforeAfter: productDetails.bestBeforeOrAfter
            ? {
                value: productDetails.bestBeforeOrAfter,
                label: productDetails.bestBeforeOrAfter,
              }
            : { value: '', label: '' },
          period: productDetails.bestAfter
            ? {
                value: productDetails.bestAfter,
                label: productDetails.bestAfter,
              }
            : { value: '', label: '' },
          conditions: productDetails.condition || '',

          // Shipping and size
          grossWeight: productDetails.grossWeight?.toString() || '',
          netWeight: productDetails.netWeight?.toString() || '',
          volume: productDetails.volume?.toString() || '',
          weightUOM: productDetails.weightUOM?.toString() || '',
          additionalUOM: productDetails.additionalUOM?.toString() || '',
          stockOnHand:
            productDetails.stock !== undefined && productDetails.stock !== null
              ? String(productDetails.stock)
              : '',
        });
      }
    }
  }, [data]);

  React.useEffect(() => {
    console.log(formData, 'formData');
  }, [formData]);

  return (
    <Drawer
      open={openAddDrawer}
      transitionDuration={0}
      onClose={() => {
        onCloseAddProductDrawer(false);
        setOpenAddDrawer(false);
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: 'none',
        },
      }}
    >
      {productDetailsResponseIsLoading ? (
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
      ) : (
        <ProductForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleCreateProduct}
          isLoading={createProductResponse.isLoading}
          onCancel={() => {
            setOpenAddDrawer(false);
            onCloseAddProductDrawer(false);
            isOpenDrawer?.type === 'edit' &&
              !editOpenedFromList &&
              setIsOpenDeatilsDrawer(true);
          }}
          existingProduct={productDetailsResponse?.[0]}
          isLoadingProduct={productDetailsResponseIsLoading}
          isEdit={isOpenDrawer?.type === 'edit'}
        />
      )}
      <Toast
        open={toastMsg ? toastMsg.toast : false}
        setToast={() =>
          setToastMsg({
            toast: false,
            toastType: ToastType.WARNING,
            title: '',
            msg: '',
            extraComponents: null,
          })
        }
        title={toastMsg ? toastMsg?.title : ''}
        description={toastMsg ? toastMsg?.msg : ''}
        toastType={toastMsg?.toastType}
      />
    </Drawer>
  );
};
