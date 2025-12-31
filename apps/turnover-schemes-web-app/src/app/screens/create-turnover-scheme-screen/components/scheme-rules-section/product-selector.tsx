import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import { ChevronDown, Search, Loader2 } from 'lucide-react';
import { SHARED_SVGS, colors } from '@zonofi/shared';
import _ from 'lodash';
import {
  useGetProductsListMutation,
  useAppSelector,
  getWorkspaceId,
  ProductVariants,
} from '@zonofi/seller-rtk-store';

interface ProductSelectorProps {
  selectedProducts: string[]; // Array of productVariantIds as strings
  onChange: (products: string[]) => void;
  isLoading?: boolean;
}

const TagItem: React.FC<{ mainText: string; onDelete: () => void }> = ({
  mainText,
  onDelete,
}) => {
  const backGrounds = colors.productTagColors;
  const bgColor = backGrounds[mainText.length % backGrounds.length];

  return (
    <div
      className="tag-item"
      style={{
        backgroundColor: bgColor.background,
        padding: '2px 4px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          color: bgColor?.color ?? colors.white.color,
          fontSize: 12,
          fontFamily: 'Segoe-UI-VF',
        }}
      >
        {mainText}
      </span>
      <img
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        src={SHARED_SVGS.CloseIconSmall}
        alt=""
        style={{
          marginLeft: '2px',
          cursor: 'pointer',
        }}
      />
    </div>
  );
};

// Helper function to get product image URL
const getProductImage = (product: ProductVariants): string => {
  if (
    product.assets &&
    Array.isArray(product.assets) &&
    product.assets.length > 0
  ) {
    const firstAsset = product.assets[0];
    // Check for redirectUrl (most common) or fileName
    if ((firstAsset as any)?.redirectUrl) {
      return (firstAsset as any).redirectUrl;
    }
    if ((firstAsset as any)?.fileName) {
      return (firstAsset as any).fileName;
    }
  }
  return '';
};

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  selectedProducts,
  onChange,
  isLoading: externalLoading,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [products, setProducts] = useState<ProductVariants[]>([]);
  const [allProducts, setAllProducts] = useState<ProductVariants[]>([]);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getProductsList, { isLoading: isProductsLoading }] =
    useGetProductsListMutation();

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch products when component mounts or search query changes
  useEffect(() => {
    if (isOpen) {
      fetchProducts();
    }
  }, [isOpen, debouncedSearchQuery, workspaceId]);

  // Update products list when allProducts changes
  useEffect(() => {
    if (debouncedSearchQuery) {
      const filtered = allProducts.filter(
        (product) =>
          product.name
            ?.toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase()) ||
          product.sku
            ?.toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase())
      );
      setProducts(filtered);
    } else {
      setProducts(allProducts);
    }
  }, [debouncedSearchQuery, allProducts]);

  // Update select all state
  useEffect(() => {
    if (products.length > 0) {
      const allSelected = products.every((product) =>
        selectedProducts.includes(
          String(product.productVariantId || product.id)
        )
      );
      setIsSelectAll(allSelected);
    } else {
      setIsSelectAll(false);
    }
  }, [products, selectedProducts]);

  const fetchProducts = useCallback(async () => {
    try {
      const response = await getProductsList({
        workspaceId,
        params: {
          pageNo: 1,
          pageSize: 1000, // Fetch a large number of products
          sellerWorkspaceId: workspaceId,
        },
        body: {
          searchKey: debouncedSearchQuery || undefined,
          includeFacets: false,
          includeCategoryCodesList: false,
          statusFilter: 'ACTIVE',
          sortBy: 'sortOrder',
          sortDirection: 'ASC',
          groupByProduct: false,
        },
      }).unwrap();

      if (response?.products) {
        // Flatten products to get all variants
        const allVariants: ProductVariants[] = [];
        response.products.forEach((product) => {
          if (product.productVariants && product.productVariants.length > 0) {
            product.productVariants.forEach((variant) => {
              allVariants.push({
                ...variant,
                productId: product.id,
              });
            });
          }
        });
        setAllProducts(allVariants);
        if (!debouncedSearchQuery) {
          setProducts(allVariants);
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  }, [workspaceId, debouncedSearchQuery, getProductsList]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProductClick = (productVariantId: string) => {
    if (selectedProducts.includes(productVariantId)) {
      onChange(selectedProducts.filter((id) => id !== productVariantId));
    } else {
      onChange([...selectedProducts, productVariantId]);
    }
  };

  const handleSelectAll = () => {
    if (isSelectAll) {
      // Deselect all products in current list
      const productIds = products.map((p) =>
        String(p.productVariantId || p.id)
      );
      onChange(selectedProducts.filter((id) => !productIds.includes(id)));
    } else {
      // Select all products in current list
      const productIds = products.map((p) =>
        String(p.productVariantId || p.id)
      );
      const newSelected = [...selectedProducts];
      productIds.forEach((id) => {
        if (!newSelected.includes(id)) {
          newSelected.push(id);
        }
      });
      onChange(newSelected);
    }
  };

  const handleClearSelection = () => {
    onChange([]);
  };

  const handleRemoveProduct = (productVariantId: string) => {
    onChange(selectedProducts.filter((id) => id !== productVariantId));
  };

  // Get product name by ID
  const getProductName = (productVariantId: string): string => {
    const product = allProducts.find(
      (p) => String(p.productVariantId || p.id) === productVariantId
    );
    return product?.name || productVariantId;
  };

  // Get product SKU by ID
  const getProductSku = (productVariantId: string): string => {
    const product = allProducts.find(
      (p) => String(p.productVariantId || p.id) === productVariantId
    );
    return product?.sku || '';
  };

  const isLoading = externalLoading || isProductsLoading;

  if (isLoading && !isOpen) {
    return (
      <div className="form-field product-selector">
        <span className="primary-font-regular">Choose Products</span>
        <div className="product-select" style={{ cursor: 'wait' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Loader2 size={16} color="#32A7E8" className="spin-animation" />
            <span className="placeholder primary-font-regular">
              Loading products...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-field product-selector" ref={dropdownRef}>
      <span className="primary-font-regular">Choose Products</span>
      <div
        className={`product-select ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="selected-products">
          {selectedProducts.length > 0 ? (
            <div className="product-tags">
              {selectedProducts.slice(0, 2).map((productId) => (
                <TagItem
                  key={productId}
                  mainText={getProductName(productId)}
                  onDelete={() => handleRemoveProduct(productId)}
                />
              ))}
              {selectedProducts.length > 2 && (
                <span className="more-products primary-font-regular">
                  +{selectedProducts.length - 2} more
                </span>
              )}
            </div>
          ) : (
            <span className="placeholder primary-font-regular">
              Select products
            </span>
          )}
        </div>
        <ChevronDown
          size={18}
          className={`dropdown-icon ${isOpen ? 'open' : ''}`}
        />
      </div>
      {isOpen && (
        <div className="product-dropdown">
          {/* Search Bar */}
          <div className="product-search-container">
            <div className="product-search-bar">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginRight: '8px',
                }}
              >
                <Search size={20} color="#8c8c8c" />
              </div>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => {
                  e.stopPropagation();
                  setSearchQuery(e.target.value);
                }}
                onClick={(e) => e.stopPropagation()}
                className="product-search-input primary-font-regular"
              />
            </div>
            {/* Select All and Clear Selection */}
            <div className="product-select-actions">
              <div
                className="product-select-all"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectAll();
                }}
              >
                <img
                  alt="checkbox"
                  src={
                    isSelectAll
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  style={{
                    cursor: 'pointer',
                    marginRight: '4px',
                    width: '16px',
                    height: '16px',
                  }}
                />
                <span
                  className="primary-font-regular"
                  style={{ fontSize: '12px', color: '#8c8c8c' }}
                >
                  Select All
                </span>
              </div>
              <div className="product-selection-info">
                <span
                  className="primary-font-regular"
                  style={{ fontSize: '12px', color: '#8c8c8c' }}
                >
                  Selected {selectedProducts.length}
                </span>
                <div
                  style={{
                    width: '1px',
                    height: '14px',
                    backgroundColor: '#d9d9d9',
                    margin: '0 6px',
                  }}
                />
                <span
                  className="primary-font-regular"
                  style={{
                    fontSize: '12px',
                    color: '#dd360c',
                    cursor: 'pointer',
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearSelection();
                  }}
                >
                  Clear Selection
                </span>
              </div>
            </div>
          </div>

          {/* Product List */}
          <div className="product-list">
            {isProductsLoading ? (
              <div
                className="product-loading primary-font-regular"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <Loader2 size={24} color="#32A7E8" className="spin-animation" />
                Loading products...
              </div>
            ) : products.length === 0 ? (
              <div className="product-empty primary-font-regular">
                No products found
              </div>
            ) : (
              products.map((product) => {
                const productId = String(
                  product.productVariantId || product.id
                );
                const isSelected = selectedProducts.includes(productId);
                const productImage = getProductImage(product);

                return (
                  <div
                    key={productId}
                    className={`product-option primary-font-regular ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleProductClick(productId)}
                  >
                    <img
                      alt="checkbox"
                      src={
                        isSelected
                          ? SHARED_SVGS.CheckBoxZonoBlue
                          : SHARED_SVGS.CheckBoxDefault
                      }
                      style={{
                        cursor: 'pointer',
                        marginRight: '8px',
                        width: '20px',
                        height: '20px',
                      }}
                    />
                    <div className="product-image-container">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={product.name}
                          className="product-image"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = SHARED_SVGS.DefaultProduct;
                          }}
                        />
                      ) : (
                        <div className="product-image-placeholder">
                          <img
                            src={SHARED_SVGS.DefaultProduct}
                            alt="Default"
                            className="product-image-default"
                          />
                        </div>
                      )}
                    </div>
                    <div className="product-info">
                      <span className="product-name primary-font-regular">
                        {product.name || 'Unnamed Product'}
                      </span>
                      <span className="product-sku primary-font-regular">
                        {product.sku || 'N/A'}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
