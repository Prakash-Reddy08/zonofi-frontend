import {
  CreateSchemeInitialState,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  SHARED_LOTTIES,
  SHARED_SVGS,
  Tag,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import { DualButton, GetString, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { productList } from '../configs/products';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import { Radio } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { CreateSchemePreview } from '../create-scheme-preview/create-scheme-preview';
import { CreateSchemePublish } from '../create-scheme-publish/create-scheme-publish';
import { Player } from '@lottiefiles/react-lottie-player';
import { useCreateSchemeDetails } from './hooks/use-create-scheme-deatais';
import '../create-scheme-publish/create-scheme-publish.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface CreateSchemeDetailsProps {
  createSchemeData: CreateSchemeInitialState;
  selectedProduct: ProductVariants;
  onChange: (key: string, val: any) => void;
  currentStep: string;
  fromSchemes: boolean;
  setSelectedProductId: React.Dispatch<React.SetStateAction<number>>;
  selectedProductId: number;
  fromSchemeEdit: boolean;
  schemeFormRef: React.MutableRefObject<any>;
}

export const CreateSchemeDetails: React.FC<CreateSchemeDetailsProps> = ({
  createSchemeData,
  selectedProduct,
  onChange,
  currentStep,
  fromSchemes,
  setSelectedProductId,
  selectedProductId,
  fromSchemeEdit,
  schemeFormRef,
}) => {
  const columns = useReactTableCell(productList);

  const {
    onSearchProducts,
    onOpenProductsDropdown,
    searchVal,
    setSearchVal,
    isInputFocused,
    hideDropdown,
    setIsInputFocused,
    productListApiResponse,
  } = useCreateSchemeDetails();

  const getProductData = () => {
    return [selectedProduct]?.map((item) => ({
      productTitle: {
        title: (
          <ProductTitleWithImage
            product={item}
            onClick={() => {}}
            customStyles={{ padding: '8px 0px' }}
          />
        ),
        image: null,
      },
      buyingPrice: getFormattedAmount(Number(item?.price || '0')),
      sellingPrice: getFormattedAmount(Number(item?.PTR || '0')),
      packSize: item?.packSize ?? '1',
      status: (
        <Tag
          style={{
            backgroundColor: item?.enabled ? '#CCEFE0' : '#F7CFC5',
            text: item?.enabled ? '#135439' : '#631805',
            borderColor: 'transparent',
            borderRadius: 4,
          }}
          isBold={false}
          label={item?.enabled ? 'Enabled' : 'Disabled'}
          borderless={true}
          letterSpacing={false}
          variant="small"
        />
      ),
    }));
  };

  return (
    <div className="create-scheme">
      <div style={{ width: '70%', minWidth: 550 }}>
        {currentStep === 'Details' ? (
          <GetString
            text="Scheme Details"
            fontSize="20px"
            fontStyle="semibold"
            style={{ ...globalStyles.mT12 }}
          />
        ) : (
          <GetString
            text="Config and Publish"
            fontSize="20px"
            fontStyle="semibold"
            style={{ ...globalStyles.mT12 }}
          />
        )}

        <div className="create-scheme-form-wrapper">
          <div className="create-scheme-form" ref={schemeFormRef}>
            {currentStep === 'Details' ? (
              <>
                <div className="create-scheme-form-card">
                  <div className="create-scheme-form-card-content">
                    <GetString
                      text="Basic Details"
                      fontSize="14px"
                      fontStyle="semibold"
                    />
                  </div>
                  <div className="create-scheme-form-search-content">
                    <div
                      style={{
                        ...globalStyles.mT10,
                        ...globalStyles.mR16,
                        width: '48%',
                      }}
                    >
                      <ZoInputText
                        name="Name your Scheme"
                        title="Name your Scheme"
                        value={createSchemeData.schemeName}
                        inputFieldProps={{
                          name: 'Name your Scheme',
                          value: createSchemeData.schemeName,
                          onChange: (e) =>
                            onChange('schemeName', e.target.value),
                          type: 'text',
                        }}
                        placeholder="Enter"
                        required={true}
                        onFocus={() => {}}
                        onBlur={() => {}}
                      />
                    </div>
                    <div style={{ ...globalStyles.mT10, width: '48%' }}>
                      <ZoInputText
                        name="Scheme Code"
                        title="Scheme Code"
                        value={createSchemeData.schemeCode}
                        inputFieldProps={{
                          name: 'Scheme Code',
                          value: createSchemeData.schemeCode,
                          onChange: (e) =>
                            onChange('schemeCode', e.target.value),
                          maxLength: 10,
                          type: 'text',
                          style: {
                            textTransform: 'uppercase',
                          },
                        }}
                        disabled={fromSchemeEdit}
                        placeholder="Enter"
                        required={true}
                        onFocus={() => {}}
                        onBlur={() => {}}
                        endAdornment={
                          <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                            {createSchemeData.schemeCode?.length || 0}/10
                          </span>
                        }
                        extraTitle={
                          <div>
                            <Tooltip title="Unique identifier for your scheme. Use letters and numbers only (no spaces). This code helps track and manage your scheme easily.">
                              <img src={SHARED_SVGS?.InfoGrey} />
                            </Tooltip>
                          </div>
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="create-scheme-form-card">
                  {fromSchemes && (
                    <div>
                      <GetString
                        text="Select Product"
                        fontSize="14px"
                        fontStyle="semibold"
                      />
                      <GetString
                        text="Search and pick the product you want to create a scheme for."
                        fontSize="14px"
                        fontColor="#8C8C8C"
                        style={{ ...globalStyles.mB16 }}
                      />

                      <div className="scheme-drawer-search">
                        <img src={SVGS.Search} />
                        <input
                          type="text"
                          value={searchVal}
                          placeholder="Search with product name or sku"
                          onChange={(e) => {
                            onSearchProducts(e?.target?.value);
                          }}
                          onFocus={onOpenProductsDropdown}
                          className="primary-font-regular"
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
                          className={`scheme-drawer-search-dropdown primary-font-regular ${
                            hideDropdown && ' hide-dropdown'
                          }`}
                        >
                          {productListApiResponse?.isLoading ? (
                            <div className="scheme-drawer-search-dropdown-loading primary-font-regular">
                              <span>Loading...</span>
                            </div>
                          ) : productListApiResponse?.data?.products?.length ===
                            0 ? (
                            <div className="scheme-drawer-search-dropdown-empty primary-font-regular">
                              <span>No result found</span>
                            </div>
                          ) : (
                            productListApiResponse?.data?.products?.map(
                              (item) => {
                                const option = item?.productVariants?.[0];
                                const isSelected =
                                  selectedProductId ===
                                  option?.productVariantId;

                                return (
                                  <div
                                    className="scheme-drawer-search-card"
                                    style={{ ...globalStyles.mB12 }}
                                    onClick={() => {
                                      option?.productVariantId &&
                                        setSelectedProductId(
                                          option?.productVariantId
                                        );
                                      setSearchVal('');
                                      setIsInputFocused(false);
                                    }}
                                  >
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                      }}
                                    >
                                      <div className="scheme-drawer-search-card-heading">
                                        <span className="scheme-drawer-search-card-sku primary-font-regular">
                                          {option?.name || '-'}
                                        </span>
                                      </div>
                                      <span className="scheme-drawer-search-card-name primary-font-regular">
                                        {`Buying Price: ${getFormattedAmount(
                                          Number(option?.price || '0')
                                        )} | Selling Price: ${getFormattedAmount(
                                          Number(option?.PTR || '0')
                                        )} |  Pack Size: ${
                                          option?.packSize ?? '1'
                                        }`}
                                      </span>
                                      <Tooltip
                                        title={(option?.facets || [])
                                          ?.map(
                                            (item) =>
                                              `${item?.name}: ${item?.values?.[0]?.facetValue}`
                                          )
                                          .join(' • ')}
                                      >
                                        <div className="primary-font-regular product-title-with-image-facets">
                                          {(option?.facets || [])?.map(
                                            (item, i, arr) => {
                                              return `${item?.name}: ${
                                                item?.values?.[0]?.facetValue
                                              }${
                                                i < arr.length - 1 ? ' • ' : ''
                                              }`;
                                            }
                                          )}
                                        </div>
                                      </Tooltip>
                                    </div>
                                    <div className="scheme-drawer-search-card-select">
                                      <Radio
                                        checked={isSelected}
                                        size="small"
                                        value={'freeProduct'}
                                        sx={{
                                          height: 20,
                                          width: 20,
                                        }}
                                        style={{
                                          padding: '0px',
                                          color: `${
                                            !isSelected ? '#758195' : '#32A7E8'
                                          }`,
                                        }}
                                      />
                                    </div>
                                  </div>
                                );
                              }
                            )
                          )}
                        </div>
                      </div>
                      {productListApiResponse?.data?.products &&
                        productListApiResponse?.data?.products?.length > 0 &&
                        !hideDropdown && (
                          <div
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              height: '100vh',
                              width: '100vw',
                            }}
                            onClick={() => {
                              setSearchVal('');
                              setIsInputFocused(false);
                            }}
                          />
                        )}
                    </div>
                  )}
                  {selectedProduct && (
                    <AllInclusiveTable
                      columns={columns}
                      data={getProductData() || []}
                      overrideCellWidth={true}
                      customStyles={{
                        borderBottom: '1px solid #EEEFF2',
                        backgroundColor: '#fff',
                      }}
                      tableContainerStyles={{
                        border: '1px solid #D9D9D9',
                        borderTopWidth: '0px',
                        borderRadius: 8,
                      }}
                      wrapperClassName={'fixActionColumn custom-table'}
                    />
                  )}
                </div>

                <div className="create-scheme-form-card">
                  <div>
                    <GetString text="Scheme Type" fontStyle="semibold" />
                    <GetString
                      text="Select one scheme type for your customer"
                      fontStyle="regular"
                      style={{ color: '#8C8C8C' }}
                    />
                  </div>
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      gap: '12px',
                    }}
                  >
                    <div
                      className="create-scheme-form-radio-btn"
                      style={{
                        cursor: 'pointer',
                        ...(createSchemeData.schemeType !== 'freeProduct'
                          ? {
                              borderColor: '#D9D9D9',
                            }
                          : { backgroundColor: '#ebf6fd' }),
                      }}
                      onClick={() => {
                        onChange('schemeType', 'freeProduct');
                      }}
                    >
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlFlexStartJcSpaceBetn,
                          width: '100%',
                        }}
                      >
                        <div
                          style={{
                            height: 50,
                            width: 50,
                            border: '1px solid rgba(0, 0, 0, 0.25)',
                            borderRadius: 6,
                          }}
                        >
                          <Player
                            src={SHARED_LOTTIES.FreeBadgeLottie}
                            loop
                            autoplay
                          />
                        </div>
                        <Radio
                          checked={
                            createSchemeData.schemeType === 'freeProduct'
                          }
                          size="small"
                          value={'freeProduct'}
                          sx={{
                            height: 20,
                            width: 20,
                          }}
                          style={{
                            padding: '0px',
                            color: `${
                              createSchemeData.schemeType !== 'freeProduct'
                                ? '#758195'
                                : '#32A7E8'
                            }`,
                          }}
                        />
                      </div>

                      <div className="create-scheme-form-radio-text">
                        <GetString text="Free Product" fontStyle="semibold" />
                        <GetString
                          text="Example, Buy 20, Get 1 Free gives one extra item free with two purchases."
                          fontSize="12px"
                        />
                      </div>
                    </div>

                    <div
                      className="create-scheme-form-radio-btn"
                      style={{
                        cursor: 'pointer',
                        ...(createSchemeData.schemeType !== 'discount'
                          ? {
                              borderColor: '#D9D9D9',
                            }
                          : { backgroundColor: '#ebf6fd' }),
                      }}
                      onClick={() => {
                        onChange('schemeType', 'discount');
                      }}
                    >
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlFlexStartJcSpaceBetn,
                          width: '100%',
                        }}
                      >
                        <div
                          style={{
                            height: 50,
                            width: 50,
                            border: '1px solid rgba(0, 0, 0, 0.25)',
                            borderRadius: 6,
                          }}
                        >
                          <Player
                            src={SHARED_LOTTIES.OfferDiscountLottie}
                            loop
                            autoplay
                            style={{ transform: 'scale(1.3)' }}
                          />
                        </div>
                        <Radio
                          checked={createSchemeData.schemeType === 'discount'}
                          size="small"
                          value="discount"
                          sx={{
                            height: 20,
                            width: 20,
                          }}
                          style={{
                            padding: '0px',
                            color: `${
                              createSchemeData.schemeType !== 'discount'
                                ? '#758195'
                                : '#32A7E8'
                            }`,
                          }}
                        />
                      </div>

                      <div className="create-scheme-form-radio-text">
                        <GetString text="Offer Discount" fontStyle="semibold" />
                        <GetString
                          text={`Example, a 20% discount on a ${getFormattedAmount(
                            50
                          )} item reduces the price to ${getFormattedAmount(
                            40
                          )}.`}
                          fontSize="12px"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="create-scheme-form-card">
                  <div>
                    <GetString text="Slabs" fontStyle="semibold" />
                    <GetString
                      text="Create attractive slabs to boost customer order value."
                      fontStyle="regular"
                      style={{ color: '#8C8C8C' }}
                    />
                  </div>
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenterJcSpaceBetn,
                      ...globalStyles.mB12,
                    }}
                  >
                    <div
                      style={{
                        width: '33.5%',
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                      }}
                    >
                      {createSchemeData?.slabs?.minOrderQuantity?.map(
                        (value, index) => (
                          <div
                            style={{
                              ...globalStyles.mT10,
                              ...globalStyles.mR16,
                              width: '100%',
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                            }}
                          >
                            <img
                              src={SVGS.MenuIcon}
                              alt=""
                              style={{
                                ...(index === 0 ? globalStyles.mT16 : {}),
                                ...globalStyles.mR16,
                              }}
                            />
                            <ZoInputText
                              name={index === 0 ? 'Min Order Quantity' : ''}
                              title={index === 0 ? 'Min Order Quantity' : ''}
                              value={value ?? ''}
                              min={1}
                              inputFieldProps={{
                                name: index === 0 ? 'Min Order Quantity' : '',
                                value: value ?? '',
                                onChange: (e) => {
                                  const minOrderQtyArray =
                                    createSchemeData?.slabs?.minOrderQuantity;
                                  minOrderQtyArray[index] = Number(
                                    e.target.value
                                  );

                                  onChange('slabs', {
                                    ...createSchemeData?.slabs,
                                    minOrderQuantity: minOrderQtyArray,
                                  });
                                },
                                type: 'number',
                              }}
                              placeholder="Enter"
                              required={true}
                              onFocus={() => {}}
                              onBlur={() => {}}
                            />
                          </div>
                        )
                      )}
                    </div>
                    <div
                      style={{
                        width: '29%',
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                      }}
                    >
                      {createSchemeData?.slabs?.maxOrderQuantity?.map(
                        (value, index) => (
                          <div
                            style={{
                              ...globalStyles.mT10,
                              ...globalStyles.mR16,
                              width: '100%',
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                            }}
                          >
                            <ZoInputText
                              name={index === 0 ? 'Max Order Quantity' : ''}
                              title={index === 0 ? 'Max Order Quantity' : ''}
                              value={value}
                              min={1}
                              inputFieldProps={{
                                name: index === 0 ? 'Max Order Quantity' : '',
                                value: value ?? '',
                                onChange: (e) => {
                                  const maxOrderQtyArray =
                                    createSchemeData?.slabs?.maxOrderQuantity;
                                  maxOrderQtyArray[index] = Number(
                                    e.target.value
                                  );

                                  onChange('slabs', {
                                    ...createSchemeData?.slabs,
                                    maxOrderQuantity: maxOrderQtyArray,
                                  });
                                },
                                type: 'number',
                              }}
                              placeholder="Enter"
                              required={true}
                              onFocus={() => {}}
                              onBlur={() => {}}
                            />
                          </div>
                        )
                      )}
                    </div>
                    <div
                      style={{
                        width: '33.5%',
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                      }}
                    >
                      {createSchemeData?.slabs?.minOrderQuantity?.map(
                        (value, index) => (
                          <div
                            style={{
                              ...globalStyles.mT10,
                              ...globalStyles.mR16,
                              width: '100%',
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                            }}
                          >
                            <ZoInputText
                              name={
                                index === 0
                                  ? createSchemeData?.schemeType ==
                                    'freeProduct'
                                    ? 'Free Product'
                                    : 'Discount(%)'
                                  : ''
                              }
                              min={1}
                              title={
                                index === 0
                                  ? createSchemeData?.schemeType ==
                                    'freeProduct'
                                    ? 'Free Product'
                                    : 'Discount(%)'
                                  : ''
                              }
                              value={
                                createSchemeData?.schemeType == 'freeProduct'
                                  ? createSchemeData?.slabs?.freeProduct[index]
                                  : createSchemeData?.slabs?.discountPercentage[
                                      index
                                    ]
                              }
                              inputFieldProps={{
                                name:
                                  index === 0
                                    ? createSchemeData?.schemeType ==
                                      'freeProduct'
                                      ? 'Free Product'
                                      : 'Discount(%)'
                                    : '',
                                value:
                                  createSchemeData?.schemeType == 'freeProduct'
                                    ? (createSchemeData?.slabs?.freeProduct[
                                        index
                                      ] ?? '')
                                    : (createSchemeData?.slabs
                                        ?.discountPercentage[index] ?? ''),
                                onChange: (e) => {
                                  if (
                                    createSchemeData?.schemeType ==
                                    'freeProduct'
                                  ) {
                                    const freeProductArray =
                                      createSchemeData?.slabs?.freeProduct;
                                    freeProductArray[index] = Number(
                                      e.target.value
                                    );
                                    onChange('slabs', {
                                      ...createSchemeData?.slabs,
                                      freeProduct: freeProductArray,
                                    });
                                  } else {
                                    const discountPercentageArray =
                                      createSchemeData?.slabs
                                        ?.discountPercentage;
                                    discountPercentageArray[index] = Number(
                                      e.target.value
                                    );
                                    onChange('slabs', {
                                      ...createSchemeData?.slabs,
                                      discountPercentage:
                                        discountPercentageArray,
                                    });
                                  }
                                },
                                type: 'number',
                              }}
                              placeholder="Enter"
                              required={true}
                              onFocus={() => {}}
                              onBlur={() => {}}
                            />
                            {createSchemeData?.slabs?.freeProduct?.length >
                              1 && (
                              <div
                                style={{
                                  cursor: 'pointer',
                                  ...globalStyles.mL16,
                                  ...(index === 0 ? globalStyles.mT16 : {}),
                                }}
                              >
                                <SHARED_SVGS.DeleteIcon
                                  color={'#DD360C'}
                                  onClick={() => {
                                    const maxOrderQuantity =
                                      createSchemeData?.slabs?.maxOrderQuantity?.filter(
                                        (val, qIndex) => index !== qIndex
                                      );
                                    const minOrderQuantity =
                                      createSchemeData?.slabs?.minOrderQuantity?.filter(
                                        (val, qIndex) => index !== qIndex
                                      );
                                    const freeProduct =
                                      createSchemeData?.slabs?.freeProduct?.filter(
                                        (val, qIndex) => index !== qIndex
                                      );
                                    const discountPercentage =
                                      createSchemeData?.slabs?.discountPercentage?.filter(
                                        (val, qIndex) => index !== qIndex
                                      );
                                    onChange('slabs', {
                                      maxOrderQuantity,
                                      minOrderQuantity,
                                      freeProduct,
                                      discountPercentage,
                                    });
                                  }}
                                  height={20}
                                  width={20}
                                />
                              </div>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <DualButton
                    primary={{
                      text: 'Add Slab',
                      onClick: () => {
                        const maxOrderQuantity: any =
                          createSchemeData?.slabs?.maxOrderQuantity;
                        const minOrderQuantity: any =
                          createSchemeData?.slabs?.minOrderQuantity;
                        const freeProduct: any =
                          createSchemeData?.slabs?.freeProduct;
                        const discountPercentage: any =
                          createSchemeData?.slabs?.discountPercentage;

                        maxOrderQuantity?.push(null);
                        minOrderQuantity?.push(null);
                        freeProduct?.push(null);
                        discountPercentage?.push(null);

                        onChange('slabs', {
                          maxOrderQuantity,
                          minOrderQuantity,
                          freeProduct,
                          discountPercentage,
                        });
                      },
                      disabled: false,
                      backgroundColor: 'transparent',
                      border: '1px solid #32A7E8',
                      borderRadius: '4px',
                      font: 'semibold',
                      height: '32px',
                      fontColor: '#32A7E8',
                      icon: (
                        <div
                          style={{ ...globalStyles.mR4, ...globalStyles.mT6 }}
                        >
                          <AddCircleOutlineIcon
                            sx={{ height: 20, width: 20, color: '#32A7E8' }}
                          />
                        </div>
                      ),
                    }}
                  />
                </div>
              </>
            ) : (
              <CreateSchemePublish
                createSchemeData={createSchemeData}
                onChange={onChange}
              />
            )}
          </div>
        </div>
      </div>

      <CreateSchemePreview
        createSchemeData={createSchemeData}
        selectedProduct={selectedProduct}
      />
    </div>
  );
};
