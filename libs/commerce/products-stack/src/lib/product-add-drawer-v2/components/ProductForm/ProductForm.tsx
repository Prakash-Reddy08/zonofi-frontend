import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, ChevronDown, Check } from 'lucide-react';
import { CategorySelector } from './CategorySelector';

import {
  ZoInputText,
  ZoInputTextArea,
  ZoButton,
  ZoSelect,
} from '@zonofi/zo-components';
import {
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getPrincipalWorkspaceDetails,
  getTourDataFromFirbase,
  getUserId,
  getWorkspaceId,
  getWorkspaces,
  Product,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { OtherDetails } from '../OtherDetails/OtherDetails';
import './ProductForm.scss';
import { CompleteProductFormData } from '../../types';
import { useGetCategoriesMutation } from '@zonofi/seller-rtk-store';
import {
  CustomBeacon,
  CustomSvg,
  SHARED_SVGS,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
} from '@zonofi/seller-tour-stack';
import { Spinner } from '@zonofi/commerce-common';
import _ from 'lodash';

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

const initialErrors = {
  productTitle: '',
  price: '',
  skuCode: '',
  priceWithMargin: '',
};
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
  const [isFocused, setIsFocused] = useState(false);
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [categories, setCategories] = useState<
    Array<{ id: number; name: string; parentId: number; chidrens: boolean }>
  >([]);
  const [isAddFacets, setIsAddFacets] = useState(false);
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

  const userId = useAppSelector(getUserId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const workspaces = useAppSelector(getWorkspaces);

  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);
  const [errors, setErrors] = useState(initialErrors);
  const isHulkFlow =
    workspaces?.[0]?.isSelfService && workspaces?.[0]?.isSellerTeamOwner;

  const formatCurrency = (value: string | number): string => {
    if (!value) return '';
    const number = parseFloat(value.toString().replace(/,/g, ''));
    if (isNaN(number)) return '';
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(number);
  };

  const isValidDecimal = (value: string): boolean => {
    // This regex allows for:
    // - Optional digits before decimal point
    // - Optional decimal point followed by up to 2 digits
    // - Accounts for commas being removed before testing
    const cleanValue = value.replace(/,/g, '');
    return /^(\d*)?(\.\d{0,2})?$/.test(cleanValue);
  };

  const [displayPrice, setDisplayPrice] = useState(
    formatCurrency(formData.price || '')
  );
  const [displayPTR, setDisplayPTR] = useState(
    formatCurrency(formData.ptr || '')
  );

  useEffect(() => {
    if (!displayPTR) {
      setDisplayPTR(formatCurrency(formData.ptr || ''));
    }
    if (!displayPrice) {
      setDisplayPrice(formatCurrency(formData.price || ''));
    }
  }, [formData.price, formData.ptr]);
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
          parentId: cat.parentId,
          chidrens: cat.children?.length > 0,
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
  const validateForm = () => {
    let isFormValid = true;
    const errors: any = {};
    if (!formData.title) {
      errors.productTitle = 'Product title is required';
      isFormValid = false;
    }
    if (!formData.price) {
      errors.price = 'Price is required';
      isFormValid = false;
    }
    if (!formData.sku) {
      errors.skuCode = 'Sku code is required';
      isFormValid = false;
    }
    if (
      formData.ptr &&
      parseFloat(formData.ptr || '0') < parseFloat(formData.price || '0')
    ) {
      errors.priceWithMargin =
        'Price with Margin should be greater than or equal to Price';
      isFormValid = false;
    }

    setErrors(errors);
    return isFormValid;
  };

  // const handleCategoryChange = (categories: string[]) => {
  //   setFormData({
  //     ...formData,
  //     categories,
  //   });
  // };
  const handleCategoryChange = (selectedCategories: any) => {
    setFormData({
      ...formData,
      categories: selectedCategories,
    });
  };
  const CustomDropdownIcon = () => (
    <ChevronDown size={22} style={{ color: '#333', marginRight: '2px' }} />
  );
  const showCFAError = formData.division && formData.cfas?.length === 0;

  console.log('formData', formData);
  const handleFacetsChange = (facets: Facet[]) => {
    if (
      facets.length === 1 &&
      facets[0].name.trim() === '' &&
      facets[0].value.trim() === ''
    ) {
      return;
    }
    const groupedFacets = facets.reduce((acc, curr) => {
      if (acc[curr.name]) {
        acc[curr.name].push(curr.value);
      } else {
        acc[curr.name] = [curr.value];
      }
      return acc;
    }, {} as Record<string, string[]>);
    const updatedFacets = Object.entries(groupedFacets).map(
      ([name, values]) => ({
        name,
        facetCode: name,
        values: values.map((value) => ({
          facetValue: value,
          facetValueCode: value,
        })),
      })
    );
    setFormData({
      ...formData,
      facets: updatedFacets,
    });
  };
  if (isLoading || isLoadingProduct) {
    return (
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
    );
  }

  return !isOtherDetailsOpen ? (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      className="tour-product-add-drawer tour-product-edit-drawer"
    >
      <div className="product-form-header">
        <h2>{isEdit ? 'Edit product' : 'Add new product'}</h2>
        <div
          className="product-form-header-right"
          style={{
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
          }}
        >
          {!isEdit && isHulkFlow ? (
            <Tooltip title="Auto Fill Data" arrow>
              <div style={{ position: 'relative' }}>
                <div
                  className="create-product-auto-fill-data primary-font-semibold"
                  style={{
                    cursor: 'pointer',
                    color:
                      isTourActive && currentTourStepIndex !== 10
                        ? '#32A7E8'
                        : '#8C8C8C',
                    ...globalStyles.mR10,
                    background: 'var(--primary-cyan-prim-c1);',
                  }}
                  onClick={() => {
                    if (isTourActive && currentTourStepIndex !== 10) {
                      setFormData({
                        ...formData,
                        title: 'Zot Test',
                        sku: 'ZOT-P001',
                        price: '499.99',
                        categories: categories
                          ?.find(
                            (category) =>
                              category.name === 'Trial' ||
                              category.name === 'Trail'
                          )
                          ?.id?.toString()
                          ? [
                              categories
                                ?.find(
                                  (category) =>
                                    category.name === 'Trial' ||
                                    category.name === 'Trail'
                                )
                                ?.id?.toString() ?? '',
                            ]
                          : [],
                      });
                      if (isTourActive && currentTourStepIndex === 9) {
                        dispatch(
                          updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                        );
                      }
                    }
                  }}
                >
                  Auto Fill Data
                </div>
                {currentTourStepIndex === 9 && isTourActive && (
                  <CustomBeacon style={{ top: 0, left: '-25%' }} />
                )}
              </div>
            </Tooltip>
          ) : null}
          <Tooltip title="Close" arrow>
            <div
              className={`product-form-header-right-close-button${
                [4, 9, 10].includes(currentTourStepIndex) ? '-disabled' : ''
              } tour-product-drawer-close-icon`}
              onClick={() => {
                if (isTourActive) {
                  if (![4, 9, 10].includes(currentTourStepIndex)) {
                    onCancel();
                    if (currentTourStepIndex === 6) {
                      dispatch(
                        updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                      );
                      const checklistItemId = tourDataFromFirebase?.find(
                        (tour) => tour.order === activeChecklistItemIndex
                      )?.id;
                      checklistItemId && updateTourProgress(checklistItemId);
                    }
                  }
                } else {
                  updateTourItemsThroughNormalFlow(
                    false,
                    tourDataFromFirebase,
                    isEdit ? 5 : 6
                  );
                  onCancel();
                }
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CloseIconNewComp}
                colors={{
                  fill:
                    isTourActive && [4, 6, 9, 10].includes(currentTourStepIndex)
                      ? '#8C8C8C'
                      : 'black',
                }}
              />
            </div>
          </Tooltip>
        </div>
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
          paddingBottom: '180px',
        }}
      >
        <div style={{ backgroundColor: 'rgb(236,242,247)' }}>
          <div
            className="form-section"
            style={{
              margin: '16px',
              borderRadius: 12,
              backgroundColor: 'white',
            }}
          >
            <div style={{ padding: '16px 16px .1px' }}>
              <h3>Basic details</h3>
              <p className="section-description">
                Fill the below details to create a product.
              </p>

              {/* <TextInput
              label={<>Product title</>}
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            /> */}
              <div
                style={{
                  marginBottom: 20,
                }}
              >
                <ZoInputText
                  title="Product title"
                  required={true}
                  placeholder="Enter Product Title"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  error={!!errors.productTitle}
                  helperText={errors.productTitle}
                  showIcon
                  inputFieldProps={{
                    name: 'title',
                    value: formData.title,
                    onChange: (e: { target: { value: string } }) => {
                      const input = e.target.value;
                      handleInputChange('title', input);
                    },
                    onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
                      const input = e.target.value;
                      const formatted = input
                        .split(' ')
                        .map(
                          (word) =>
                            word.charAt(0).toUpperCase() +
                            word.slice(1).toLowerCase()
                        )
                        .join(' ');
                      handleInputChange('title', formatted);
                    },
                  }}
                  name={''}
                />
              </div>

              <div
                style={{
                  marginBottom: 20,
                  position: 'relative',
                }}
              >
                {/* <TextArea
              label={<>Description</>}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            /> */}
                <span
                  style={{
                    fontSize: '14px',
                    color: '#454545',
                    position: 'absolute',
                    right: 4,
                  }}
                >
                  {formData.description?.length || 0}/250
                </span>
                <ZoInputTextArea
                  title="Description"
                  placeholder="Enter description"
                  onFocus={() => setIsFocused(true)}
                  onBlur={(e) => {
                    setIsFocused(false);
                    const input = e.target.value;
                    const formatted = input
                      .split(' ')
                      .map(
                        (word) =>
                          word.charAt(0).toUpperCase() +
                          word.slice(1).toLowerCase()
                      )
                      .join(' ');
                    handleInputChange('description', formatted);
                  }}
                  // onBlur={(value) => {
                  //   // setIsFocused(false);
                  //   console.log('Description blurred with value:', value);
                  // }}
                  // onChange={function (e: React.ChangeEvent<HTMLTextAreaElement>): void {
                  //   throw new Error('Function not implemented.');
                  // }}
                  onChange={(e) => {
                    const input = e.target.value;

                    handleInputChange('description', input);
                  }}
                  inputFieldProps={{
                    name: 'description',
                    value: formData.description,

                    // onChange: (e: { target: { value: string } }) =>
                    //   handleInputChange('description', e.target.value),
                    maxLength: 250,
                  }}
                  inputTextAreaStyle={{
                    height: 'auto',
                    minHeight: '90px',
                    overflow: 'scroll',
                  }}
                />
              </div>

              <div className="form-row" style={{ marginBottom: 20 }}>
                <ZoInputText
                  title="Price"
                  placeholder="Enter Price"
                  inputFieldProps={{
                    name: 'price',
                    value: displayPrice,
                    onChange: (e: { target: { value: string } }) => {
                      const raw = e.target.value;
                      if (isValidDecimal(raw)) {
                        setDisplayPrice(raw); // No formatting while typing
                        handleInputChange('price', raw); // Keep raw numeric string in formData
                      }
                    },
                  }}
                  onBlur={() => {
                    const formatted = formatCurrency(displayPrice);
                    setDisplayPrice(formatted);
                  }}
                  error={!!errors.price}
                  helperText={errors.price}
                  showIcon
                  required={true}
                  startAdornment={<SVGS.RupeeComp width={20} height={20} />}
                  onFocus={() => setIsFocused(true)}
                  // onBlur={() => setIsFocused(false)}
                  name="price"
                />

                <ZoInputText
                  title="Price with Margin"
                  placeholder="Enter Price with Margin"
                  inputFieldProps={{
                    name: 'ptr',
                    value: displayPTR,
                    onChange: (e: { target: { value: string } }) => {
                      const raw = e.target.value;
                      if (isValidDecimal(raw)) {
                        setDisplayPTR(raw);
                        handleInputChange('ptr', raw);
                      }
                    },
                  }}
                  error={!!errors.priceWithMargin}
                  showIcon
                  helperText={errors?.priceWithMargin}
                  onBlur={() => {
                    const formatted = formatCurrency(displayPTR);
                    setDisplayPTR(formatted);
                  }}
                  required={false}
                  startAdornment={<SVGS.RupeeComp width={20} height={20} />}
                  onFocus={() => setIsFocused(true)}
                  // onBlur={() => setIsFocused(false)}
                  name="ptr"
                />

                <ZoInputText
                  title="SKU Code"
                  placeholder="Enter SKU Code"
                  disabled={isEdit}
                  inputFieldProps={{
                    name: 'sku',
                    value: formData.sku,
                    onChange: (e: { target: { value: string } }) =>
                      handleInputChange('sku', e.target.value),
                    maxLength: 12,
                  }}
                  required={true}
                  error={!!errors.skuCode}
                  helperText={errors.skuCode}
                  showIcon
                  endAdornment={
                    <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                      {formData.sku?.length || 0}/12
                    </span>
                  }
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  name="sku"
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                {/* 
            <ProductCategoryMap
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              fetchProducts={getProducts}
              setCategoryEdit={setCategoryEdit}
              setToastMsg={setToastMsg}
              categoryActionType={categoryActionType}
              selectedCategories={productsData
                ?.filter((x) => selectedIds?.includes(x?.productVariantId))
                ?.map((y) => y?.categories)
                ?.flat()}
            />
             */}
                <CategorySelector
                  selectedCategories={formData.categories}
                  onChange={handleCategoryChange}
                  availableCategories={categories}
                  isLoading={listCategoriesAPIResponse.isLoading}
                />
                {/* <MultiSelect
                title="Choose a Category"
                options={categories.map((category) => ({
                  name: category.name,
                  id: category.id,
                })) ?? []}
                value={formData.categories}
                onSelectValue={(selectedCategories) =>
                  handleCategoryChange(selectedCategories)
                }
                limitTag={4}
                required={false}
                placeholder="Select categories"
                customInputStyle={{
                  height: '40px', // Adjust height as needed
                  width: '100%',  // Ensure it spans full width
                }}
              /> */}
              </div>
              <ZoInputText
                title="Parent SKU Code"
                placeholder="Enter Parent SKU Code"
                disabled={isEdit}
                containerStyles={{ marginBottom: '24px' }}
                inputFieldProps={{
                  name: 'parentSkuCode',
                  value: formData.parentSkuCode,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('parentSkuCode', e.target.value),
                  maxLength: 12,
                }}
                required={false}
                //   error={!!errors.parentSkuCode}
                //   helperText={errors.parentSkuCode}
                showIcon
                endAdornment={
                  <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                    {formData.parentSkuCode?.length || 0}/12
                  </span>
                }
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                name="parentSkuCode"
              />
            </div>
            <div className="facets-section">
              {isAddFacets ? (
                <FacetCreator onFacetsChange={handleFacetsChange} />
              ) : (
                <div className="facets-section-add-text primary-font-regular">
                  If this product has facets, click{' '}
                  <span
                    className="facets-section-add-text-action primary-font-semibold"
                    onClick={() => setIsAddFacets(true)}
                  >
                    Add Facets
                  </span>{' '}
                  to manage them.
                </div>
              )}
            </div>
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
              <h3
                style={{
                  marginBottom: '0.25rem',
                  marginTop: 0,
                  fontWeight: 600,
                }}
              >
                Other details
              </h3>
              <p>
                Click here to enter the product attributes and shipping
                information
              </p>
            </div>
            <ChevronRight color="#32A7E8" size={24} />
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
            paddingLeft: '24px',
            paddingRight: '24px',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 99,
            margin: 0,
            width: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#132c45',
          }}
        >
          <ZoButton
            className="font-semiBold add-product-cancel-button"
            style={{ width: '40%', marginLeft: 24 }}
            label="Cancel"
            variant="secondaryDanger"
            size="medium"
            shape="squared"
            startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
            // endIcon={<ArrowForwardIcon />}
            onClick={() => {
              if (isTourActive) {
                if (currentTourStepIndex === 4) {
                  dispatch(updateActiveTourTooltipIndex(7));
                }
                if ([9, 10].includes(currentTourStepIndex)) {
                  onCancel();
                  dispatch(
                    updateActiveTourTooltipIndex(currentTourStepIndex + 2)
                  );
                  dispatch(updateShowChecklistCompletionModal(2));
                }
                if ([4, 9, 10].includes(currentTourStepIndex)) {
                  const checklistItemId = tourDataFromFirebase?.find(
                    (tour) => tour.order === activeChecklistItemIndex
                  )?.id;
                  checklistItemId && updateTourProgress(checklistItemId);
                }
              } else {
                updateTourItemsThroughNormalFlow(
                  false,
                  tourDataFromFirebase,
                  isEdit ? 5 : 6
                );
                onCancel();
              }
            }}
          />
          <div style={{ position: 'relative', flex: 1 }}>
            <ZoButton
              className="font-semiBold add-product-submit-button tour-product-add-button"
              label={
                isLoading
                  ? 'Adding...'
                  : isEdit
                  ? 'Update Product'
                  : 'Add Product'
              }
              variant="primary"
              size="medium"
              shape="squared"
              startIcon={isLoading ? null : <Check size={20} />}
              isLoading={isLoading}
              // disabled={isLoading || isLoadingProduct}
              onClick={() => {
                if (validateForm()) {
                  onSubmit(formData);
                }
              }}
            />
            {[4, 10].includes(currentTourStepIndex) && isTourActive && (
              <CustomBeacon style={{ top: '10%', left: '50%' }} />
            )}
          </div>
        </div>
      </form>
    </div>
  ) : (
    <OtherDetails
      formData={formData}
      setFormData={setFormData}
      onClose={() => onCancel()}
      isEdit={isEdit}
      listDivisionAPIResponse={listDivisionAPIResponse}
      onBack={() => setIsOtherDetailsOpen(false)}
      onContinue={() => {
        if (validateForm()) {
          onSubmit(formData);
        } else {
          setIsOtherDetailsOpen(false);
        }
      }}
    />
  );
};

interface Facet {
  name: string;
  value: string;
}

interface FacetCreatorProps {
  facetNames?: string[];
  facetValues?: string[];
  availableFacets?: Facet[];
  onFacetsChange?: (facets: Facet[]) => void;
}

const FacetCreator: React.FC<FacetCreatorProps> = ({
  facetNames = [],
  facetValues = [],
  availableFacets,
  onFacetsChange,
}) => {
  const [facets, setFacets] = useState<Facet[]>(() => {
    if (availableFacets && availableFacets.length > 0) {
      return [...availableFacets, { name: '', value: '' }];
    }
    return [{ name: '', value: '' }];
  });

  const [focusedField, setFocusedField] = useState<{
    index: number;
    type: 'name' | 'value' | null;
  }>({ index: -1, type: null });

  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const getFilteredOptions = (type: 'name' | 'value', currentValue: string) => {
    const options = type === 'name' ? facetNames : facetValues;
    if (!currentValue.trim()) return options;

    return options.filter((opt) =>
      opt.toLowerCase().includes(currentValue.toLowerCase())
    );
  };

  const handleChange = (
    index: number,
    key: 'name' | 'value',
    value: string
  ) => {
    const updatedFacets = [...facets];
    updatedFacets[index] = { ...updatedFacets[index], [key]: value };

    if (
      index === facets.length - 1 &&
      updatedFacets[index].name.trim() &&
      updatedFacets[index].value.trim()
    ) {
      updatedFacets.push({ name: '', value: '' });
    }

    setFacets(updatedFacets);
    onFacetsChange?.(
      updatedFacets.filter((f) => f.name.trim() && f.value.trim())
    );
  };

  const handleSelect = (
    index: number,
    key: 'name' | 'value',
    option: string
  ) => {
    handleChange(index, key, option);
    setFocusedField({ index: -1, type: null });
  };

  const handleDelete = (index: number) => {
    if (facets.length <= 1) return;

    const updated = facets.filter((_, i) => i !== index);

    if (
      updated.length === 0 ||
      updated[updated.length - 1].name.trim() ||
      updated[updated.length - 1].value.trim()
    ) {
      updated.push({ name: '', value: '' });
    }

    setFacets(updated);
    onFacetsChange?.(updated.filter((f) => f.name.trim() && f.value.trim()));
  };

  const handleClearAll = () => {
    setFacets([{ name: '', value: '' }]);
    setFocusedField({ index: -1, type: null });
    onFacetsChange?.([]);
  };

  const handleFocus = (index: number, type: 'name' | 'value') => {
    setFocusedField({ index, type });
  };

  const handleBlur = () => {};

  const optionExists = (type: 'name' | 'value', value: string) => {
    const options = type === 'name' ? facetNames : facetValues;
    return options.some((opt) => opt.toLowerCase() === value.toLowerCase());
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      const isInsideDropdown = Object.values(dropdownRefs.current).some((ref) =>
        ref?.contains(target)
      );

      const isInputClick = target.closest('input') !== null;

      if (!isInsideDropdown && !isInputClick) {
        setFocusedField({ index: -1, type: null });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (availableFacets) {
      const newFacets =
        availableFacets.length > 0
          ? [...availableFacets, { name: '', value: '' }]
          : [{ name: '', value: '' }];
      setFacets(newFacets);
    }
  }, [availableFacets]);

  return (
    <div className="facets-section-add-container">
      <div className="facet-section-top">
        <div className="facets-section-top-left">
          <div className="facets-section-top-left-heading primary-font-semibold">
            Facets
          </div>
          <div className="facets-section-top-left-subheading primary-font-regular">
            Manage facets like color or size.
          </div>
        </div>
        <div className="facets-section-right">
          <ZoButton
            variant="secondaryDanger"
            label="Remove"
            startIcon={<img src={SVGS.DeleteNewIcon} alt="delete" />}
            style={{ border: 'none', width: 'auto' }}
            onClick={handleClearAll}
          />
        </div>
      </div>

      {facets.map((facet, index) => {
        const isLastEmptyFacet =
          index === facets.length - 1 &&
          !facet.name.trim() &&
          !facet.value.trim();
        const canDelete = facets.length > 1 && !isLastEmptyFacet;

        return (
          <div key={index} className="facets-section-add-dropdowns">
            <div
              style={{ position: 'relative' }}
              ref={(el) => (dropdownRefs.current[`name-${index}`] = el)}
            >
              <ZoInputText
                placeholder="Enter Name"
                value={facet.name}
                inputFieldProps={{
                  onChange: (e) => handleChange(index, 'name', e.target.value),
                }}
                onBlur={handleBlur}
                onFocus={() => handleFocus(index, 'name')}
                label=""
                name={`facet-name-${index}`}
                endAdornment={
                  <img
                    src={
                      focusedField.index === index &&
                      focusedField.type === 'name'
                        ? SHARED_SVGS.SelectArrowUp
                        : SHARED_SVGS.SelectArrowDown
                    }
                    className="facets-dropdown-arrow"
                    alt="dropdown-arrow"
                  />
                }
              />
              {focusedField.index === index && focusedField.type === 'name' && (
                <div className="facets-dropdown-options">
                  {getFilteredOptions('name', facet.name).map((opt) => (
                    <div
                      key={opt}
                      className="facets-dropdown-item primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'name', opt);
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                  {!optionExists('name', facet.name) && facet.name.trim() && (
                    <div
                      className="facets-dropdown-item create-option primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'name', facet.name);
                      }}
                    >
                      + Create{' '}
                      <span className="primary-font-semibold">
                        "{facet.name}"
                      </span>{' '}
                      as facet name
                    </div>
                  )}
                </div>
              )}
            </div>

            <div
              style={{ position: 'relative' }}
              ref={(el) => (dropdownRefs.current[`value-${index}`] = el)}
            >
              <ZoInputText
                placeholder="Enter Value"
                value={facet.value}
                inputFieldProps={{
                  onChange: (e) => handleChange(index, 'value', e.target.value),
                }}
                onBlur={handleBlur}
                onFocus={() => handleFocus(index, 'value')}
                label=""
                name={`facet-value-${index}`}
                endAdornment={
                  <img
                    src={
                      focusedField.index === index &&
                      focusedField.type === 'value'
                        ? SHARED_SVGS.SelectArrowUp
                        : SHARED_SVGS.SelectArrowDown
                    }
                    className="facets-dropdown-arrow"
                    alt="dropdown-arrow"
                  />
                }
              />
              {focusedField.index === index && focusedField.type === 'value' && (
                <div className="facets-dropdown-options">
                  {getFilteredOptions('value', facet.value).map((opt) => (
                    <div
                      key={opt}
                      className="facets-dropdown-item primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'value', opt);
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                  {!optionExists('value', facet.value) && facet.value.trim() && (
                    <div
                      className="facets-dropdown-item create-option primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'value', facet.value);
                      }}
                    >
                      + Create{' '}
                      <span className="primary-font-semibold">
                        "{facet.value}"
                      </span>{' '}
                      as facet value
                    </div>
                  )}
                </div>
              )}
            </div>

            {canDelete && (
              <img
                src={SVGS.DeleteNewIcon}
                style={{ cursor: 'pointer' }}
                onClick={() => handleDelete(index)}
                alt="delete"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FacetCreator;
