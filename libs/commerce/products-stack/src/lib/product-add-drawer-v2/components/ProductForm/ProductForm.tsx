import React, { useState, useEffect } from 'react';
import { X, Plus, ChevronRight, Check } from 'lucide-react';
import { CategorySelector } from './CategorySelector';
import { TextInput } from './TextInput';
import { TextArea } from './TextArea';
import { Product } from '@zonofi/seller-rtk-store';
import { OtherDetails } from '../OtherDetails/OtherDetails';
import './ProductForm.scss';

interface ProductFormProps {
  onSubmit: (formData: ProductFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
  existingProduct?: Product;
  isLoadingProduct: boolean;
}

interface ProductFormData {
  title: string;
  description: string;
  price: string;
  sku: string;
  categories: string[];
}

const initialFormData: ProductFormData = {
  title: '',
  description: '',
  price: '',
  sku: '',
  categories: [],
};

export const ProductForm: React.FC<ProductFormProps> = ({
  onSubmit,
  onCancel,
  isLoading,
  existingProduct,
  isLoadingProduct,
}) => {
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [isOtherDetailsOpen, setIsOtherDetailsOpen] = useState(false);
  useEffect(() => {
    if (existingProduct) {
      const variant = existingProduct.productVariants[0];
      setFormData({
        title: variant.name,
        description: variant.shortDescription || '',
        price: ((variant.price || 0) / 100).toString(),
        sku: variant.sku,
        categories:
          variant.categories?.map((cat) => cat.categoryId.toString()) || [],
      });
    }
  }, [existingProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (categories: string[]) => {
    setFormData((prev) => ({
      ...prev,
      categories,
    }));
  };

  if (isLoadingProduct) {
    return <div>Loading...</div>;
  }

  return !isOtherDetailsOpen ? (
    <div>
      <div className="product-form-header">
        <h2>{existingProduct ? 'Edit product' : 'Add new product'}</h2>
        <button className="close-button" onClick={onCancel}>
          <X size={18} />
        </button>
      </div>
      <div className="form-section">
        <form onSubmit={handleSubmit} className="product-form">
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
          />
        </form>
      </div>
      <div
        className="other-details-button-container"
        style={{ paddingRight: '48px' }}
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
      <div className="form-actions">
        <button type="button" className="cancel-button" onClick={onCancel}>
          <X size={18} color="#DD360C" />
          Cancel
        </button>
        <button type="submit" className="submit-button" disabled={isLoading}>
          <Check size={18} />
          {isLoading
            ? 'Adding...'
            : existingProduct
            ? 'Update Product'
            : 'Add Product'}
        </button>
      </div>
    </div>
  ) : (
    <OtherDetails
      onClose={() => {
        setIsOtherDetailsOpen(false);
      }}
    />
  );
};
