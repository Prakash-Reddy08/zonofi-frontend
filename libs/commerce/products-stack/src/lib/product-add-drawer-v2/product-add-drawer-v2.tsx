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
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { ProductForm } from './components/ProductForm/ProductForm';
import { CompleteProductFormData } from './types';

interface ProductAddDrawerV2Props {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => void;
  getProducts: () => void;
  productDetailsResponse: Product[];
  productDetailsResponseIsLoading: boolean;
  productDetailsDivisionSummary: ProductDivisionSummary | undefined;
}

export const ProductAddDrawerV2: React.FC<ProductAddDrawerV2Props> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getProducts,
  productDetailsResponse,
  productDetailsResponseIsLoading,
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

    // Base unit and pack size
    uom: { value: '', label: '' },
    packSize: '',
    boxQty: '',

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

  const handleCreateProduct = async (formData: any) => {
    try {
      // Create product payload
      const productVariant = {
        name: formData.title,
        sku: formData.sku,
        shortDescription: formData.description,
        price: Number(formData.price) * 100, // Convert to cents
        taxCategoryCode: '',
        baseUom: '',
        minOrderQty: 1,
        quantity: 0,
      };

      const createBody = {
        parentSku: formData.sku,
        name: formData.title,
        productVariants: [productVariant],
        customFields: {},
        productAttributes: [],
      };

      // Create product
      const response = await createProduct({
        workspaceId: selectedPrincipal?.sellerId,
        body: createBody,
      }).unwrap();

      // Assign categories if any
      //   if (formData.categories?.length > 0 && response?.data?.id) {
      //     await assignCategoriesToProduct({
      //       workspaceId,
      //       sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      //       productVariantIds: [response.data.id],
      //       categoryIds: formData.categories,
      //     }).unwrap();
      //   }

      // Show success message
      dispatch(
        showToast({
          message: 'Product created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );

      // Close drawer and refresh list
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

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={() => onCloseAddProductDrawer(false)}
      anchor="right"
      PaperProps={{
        sx: { width: '35%', overflowX: 'hidden', zIndex: 999999 },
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
