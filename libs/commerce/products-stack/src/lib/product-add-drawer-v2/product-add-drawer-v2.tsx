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
  useGetProductsDetailsMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { ProductForm } from './components/ProductForm/ProductForm';
import dayjs from 'dayjs';
import { CompleteProductFormData } from './types';

interface ProductAddDrawerV2Props {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => void;
  getProducts: () => void;
  productDetailsResponse: Product[];
  productDetailsResponseIsLoading: boolean;
  productDetailsDivisionSummary: ProductDivisionSummary | undefined;
  selectedId: number;
}

// Add interface for complete form data

export const ProductAddDrawerV2: React.FC<ProductAddDrawerV2Props> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getProducts,
  productDetailsResponse,
  productDetailsResponseIsLoading,
  selectedId,
}) => {
  // RTK Queries
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const [assignCategoriesToProduct] = useAssignCategoryToProductMutation();
  const [listCategoriesAPI] = useGetCategoriesMutation();

  // Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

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
    division: { value: '', label: '' },

    // Pricing and tax
    mrp: '',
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
  });

  const handleCreateProduct = async (formData: CompleteProductFormData) => {
    try {
      // Create product variant with all fields
      const productVariant = {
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
        facets: [],
        MRP: Number(formData?.mrp) * 100,
        PTR: 0, // Add if needed
        price: Number(formData?.price) * 100,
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
        quantity: Number(formData?.boxQty),
      };

      // Create main product payload
      const createBody: CreateProductRequest = {
        parentSku: formData?.sku,
        name: formData?.title,
        productVariants: [productVariant],
        customFields: {},
        productAttributes: [
          {
            baseUom: formData?.uom?.value ?? '0',
            packSize: Number(formData?.packSize),
          },
        ],
        divisionCFACodes: [
          {
            divisionCode: formData.division.value,
            cfaCode: formData.division.value,
            isActive: true,
          },
        ],
      };

      // Create product
      const response = await createProduct({
        workspaceId: selectedPrincipal?.sellerId,
        //@ts-ignore
        body: createBody,
      }).unwrap();

      // Assign categories if any
      //   if (formData.categories?.length > 0 && response?.data?.productVariants?.[0]?.productVariantId) {
      //     await assignCategoriesToProduct({
      //       workspaceId,
      //       sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      //       productVariantIds: [response.data.productVariants[0].productVariantId],
      //       categoryIds: formData.categories.map(Number),
      //     }).unwrap();
      //   }

      // Show success message and close
      dispatch(
        showToast({
          message: 'Product created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );

      onCloseAddProductDrawer(true);
    } catch (error: any) {
      dispatch(
        showToast({
          message: error?.data?.message || 'Failed to create product',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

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

  const productDetails = data?.products?.[0]?.productVariants?.[0] ?? null;

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={() => onCloseAddProductDrawer(false)}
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
      <ProductForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleCreateProduct}
        isLoading={createProductResponse.isLoading}
        onCancel={() => onCloseAddProductDrawer(false)}
        existingProduct={productDetailsResponse?.[0]}
        isLoadingProduct={productDetailsResponseIsLoading}
      />
    </Drawer>
  );
};
