import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SchemeDetails, Slab } from '../model';
import {
  ColumnConfig,
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { Autocomplete, TextField } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  Tag,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

interface SchemeAddDrawerProductsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
  onBack: () => any;
  onContinue: () => any;
}

export const SchemeAddDrawerProducts: React.FC<
  SchemeAddDrawerProductsProps
> = ({ schemeDetails, onBack, onChange, onContinue }) => {
  const { theme } = useContext(ThemeContext);

  const inputRef = useRef(null);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [searchVal, setSearchVal] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);

  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();

  const onOpenProductsDropdown = () => {
    setIsInputFocused(true);
    onSearch('');
  };

  const onSearch = (val: string) => {
    setSearchVal(val);
    fetchProductsList({
      workspaceId: workspaceId,
      params: {
        pageNo: 1,
        pageSize: 10,
      },
      body: {
        searchKey: val,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCategoryCodesList: true,
      },
    });
  };

  const columnConfig: Record<any, ColumnConfig> = {
    sku: {
      name: 'SKU',
      isHyperlink: true,
    },
    productName: {
      name: 'Product',
    },
    status: {
      name: 'Status',
    },
    pts: {
      name: 'PTS',
    },
    ptr: {
      name: 'PTR',
    },
    packSize: {
      name: 'Pack Size',
    },
    action: {
      name: '',
      isComponent: true,
    },
  };

  const columns = useReactTableCell(columnConfig);

  const getData = (product: Product | null) => {
    return [
      {
        sku: product?.productVariants?.[0]?.sku,
        productName: product?.productVariants?.[0]?.name,
        status: (
          <Tag
            style={{
              backgroundColor: product?.enabled
                ? theme.status.background.success
                : theme.status.background.danger,
              text: product?.enabled
                ? theme.status.success
                : theme.status.danger,
              borderColor: colors.transparent.color,
              borderRadius: 4,
            }}
            label={product?.enabled ? 'ACTIVE' : 'INACTIVE'}
            borderless={true}
            letterSpacing={true}
          />
        ),
        pts: getFormattedAmount(product?.productVariants?.[0]?.price),
        ptr: getFormattedAmount(product?.productVariants?.[0]?.PTR),
        packSize: product?.productVariants?.[0]?.minOrderQty,
        action: (
          <div
            onClick={() => onChange(null, 'product')}
            style={{ cursor: 'pointer' }}
          >
            <CustomSvg svg={SVGS.DeleteIcon} colors={{ fill: 'red' }} />
          </div>
        ),
      },
    ];
  };

  const hideDropdown = useMemo(() => {
    if (isInputFocused) return false;
    return searchVal?.length === 0;
  }, [searchVal, isInputFocused]);

  console.log('hideDropdown: ', hideDropdown);
  console.log('isInputFocused: ', isInputFocused);
  console.log('searchVal: ', searchVal);

  return (
    <div className="scheme-add-drawer-details">
      <div
        className="scheme-drawer-section-back-section"
        style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
        onClick={onBack}
      >
        <CustomSvg
          svg={SVGS.DownArrowComponent}
          colors={{
            fill: '#000',
            stroke: '#000',
          }}
          height={16}
          width={16}
          className="scheme-drawer-back-img"
        />
        Back
      </div>
      <div className="scheme-drawer-section">
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Now, find and select the products to which you want to apply the
            scheme.
          </span>
          <div className="scheme-drawer-product-search">
            <img src={SVGS.Search} />
            <input
              type="text"
              value={searchVal}
              placeholder="Search with product name or SKU"
              onChange={(e) => onSearch(e?.target?.value)}
              onFocus={onOpenProductsDropdown}
            />
            {!hideDropdown && (
              <img
                src={SHARED_SVGS.CrossIcon}
                onClick={() => {
                  setSearchVal('');
                  setIsInputFocused(false);
                }}
              />
            )}
            <div
              className={`scheme-drawer-product-search-dropdown ${
                hideDropdown && ' hide-dropdown'
              }`}
              style={theme.fontConfig.regular}
            >
              {fetchProductsListResponse?.isLoading ? (
                <div className="scheme-drawer-product-dropdown-loading">
                  <span>Loading...</span>
                </div>
              ) : fetchProductsListResponse?.data?.products?.length === 0 ? (
                <div className="scheme-drawer-product-dropdown-empty">
                  <span>No result found</span>
                </div>
              ) : (
                fetchProductsListResponse?.data?.products?.map((option) => {
                  return (
                    <div
                      className="scheme-drawer-product-card"
                      onClick={() => {
                        onChange(option, 'product');
                        setSearchVal('');
                        setIsInputFocused(false);
                      }}
                    >
                      <div>
                        <div className="scheme-drawer-product-card-heading">
                          <span className="scheme-drawer-product-card-sku">
                            SKU: {option?.productVariants?.[0]?.sku}
                          </span>
                          <span className="scheme-drawer-product-card-status">
                            <Tag
                              style={{
                                backgroundColor: option?.productVariants?.[0]
                                  ?.enabled
                                  ? theme.status.background.success
                                  : theme.status.background.danger,
                                text: option?.productVariants?.[0]?.enabled
                                  ? theme.status.success
                                  : theme.status.danger,
                                borderColor: colors.transparent.color,
                                borderRadius: 4,
                              }}
                              fontSize={10}
                              label={
                                option?.productVariants?.[0]?.enabled
                                  ? 'ACTIVE'
                                  : 'INACTIVE'
                              }
                              borderless={true}
                              letterSpacing={true}
                            />
                          </span>
                        </div>
                        <span className="scheme-drawer-product-card-name">
                          {option?.productVariants?.[0]?.name}
                        </span>
                      </div>
                      <span
                        className="scheme-drawer-product-card-select"
                        style={{
                          ...theme.fontConfig.semiBold,
                        }}
                      >
                        Select
                        <Icon
                          type="font-awesome5"
                          name="arrow-circle-right"
                          size={12}
                          style={{
                            marginLeft: 6,
                          }}
                          color={'#32A7E8'}
                        />
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          {/* <Autocomplete
            autoHighlight
            id={'product'}
            disablePortal
            options={
              fetchProductsListResponse?.isLoading
                ? []
                : fetchProductsListResponse?.data?.products || []
            }
            value={schemeDetails?.product}
            aria-required
            clearOnEscape={false}
            clearIcon={null}
            onOpen={() => onOpenProductsDropdown()}
            onChange={(e, newVal, reason, details) => {
              onChange(newVal, 'product');
            }}
            disabled={schemeDetails?.id ? true : false}
            style={{
              flex: 1,
              marginLeft: 5,
              marginRight: 5,
              maxWidth: '50%',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            getOptionLabel={(option: Product) =>
              option?.productVariants?.[0]?.name
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label="Product"
                placeholder="Find Product by SKU, Product Title"
                inputProps={{
                  ...params.inputProps,
                  style: { fontSize: 13 },
                }}
                InputLabelProps={{
                  ...params.InputLabelProps,
                  style: {
                    fontSize: 13,
                  },
                }}
                InputProps={{
                  ...params.InputProps,
                  sx: { borderRadius: '10px' },
                }}
                onChange={(e) => onSearch(e?.target?.value)}
                required={true}
              />
            )}
            loading={fetchProductsListResponse?.isLoading}
            renderOption={(props, option: Product) => {
              return (
                <li {...props} key={props?.id}>
                  <div className="scheme-drawer-product-card">
                    <div>
                      <div className="scheme-drawer-product-card-heading">
                        <span className="scheme-drawer-product-card-sku">
                          SKU: {option?.productVariants?.[0]?.sku}
                        </span>
                        <span className="scheme-drawer-product-card-status">
                          <Tag
                            style={{
                              backgroundColor: option?.productVariants?.[0]
                                ?.enabled
                                ? theme.status.background.success
                                : theme.status.background.danger,
                              text: option?.productVariants?.[0]?.enabled
                                ? theme.status.success
                                : theme.status.danger,
                              borderColor: colors.transparent.color,
                              borderRadius: 4,
                            }}
                            fontSize={10}
                            label={
                              option?.productVariants?.[0]?.enabled
                                ? 'ACTIVE'
                                : 'INACTIVE'
                            }
                            borderless={true}
                            letterSpacing={true}
                          />
                        </span>
                      </div>
                      <span className="scheme-drawer-product-card-name">
                        {option?.productVariants?.[0]?.name}
                      </span>
                    </div>
                    <span
                      className="scheme-drawer-product-card-select"
                      style={{
                        ...theme.fontConfig.semiBold,
                      }}
                    >
                      Select
                      <Icon
                        type="font-awesome5"
                        name="arrow-circle-right"
                        size={12}
                        style={{
                          marginLeft: 6,
                        }}
                        color={'#32A7E8'}
                      />
                    </span>
                  </div>
                </li>
              );
            }}
          /> */}
        </div>
        {schemeDetails?.product && (
          <div
            className="scheme-drawer-block"
            style={!hideDropdown ? { zIndex: -1 } : {}}
          >
            <AllInclusiveTable
              columns={columns}
              data={getData(schemeDetails?.product)}
            />
          </div>
        )}
        {schemeDetails?.product && (
          <div className="scheme-drawer-block">
            <button
              style={{
                ...theme.fontConfig.semiBold,
                marginLeft: 5,
              }}
              onClick={onContinue}
              className="scheme-add-inputs-btn"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
