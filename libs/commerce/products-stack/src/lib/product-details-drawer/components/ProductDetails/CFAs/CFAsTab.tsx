import React, { useState, useEffect, useContext, useRef } from 'react';
import './CFAsTab.scss';
import { getConfigByTableKey, Products } from '@zonofi/seller-rtk-store';
import {
  Select,
  MenuItem,
  FormControl,
  TextField,
  Checkbox,
  Autocomplete,
} from '@mui/material';
import { ChevronDown } from 'lucide-react';
import {
  useLazyGetAllLocationsQuery,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  AvatarNameStatus,
  AllInclusiveTable,
  SHARED_SVGS,
  Avatar,
  Tag,
  CustomSvg,
  useOuterClick,
  colors,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { KebabMenu } from '@zonofi/zo-components';
import { hash, titleTruncate } from '@zonofi/common';
import { Text } from 'react-native-paper';
import { productCFATabConfig } from 'libs/seller/rtk-store/src/lib/table-config/configs';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { boxSizing } from '@mui/system';

interface CFA {
  cfaCode: string;
  name: string;
  cfaId: string;
  cfaDivisions: any;
  contact: string;
  phone: string;
  moq: number;
  stock: number;
  color: 'blue' | 'green' | 'orange';
}

const getRandomColor = (): 'blue' | 'green' | 'orange' => {
  const colors: ('blue' | 'green' | 'orange')[] = ['blue', 'green', 'orange'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const CustomDropdownIcon = () => (
  <ChevronDown size={24} style={{ color: '#000000', marginRight: '6px' }} />
);

const commonSelectStyles = {
  height: '40px',
  '& .MuiSelect-select': {
    paddingTop: '8px',
    paddingBottom: '8px',
    color: 'black',
    fontSize: '14px',
    fontFamily: 'Segoe-UI-VF',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
};

const CFAsTab: React.FC<{
  data: Products;
  fetchProductDetails: () => void;
  productId?: number;
}> = ({ data, fetchProductDetails, productId }) => {
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [cfaSearchTerm, setCfaSearchTerm] = useState('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [selectedCFAs, setSelectedCFAs] = useState<any[]>(
    data?.cfaSummary || []
  );
  const [isEditing, setIsEditing] = useState(false);
  const [updateProduct] = usePostProductDetailsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [sortby, setSortBy] = useState<string>('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [kebabMenuOpen, setKebabMenuOpen] = useState<boolean>(false);
  const [kebabMenuIconHoveredIndex, setKebabMenuIconHoveredIndex] = useState<
    number | null
  >(null);
  const [hoveredItemIndex, setHoveredItemIndex] = useState<number | null>(null);

  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const menuListRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.kebab-menu-list-ref')) return;
    setKebabMenuOpen(false);
  });

  const handleKebabClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuPos({ x: e.clientX, y: e.clientY });
    setKebabMenuOpen(true);
  };

  const productCFATableConfig = useAppSelector(
    getConfigByTableKey('productCFATableKey')
  );

  const handleCfaSearch = (searchValue: string) => {
    setCfaSearchTerm(searchValue);
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchValue,
    });
  };

  useEffect(() => {
    if (selectedPrincipal?.sellerId) {
      cfaSearchAPI({
        workspaceId: selectedPrincipal.sellerId,
        searchKey: '',
      });
    }
  }, [selectedPrincipal?.sellerId]);

  const cfas = data?.cfaSummary?.map((cfa) => ({
    cfaCode: cfa.cfaCode,
    name: cfa.supplierName,
    cfaId: cfa?.cfaId,
    cfaDivisions: [],
    contact: '-',
    phone: '-',
    moq: cfa.minOrderQty || 1,
    stock: 0,
    color: getRandomColor(),
  }));

  const handleButtonClick = async () => {
    if (isEditing) {
      try {
        // Get existing product details
        const existingProduct = data?.products?.[0];
        const productVariant = existingProduct?.productVariants?.[0];

        if (!productVariant) {
          throw new Error('Product variant not found');
        }

        // Create updated variant maintaining existing fields
        const updatedVariant = {
          name: productVariant.name,
          sku: productVariant.sku,
          sortOrder: productVariant.sortOrder || 0,
          shortName: productVariant.name,
          shortDescription: productVariant.shortDescription || undefined,
          taxCategoryCode: productVariant.taxCategory?.code,
          hsnCode: productVariant.hsnCode || undefined,
          baseUom: productVariant.baseUom,
          packSize: productVariant.packSize,
          minOrderQty: productVariant.minOrderQty || 1,
          maxOrderQty: productVariant.maxOrderQty,
          qtyMultiplier: productVariant.qtyMultiplier,
          grossWeight: productVariant.grossWeight,
          netWeight: productVariant.netWeight,
          volume: productVariant.volume,
          warrentyInformation: productVariant.warrentyInformation || '',
          condition: productVariant.condition,
          facets: productVariant.facets || [],
          MRP: productVariant.MRP,
          PTR: productVariant.PTR || 0,
          price: productVariant.price,
          upcCode: productVariant.upcCode,
          stock: productVariant.stock || 0,
          ZINS: productVariant.ZINS || false,
          listPrice: productVariant.listPrice || 0,
          sales: productVariant.sales || 0,
          minRemShelfLife: productVariant.minRemShelfLife,
          expiryDate: productVariant.expiryDate || '',
          manufacturingDate: productVariant.manufacturingDate || '',
          bestBeforeOrAfter: productVariant.bestBeforeOrAfter,
          bestAfter: productVariant.bestAfter,
          quantity: Number(productVariant.quantity),
          id: productVariant.id,
          // Add the new image to existing images
          //  assets: [
          //    {
          //      fileName: file.file.name,
          //      mimeType: file.file.type,
          //      sequence: productVariant.assets.length + 1,
          //      type: 'IMAGE',
          //      subType:
          //        productVariant.assets.length === 0 ? 'featured' : 'gallery',
          //      isArchived: 0,
          //      isNewAsset: 1,
          //    },
          //  ],
        };
        // Create minimal update payload
        const updateBody = {
          parentSku: productVariant.sku,
          name: productVariant.name,
          id: productId,
          productVariants: [updatedVariant],
          productAttributes: [
            {
              baseUom: productVariant.baseUom,
              packSize: productVariant.packSize,
            },
          ],
          divisionCFACodes: selectedCFAs.map((cfa) => {
            return {
              divisionCode: data.divisionSummary[0].divisionCode,
              cfaCode: cfa.cfaCode,
              isActive: true,
              minOrderQty: cfa.minOrderQty || 1,
            };
          }),
          customFields: {},
        };

        // Update product
        await updateProduct({
          workspaceId: selectedPrincipal?.sellerId,
          body: updateBody,
        })
          .unwrap()
          .then(() => {
            fetchProductDetails();
            setIsEditing(false);
          })
          .catch((error) => {
            console.error('Failed to update CFAs:', error);
            setIsEditing(false);
          });
      } catch (error) {
        console.error('Failed to update CFAs:', error);
        setIsEditing(false);
        // alert('Failed to update CFAs');
      }
    } else {
      setIsEditing(true);
    }
  };

  const handleCfaSelect = (selectedCfaCode: string) => {
    const selectedCfa = cfaSearchAPIResponse?.data?.cfas?.find(
      (cfa) => cfa.fulfillmentLocationCode === selectedCfaCode
    );
    if (selectedCfa) {
      setSelectedCFAs([
        ...selectedCFAs,
        {
          cfaCode: selectedCfa.fulfillmentLocationCode,
          cfaId: selectedCfa.id,
          minOrderQty: 1,
          supplierName: selectedCfa.supplierName,
        },
      ]);
    }
    console.log(selectedCFAs, selectedCfa, 'selectedCfa');
  };

  const handleMoqUpdate = (moqValue: number, cfaCode: string) => {
    if (moqValue > 0) {
      setSelectedCFAs(
        selectedCFAs.map((cfa) =>
          cfa.cfaCode === cfaCode ? { ...cfa, minOrderQty: moqValue } : cfa
        )
      );
    }
  };

  const handleDeleteCfa = (cfaCode: string) => {
    setSelectedCFAs(selectedCFAs.filter((cfa) => cfa.cfaCode !== cfaCode));
  };

  const getCFAListActions = (cfa: any) => {
    return [
      {
        icon: SHARED_SVGS.EditPencilBlack,
        text: 'Edit',
        onClick: () => {},
        fontColor: 'black',
      },
      {
        icon: SVGS.RemoveIcon,
        text: 'Remove',
        onClick: () => {},
        fontColor: 'black',
      },
    ];
  };

  const columns = useReactTableCell(
    productCFATableConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const backGrounds = [
    colors.metallicSunburst.color,
    colors.hollyHock.color,
    colors.darkOliveGreen.color,
    colors.maroon.color,
    colors.queenBlue.color,
    colors.palmLeaf.color,
    colors.navyBlue.color,
    colors.mediumTeal.color,
    colors.gunmetalGray.color,
    colors.milkChocolate.color,
  ];

  const getRowCellDataMap = (data: CFA[]) => {
    console.log('data recevied : ', data);
    return data.map((cfa, index) => {
      const cfa_hash = hash(cfa?.cfaCode, backGrounds.length);
      return {
        cfaWithImage: (
          <div className="primary-font-regular product-cfa-tab-container">
            <div className="product-cfa-tab-container-info">
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  position: 'relative',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#F0F0F0',
                }}
                title={cfa?.name}
              >
                <div
                  style={{
                    width: '12.8px',
                    height: '12.8px',
                    borderRadius: '50%',
                    backgroundColor: backGrounds[cfa_hash],
                    position: 'absolute',
                    bottom: '14.4px',
                  }}
                />
                <div
                  style={{
                    width: '22.34px',
                    height: '22.34px',
                    borderRadius: '50%',
                    backgroundColor: backGrounds[cfa_hash],
                    position: 'absolute',
                    bottom: '-11.2px',
                  }}
                />
              </div>
              <div className="product-cfa-tab-container-info-details">
                <span className="primary-font-semibold">{cfa.name}</span>
                <span
                  className="primary-font-regular"
                  style={{
                    fontSize: '12px',
                    lineHeight: '16px',
                    color: '#8C8C8C',
                  }}
                >
                  {cfa.contact}
                </span>
              </div>
            </div>
            <div className="product-cfa-tab-container-divisions">
              <span className="product-cfa-tab-container-divisions-label">
                Division:{' '}
              </span>
              {cfa?.cfaDivisions &&
                cfa?.cfaDivisions?.map((cfaDivision) => (
                  <div className="product-cfa-tab-container-divisions-list">
                    {cfaDivision?.name}
                  </div>
                ))}
            </div>
          </div>
        ),
        moq: cfa?.moq,
        stock: cfa?.stock,
        action: (
          <div
            className="primary-font-regular"
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
              }}
            >
              <div
                ref={menuRef}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                  borderRadius: '2px',
                  backgroundColor:
                    kebabMenuIconHoveredIndex === index
                      ? '#ceeaf9'
                      : 'transparent',
                  cursor: 'pointer',
                }}
                onClick={handleKebabClick}
                onMouseEnter={() => {
                  setKebabMenuIconHoveredIndex(index);
                }}
                onMouseLeave={() => {
                  setKebabMenuIconHoveredIndex(null);
                }}
              >
                <CustomSvg
                  svg={SHARED_SVGS.KebabMenuComp}
                  colors={{
                    fill:
                      kebabMenuIconHoveredIndex === index
                        ? '#32A7E8'
                        : '#000000',
                  }}
                  width={20}
                  height={20}
                />
              </div>
              {menuPos && kebabMenuOpen && (
                <div
                  ref={menuListRef}
                  className="kebab-menu-list-ref"
                  style={{
                    display: 'flex',
                    position: 'fixed',
                    top: menuPos.y + 18,
                    right:
                      window.innerWidth -
                      (menuRef?.current?.getBoundingClientRect()?.right || 0),
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    background: '#FFFFFF',
                    borderRadius: '6px',
                    paddingBlock: '8px',
                    zIndex: '9999999',
                    gap: '4px',
                    boxShadow: '0px 0px 12px 0px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {getCFAListActions(cfa)?.map((action, index) => (
                    <React.Fragment key={index}>
                      {index > 0 && index < getCFAListActions(cfa)?.length && (
                        <div
                          style={{
                            display: 'flex',
                            width: '100%',
                            height: '1px',
                            background: '#F0F0F0',
                          }}
                        />
                      )}
                      <div
                        onMouseEnter={() => setHoveredItemIndex(index)}
                        onMouseLeave={() => setHoveredItemIndex(null)}
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          padding: '8px 16px',
                          boxSizing: 'border-box',
                          gap: '12px',
                          width: '100%',
                          cursor: 'pointer',
                          background:
                            hoveredItemIndex === index
                              ? '#EBF6FD'
                              : 'transparent',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          action.onClick();
                          setKebabMenuOpen(false);
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <img
                            src={action.icon}
                            width={20}
                            height={20}
                            alt="edit-icon"
                          />
                        </div>
                        <span
                          className="primary-font-regular"
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: action.fontColor,
                          }}
                        >
                          {action.text}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>
        ),
      };
    });
  };

  // useEffect(() => {
  //   function handleClickOutside(event: MouseEvent) {
  //     if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
  //       setKebabMenuOpen(false);
  //     }
  //   }
  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, []);

  useEffect(() => {
    console.log(
      'menuPos',
      menuPos,
      ' kebabMenuOpen : ',
      kebabMenuOpen,
      ' right : ',
      window.innerWidth - (menuRef?.current?.getBoundingClientRect()?.left || 0)
    );
  }, [menuPos, kebabMenuOpen]);

  return (
    <div className="cfas-tab">
      <div className="cfas-header">
        {selectedCFAs.length > 0 && (
          <p
            className="primary-font-regular"
            style={{ fontSize: '12x', lineHeight: '16px' }}
          >
            Below are CFAs assigned to this product.
          </p>
        )}
      </div>

      <div className="cfa-body">
        {isEditing && (
          <Autocomplete
            disablePortal
            id="cfa-select"
            options={
              cfaSearchAPIResponse?.isFetching
                ? [{ label: '', value: '' }]
                : cfaSearchAPIResponse?.data?.cfas?.map((cfa) => ({
                    label: cfa.supplierName,
                    value: cfa.fulfillmentLocationCode,
                  })) || []
            }
            onOpen={() => handleCfaSearch('')}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select CFA"
                inputProps={{
                  ...params.inputProps,
                  style: { fontSize: 13 },
                }}
                InputLabelProps={{
                  ...params.InputLabelProps,
                  style: { fontSize: 13 },
                }}
                InputProps={{
                  ...params.InputProps,
                  sx: { borderRadius: '10px' },
                }}
                onChange={(event) => handleCfaSearch(event.target.value)}
              />
            )}
            renderOption={(props, option) => (
              <div
                key={props.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '5px 10px',
                }}
              >
                <AvatarNameStatus
                  companyName={option.label}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  onClick={() => {}}
                  isHyperLink={false}
                  textStyle={{ fontSize: 13 }}
                />
                <div>
                  {selectedCFAs.some((cfa) => cfa.cfaCode === option.value) ? (
                    <span className="cfa-added-status">
                      <img src={SVGS.Approval} style={{ marginRight: 6 }} />
                      Added
                      {/* <Icon
                      name="delete"
                      type="antdesign"
                      size={14}
                      style={{ marginLeft: 6 }}
                      color="#FF4D4F"
                      onPress={() => handleDeleteCfa(option.value)}
                    /> */}
                    </span>
                  ) : (
                    <span
                      onClick={() => handleCfaSelect(option.value)}
                      className="cfa-add-button"
                      style={{ cursor: 'pointer' }}
                    >
                      + Add
                    </span>
                  )}
                </div>
              </div>
            )}
          />
        )}
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(cfas ?? [])}
          wrapperClassName="product-cfa-tab-data-table"
          tableContainerStyles={{
            borderRadius: '12px',
            borderBottomLeftRadius: '0px',
            borderBottomRightRadius: '0px',
            border: '1px solid #D9D9D9',
            background: '#FFFFFF',
            boxSizing: 'border-box',
          }}
          TableStyles={{
            '.product-cfa-tab-data-table .generic-table.table tr': {
              '&:hover': {
                background: '#ebf6fd !important',
              },
            },
          }}
        />
        {/* <div className="cfa-list"> */}
        {/* {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    /> */}
        {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
        {/* </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )} */}
        {/* </div> */}

        {data?.divisionSummary?.length > 0 && (
          <div className="cfa-body-footer">
            <span className="cfa-body-footer-quantity">
              {cfas?.length} CFAs Added
            </span>
            <button
              className="cfa-body-footer-add-cfa-button"
              onClick={handleButtonClick}
            >
              <CustomSvg
                svg={SHARED_SVGS.AddCFAComponent}
                width={20}
                height={20}
                colors={{ fill: '#32A7E8' }}
              />
              <span className="primary-font-semibold cfa-body-footer-add-cfa-button-text">
                Add CFA to Product
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CFAsTab;
