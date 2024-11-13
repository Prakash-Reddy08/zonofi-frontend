import React, { useState, useEffect } from 'react';
import { X, Plus, ChevronRight, Check } from 'lucide-react';
import { CategorySelector } from './CategorySelector';
import { TextInput } from './TextInput';
import { TextArea } from './TextArea';
import {
  getWorkspaceId,
  Product,
  useAppSelector,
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
}

export const ProductForm: React.FC<ProductFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isLoading,
  existingProduct,
  isLoadingProduct,
}) => {
  const [isOtherDetailsOpen, setIsOtherDetailsOpen] = useState(false);
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [categories, setCategories] = useState<
    Array<{ id: number; name: string }>
  >([]);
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

  if (isLoadingProduct) {
    return <div>Loading...</div>;
  }

  return !isOtherDetailsOpen ? (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div className="product-form-header">
        <h2>{existingProduct ? 'Edit product' : 'Add new product'}</h2>
        <button className="close-button" onClick={onCancel}>
          <X size={18} />
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(formData);
        }}
        className="product-form"
      >
        <div className="form-section">
          <h3 style={{ marginBottom: '0.25rem', fontWeight: 600 }}>
            Basic details
          </h3>
          <p className="section-description">
            Fill the below details to create a product.
          </p>

          <TextInput
            label={
              <>
                What's the <strong>product </strong>title?
              </>
            }
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />

          <TextArea
            label={
              <>
                Add a <strong>description</strong> to help buyers understand
                your product.
              </>
            }
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            maxLength={250}
            // helperText="to help buyers understand your product."
          />

          <div className="form-row">
            <TextInput
              label={
                <>
                  What's the <strong>price</strong>?
                </>
              }
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              type="number"
              required
              prefix="₹"
            />

            <TextInput
              label={
                <>
                  Enter the <strong>SKU</strong> for your product
                </>
              }
              name="sku"
              value={formData.sku}
              onChange={handleInputChange}
              required
            />
          </div>

          <CategorySelector
            selectedCategories={formData.categories}
            onChange={handleCategoryChange}
            availableCategories={categories}
            isLoading={listCategoriesAPIResponse.isLoading}
          />
        </div>
        <div className="other-details-button-container">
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
        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onCancel}>
            <X size={18} color="#DD360C" />
            Cancel
          </button>
          <button type="submit" className="submit-button" disabled={isLoading}>
            <Check size={18} />
            {isLoading ? 'Adding...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  ) : (
    <OtherDetails
      formData={formData}
      setFormData={setFormData}
      onClose={() => setIsOtherDetailsOpen(false)}
    />
  );
};
