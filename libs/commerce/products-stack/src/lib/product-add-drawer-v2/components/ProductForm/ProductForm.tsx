import React, { useState, useEffect } from 'react';
import { X, Plus, ChevronRight, Check } from 'lucide-react';
import { CategorySelector } from './CategorySelector';
import { TextInput } from './TextInput';
import { TextArea } from './TextArea';
import {
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  Product,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { OtherDetails } from '../OtherDetails/OtherDetails';
import './ProductForm.scss';
import { CompleteProductFormData } from '../../types';
import { useGetCategoriesMutation } from '@zonofi/seller-rtk-store';

interface ProductFormProps {
  formData: CompleteProductFormData;
  setFormData: (data: CompleteProductFormData) => void;
  onSubmit: (formData: CompleteProductFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
  existingProduct?: Product;
  isLoadingProduct: boolean;
  isEdit: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isLoading,
  existingProduct,
  isLoadingProduct,
  isEdit,
}) => {
  const [isOtherDetailsOpen, setIsOtherDetailsOpen] = useState(false);
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [categories, setCategories] = useState<
    Array<{ id: number; name: string }>
  >([]);
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    // Fetch categories when component mounts
    listCategoriesAPI({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      toplevelOnly: false,
      includeProductCount: true,
    });
  }, []);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  useEffect(() => {
    if (selectedPrincipal?.sellerId) {
      listHeadDivisionAPI(selectedPrincipal.sellerId);
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
      });
    }
  }, [selectedPrincipal?.sellerId]);

  useEffect(() => {
    if (listCategoriesAPIResponse?.data?.individualCategories) {
      const formattedCategories =
        listCategoriesAPIResponse.data.individualCategories.map((cat) => ({
          id: cat.id,
          name: cat.name,
        }));
      setCategories(formattedCategories);
    }
  }, [listCategoriesAPIResponse]);

  const handleInputChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCategoryChange = (categories: string[]) => {
    setFormData({
      ...formData,
      categories,
    });
  };

  const showCFAError = formData.division && formData.cfas?.length === 0;

  if (isLoadingProduct) {
    return <div>Loading...</div>;
  }

  return !isOtherDetailsOpen ? (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div className="product-form-header">
        <h2>{isEdit ? 'Edit product' : 'Add new product'}</h2>
        <button
          className="close-button"
          onClick={onCancel}
          style={{
            backgroundColor: '#d9d9d9',
            borderRadius: '50%',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>
      </div>

      <form
        onSubmit={(e) => {
          console.log('form is getting submitted');
          e.preventDefault();
          onSubmit(formData);
        }}
        className="product-form"
        style={{
          backgroundColor: 'rgb(236,242,247)',
          flex: 1,
          overflow: 'auto',
          paddingBottom: '100px',
        }}
      >
        <div style={{ backgroundColor: 'rgb(236,242,247)' }}>
          <div
            className="form-section"
            style={{
              margin: '24px 16px 16px 16px',
              padding: '1.5rem',
              borderRadius: 12,
              backgroundColor: 'white',
            }}
          >
            <h3 style={{ marginBottom: '0.25rem', fontWeight: 600 }}>
              Basic details
            </h3>
            <p className="section-description">
              Fill the below details to create a product.
            </p>

            <TextInput
              label={<>Product title</>}
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />

            <TextArea
              label={<>Description</>}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            />

            <div className="form-row">
              <TextInput
                label={<>Price</>}
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                type="number"
                required
                prefix="₹"
              />

              <TextInput
                label={<>SKU Code</>}
                name="sku"
                value={formData.sku}
                onChange={handleInputChange}
                required
                maxLength={12}
                showCharCount
              />
            </div>

            <CategorySelector
              selectedCategories={formData.categories}
              onChange={handleCategoryChange}
              availableCategories={categories}
              isLoading={listCategoriesAPIResponse.isLoading}
            />
          </div>
        </div>
        <div
          className="other-details-button-container"
          style={{
            backgroundColor: 'rgb(236,242,247',
            padding: '0px 16px 16px 16px',
          }}
        >
          <button
            type="button"
            onClick={() => setIsOtherDetailsOpen(true)}
            className="other-details-button"
          >
            <div>
              <h4>Other details</h4>
              <p>
                Click here to enter the product attributes and shipping
                information
              </p>
            </div>
            <ChevronRight color="#32A7E8" size={20} />
          </button>
        </div>
        <div style={{ height: '200px' }} />
        {showCFAError && (
          <div
            style={{
              color: '#DD360C',
              textAlign: 'center',
              padding: '0.5rem',
              position: 'absolute',
              bottom: '80px',
              width: '100%',
            }}
          >
            CFA selection in other details is required if division is selected
          </div>
        )}
        <div
          className="form-actions"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1rem',
            backgroundColor: 'white',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 10,
          }}
        >
          <button
            style={{ width: '40%', display: 'flex', justifyContent: 'center' }}
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            <X size={18} color="#DD360C" />
            Cancel
          </button>
          <button
            style={{ width: '40%', display: 'flex', justifyContent: 'center' }}
            type="submit"
            className="submit-button"
            disabled={isLoading}
          >
            <Check size={18} />
            {isLoading
              ? 'Adding...'
              : isEdit
              ? 'Update Product'
              : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  ) : (
    <OtherDetails
      formData={formData}
      setFormData={setFormData}
      onClose={() => setIsOtherDetailsOpen(false)}
      isEdit={isEdit}
      listDivisionAPIResponse={listDivisionAPIResponse}
    />
  );
};
