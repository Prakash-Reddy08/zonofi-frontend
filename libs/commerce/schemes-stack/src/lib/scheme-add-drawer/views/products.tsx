import React, { useContext } from 'react';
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
import { AllInclusiveTable, CustomSvg, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';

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

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();

  const onOpenProductsDropdown = () => {
    fetchProductsList({
      workspaceId: workspaceId,
      params: {
        pageNo: 1,
        pageSize: 10,
      },
      body: {
        searchKey: '',
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCategoryCodesList: true,
      },
    });
  };

  const onSearch = (val: string) => {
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
  };

  const columns = useReactTableCell(columnConfig);

  const getData = (product: Product | null) => {
    return [
      {
        sku: product?.productVariants?.[0]?.sku,
        productName: product?.productVariants?.[0]?.name,
        status: product?.enabled ? 'ACTIVE' : 'INACTIVE',
        pts: getFormattedAmount(product?.productVariants?.[0]?.price),
        ptr: getFormattedAmount(product?.productVariants?.[0]?.PTR),
        packSize: product?.productVariants?.[0]?.minOrderQty,
      },
    ];
  };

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
            Find and select the Product
          </span>
          <Autocomplete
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
              minWidth: 350,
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
                <li
                  {...props}
                  key={props?.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    padding: 5,
                    paddingLeft: 15,
                    paddingRight: 15,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span
                      className="comms-font-size-regular"
                      style={{ ...theme.fontConfig.semiBold }}
                    >
                      {option?.productVariants?.[0]?.name}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        ...theme.fontConfig.regular,
                      }}
                      className="comms-font-size-small"
                    >
                      <span>{`SKU: ${option?.productVariants?.[0]?.sku}`}</span>
                      <div className="scheme-drawer-dot" />
                      <span>{`PTS: ${getFormattedAmount(
                        Number(option?.productVariants?.[0]?.price)
                      )}`}</span>
                    </div>
                  </div>
                </li>
              );
            }}
          />
        </div>
        {schemeDetails?.product && (
          <div className="scheme-drawer-block" style={{ zIndex: -1 }}>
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
