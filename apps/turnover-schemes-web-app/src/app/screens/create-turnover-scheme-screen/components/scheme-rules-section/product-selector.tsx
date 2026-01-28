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
  schemeType?: string; // 'points' or 'value'
  productPoints?: Record<string, number>; // Map of productId to points
  onProductPointsChange?: (points: Record<string, number>) => void;
}

const TagItem: React.FC<{ mainText: string; onDelete: () => void }> = ({
  mainText,
  onDelete,
}) => {
  const backGrounds = colors.productTagColors;
  const bgColor =
    backGrounds && backGrounds.length > 0
      ? backGrounds[mainText.length % backGrounds.length]
      : undefined;

  return (
    <div
      className="tag-item"
      style={{
        backgroundColor: bgColor?.background ?? '#E5E5E5',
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
  schemeType = 'value',
  productPoints = {},
  onProductPointsChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [products, setProducts] = useState<ProductVariants[]>([]);
  const [allProducts, setAllProducts] = useState<ProductVariants[]>([]);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasFetchedForSelectedRef = useRef<string>(''); // Track which selectedProducts we've fetched for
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
                productId: variant.id,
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

  // Fetch products when component mounts or search query changes
  useEffect(() => {
    if (isOpen) {
      fetchProducts();
    }
  }, [isOpen, fetchProducts]);

  const fetchProductsForSelectedIds = useCallback(async () => {
    if (selectedProducts.length === 0) return;

    try {
      // selectedProducts now contains product IDs, not variant IDs
      const productIds = selectedProducts
        .map((id) => Number(id))
        .filter((id) => !isNaN(id));

      if (productIds.length === 0) return;

      const response = await getProductsList({
        workspaceId,
        params: {
          pageNo: 1,
          pageSize: productIds.length,
          sellerWorkspaceId: workspaceId,
        },
        body: {
          productVariantIds: productIds, // Now using product IDs directly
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
                productId: variant.id,
              });
            });
          }
        });
        setAllProducts(allVariants);
      }
    } catch (error) {
      console.error('Error fetching products for selected IDs:', error);
    }
  }, [workspaceId, getProductsList]);

  // Fetch products for selected IDs when component mounts (for edit mode)
  useEffect(() => {
    const selectedProductsKey = [...selectedProducts].sort().join(',');
    if (
      selectedProducts.length > 0 &&
      allProducts.length === 0 &&
      !isOpen &&
      hasFetchedForSelectedRef.current !== selectedProductsKey
    ) {
      hasFetchedForSelectedRef.current = selectedProductsKey;
      // Call the function directly with current selectedProducts
      const productIds = selectedProducts
        .map((id) => Number(id))
        .filter((id) => !isNaN(id));
      if (productIds.length > 0) {
        getProductsList({
          workspaceId,
          params: {
            pageNo: 1,
            pageSize: productIds.length,
            sellerWorkspaceId: workspaceId,
          },
          body: {
            productVariantIds: productIds,
            includeFacets: false,
            includeCategoryCodesList: false,
            statusFilter: 'ACTIVE',
            sortBy: 'sortOrder',
            sortDirection: 'ASC',
            groupByProduct: false,
          },
        })
          .unwrap()
          .then((response) => {
            if (response?.products) {
              const allVariants: ProductVariants[] = [];
              response.products.forEach((product) => {
                if (
                  product.productVariants &&
                  product.productVariants.length > 0
                ) {
                  product.productVariants.forEach((variant) => {
                    allVariants.push({
                      ...variant,
                      productId: variant.id,
                    });
                  });
                }
              });
              setAllProducts(allVariants);
            }
          })
          .catch((error) => {
            console.error('Error fetching products for selected IDs:', error);
          });
      }
    }
  }, [
    selectedProducts,
    workspaceId,
    allProducts.length,
    isOpen,
    getProductsList,
  ]);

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

  // Reset products when dropdown closes to prevent stale data
  useEffect(() => {
    if (!isOpen) {
      setProducts([]);
    }
  }, [isOpen]);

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
    // Find the product to get its productId
    const product = allProducts.find(
      (p) => String(p.productVariantId || p.id) === productVariantId
    );

    if (!product || !product.productId) {
      console.warn('Product ID not found for variant:', productVariantId);
      return;
    }

    const productId = String(product.productId);

    if (selectedProducts.includes(productId)) {
      // Deselect product
      const updatedProducts = selectedProducts.filter((id) => id !== productId);
      onChange(updatedProducts);

      // Remove points when product is deselected (for points scheme)
      if (schemeType === 'points' && onProductPointsChange) {
        const updatedPoints = { ...productPoints };
        delete updatedPoints[productId];
        onProductPointsChange(updatedPoints);
      }
    } else {
      // Select product
      const updatedProducts = [...selectedProducts, productId];
      onChange(updatedProducts);

      // For points scheme: productPoints will be set when user enters value in the input field
      // The validation will catch missing points before save
    }
  };

  const handlePointsChange = (
    productId: string,
    points: string,
    e?: React.MouseEvent
  ) => {
    if (e) {
      e.stopPropagation();
    }
    if (!onProductPointsChange) return;

    // Allow empty string (will show placeholder and trigger validation)
    if (points === '') {
      const updatedPoints = { ...productPoints };
      delete updatedPoints[productId];
      onProductPointsChange(updatedPoints);
      return;
    }

    // Parse and validate the numeric value
    const numericValue = parseInt(points, 10);
    if (!isNaN(numericValue) && numericValue >= 0) {
      onProductPointsChange({
        ...productPoints,
        [productId]: numericValue,
      });
    }
  };

  const handleSelectAll = () => {
    if (isSelectAll) {
      // Deselect all products in current list
      const productIds = products
        .map((p) => {
          // Get productId from the variant
          const product = allProducts.find(
            (p2) =>
              String(p2.productVariantId || p2.id) ===
              String(p.productVariantId || p.id)
          );
          return product?.productId ? String(product.productId) : null;
        })
        .filter((id): id is string => id !== null);
      onChange(selectedProducts.filter((id) => !productIds.includes(id)));
    } else {
      // Select all products in current list
      const productIds = products
        .map((p) => {
          // Get productId from the variant
          const product = allProducts.find(
            (p2) =>
              String(p2.productVariantId || p2.id) ===
              String(p.productVariantId || p.id)
          );
          return product?.productId ? String(product.productId) : null;
        })
        .filter((id): id is string => id !== null);

      // Deduplicate product IDs (multiple variants of same product should only add one product ID)
      const uniqueProductIds = [...new Set(productIds)];
      const newSelected = [...selectedProducts];
      uniqueProductIds.forEach((id) => {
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

  const handleRemoveProduct = (productId: string) => {
    onChange(selectedProducts.filter((id) => id !== productId));
  };

  // Get product name by ID (now accepts product ID, not variant ID)
  const getProductName = (productId: string): string => {
    // Find any variant of this product
    const product = allProducts.find(
      (p) => p.productId && String(p.productId) === productId
    );
    return product?.name || productId;
  };

  // Get product SKU by ID (now accepts product ID, not variant ID)
  const getProductSku = (productId: string): string => {
    // Find any variant of this product
    const product = allProducts.find(
      (p) => p.productId && String(p.productId) === productId
    );
    return product?.sku || '';
  };

  const isLoading = externalLoading || (isProductsLoading && isOpen);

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
            {isProductsLoading && allProducts.length === 0 ? (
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
            ) : !isProductsLoading &&
              products.length === 0 &&
              allProducts.length === 0 ? (
              <div className="product-empty primary-font-regular">
                No products found
              </div>
            ) : products.length === 0 && debouncedSearchQuery ? (
              <div className="product-empty primary-font-regular">
                No products found
              </div>
            ) : (
              products.map((product) => {
                // Use productId for selection matching (since we store product IDs now)
                const productId = product.productId
                  ? String(product.productId)
                  : String(product.productVariantId || product.id);
                const variantId = String(
                  product.productVariantId || product.id
                );
                const isSelected = selectedProducts.includes(productId);
                const productImage = getProductImage(product);

                return (
                  <div
                    key={variantId}
                    className={`product-option primary-font-regular ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleProductClick(variantId)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        flex: 1,
                        minWidth: 0,
                      }}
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
                          flexShrink: 0,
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
                    {schemeType === 'points' && isSelected && (
                      <div
                        className="product-points-input-container"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginLeft: '12px',
                          flexShrink: 0,
                        }}
                      >
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={
                            productPoints[productId] !== undefined &&
                            productPoints[productId] !== null
                              ? productPoints[productId]
                              : ''
                          }
                          onChange={(e) =>
                            handlePointsChange(
                              productId,
                              e.target.value,
                              undefined
                            )
                          }
                          onClick={(e) => e.stopPropagation()}
                          placeholder="0"
                          className="product-points-input primary-font-regular"
                          required
                          style={{
                            width: '80px',
                            height: '32px',
                            padding: '6px 10px',
                            border: `1px solid ${
                              productPoints[productId] === undefined ||
                              productPoints[productId] === null
                                ? '#ff4d4f'
                                : '#d9d9d9'
                            }`,
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontFamily: 'Segoe-UI-VF',
                            outline: 'none',
                            backgroundColor: '#fff',
                            color: '#262626',
                            boxSizing: 'border-box',
                          }}
                        />
                        <span
                          className="product-points-label primary-font-regular"
                          style={{
                            fontSize: '14px',
                            color: '#262626',
                            whiteSpace: 'nowrap',
                            fontFamily: 'Segoe-UI-VF',
                            lineHeight: '20px',
                          }}
                        >
                          Point(s) Per Unit *
                        </span>
                      </div>
                    )}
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
