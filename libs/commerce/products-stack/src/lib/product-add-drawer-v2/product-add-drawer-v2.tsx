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
    division: '',
    cfas: [],
    cfaMap: {},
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

  React.useEffect(() => {
    if (!isOpenDrawer?.open) {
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
        id: undefined,
      };
      if (isOpenDrawer?.type === 'edit') {
        productVariant.id = selectedId;
      }

      const divisionCFACodes = formData.cfas?.map((cfa) => ({
        divisionCode: formData.division,
        cfaCode: formData.cfaMap[cfa.id],
        isActive: true,
      }));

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
            divisionCode: formData.division,
            cfaCode: formData.division,
            isActive: true,
            // minOrderQty: 1,
          },
        ],
      };

      // Create product
      const response = await createProduct({
        workspaceId: selectedPrincipal?.sellerId,
        //@ts-ignore
        body: createBody,
      })
        .unwrap()
        .then((res) => {
          console.log(res, 'res');
        });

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

  React.useEffect(() => {
    if (createProductResponse?.isSuccess) {
      createProductResponse?.data &&
        assignCategoriesToProduct({
          workspaceId,
          sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
          productVariantIds: createProductResponse?.data?.product
            ? [createProductResponse?.data?.product]
            : [],
          categoryIds: formData?.categories.map((item) => Number(item)),
        });
    }
  }, [createProductResponse?.isSuccess]);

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
  console.log('productDetails', productDetails);
  // Add useEffect to set form data when productDetails is available
  React.useEffect(() => {
    if (productDetails && isOpenDrawer?.type === 'edit') {
      setFormData({
        // Basic details
        title: productDetails.name || '',
        description: productDetails.shortDescription || '',
        price: productDetails.price
          ? (productDetails.price / 100).toString()
          : '',
        sku: productDetails.sku || '',

        categories:
          productDetails.categories?.map((cat) => cat.categoryId.toString()) ||
          [],
        cfas: productDetails.cfas || [],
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
        mrp: productDetails.MRP ? (productDetails.MRP / 100).toString() : '',
        tax: productDetails.taxCategory
          ? {
              value: productDetails.taxCategory.id?.toString() || '',
              label: productDetails.taxCategory.name || '',
            }
          : { value: '', label: '' },
        taxCategory: productDetails.taxCategory?.code || '',

        // Base unit and pack size
        baseUom: productDetails.baseUom || '',
        packSize: productDetails.packSize?.toString() || '',
        boxQty: productDetails.quantity?.toString() || '',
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
          ? { value: productDetails.bestAfter, label: productDetails.bestAfter }
          : { value: '', label: '' },
        conditions: productDetails.condition || '',

        // Shipping and size
        grossWeight: productDetails.grossWeight?.toString() || '',
        netWeight: productDetails.netWeight?.toString() || '',
        volume: productDetails.volume?.toString() || '',
      });
    }
  }, [productDetails]);

  React.useEffect(() => {
    console.log(formData, 'formData');
  }, [formData]);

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
        isEdit={isOpenDrawer?.type === 'edit'}
      />
    </Drawer>
  );
};
