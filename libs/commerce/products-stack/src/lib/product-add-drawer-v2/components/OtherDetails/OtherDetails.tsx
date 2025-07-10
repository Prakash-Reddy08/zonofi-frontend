import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowLeft, ChevronDown, ChevronLeft, Check } from 'lucide-react';
import {
  Select,
  MenuItem,
  ListSubheader,
  FormControl,
  InputLabel,
  Tooltip,
  SelectChangeEvent,
  Autocomplete,
  TextField,
  Chip,
  Paper,
  Checkbox,
  Box,
} from '@mui/material';
import {
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import './OtherDetails.scss';
import { CompleteProductFormData } from '../../types';
import {
  AvatarNameStatus,
  taxOptions,
  uomOptions,
  SHARED_SVGS,
} from '@zonofi/shared';
import { ZoInputText, ZoDatePicker } from '@zonofi/zo-components';
import { ZoSelect, ZoButton } from '@zonofi/zo-components';
import { ZoTooltip } from '@zonofi/zo-components';
import dayjs from 'dayjs';
import { width } from '@mui/system';
import { SVGS } from '@zonofi/commerce-design-system';

// Create a custom dropdown icon component
const CustomDropdownIcon = () => (
  <ChevronDown size={24} style={{ color: '#000000', marginRight: '6px' }} />
);

const getImageIcon = (src: string, marginRight?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginRight: marginRight || '8px', cursor: 'pointer' }}
    />
  );
};
// Common Select styles you can reuse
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
  // '& .MuiInputBase-input::placeholder': {
  //   fontFamily: 'Segoe-UI-VF',
  //   fontSize: '10px',
  // },
};

const ArrowIcon = ({ isOpen }: { isOpen: boolean }) => (
  <div
    onClick={(e) => e.stopPropagation()}
    style={{
      display: 'flex',
      alignItems: 'center',
      position: 'absolute',
      right: 0,
    }}
  >
    <img
      src={isOpen ? SHARED_SVGS.SelectArrowUp : SHARED_SVGS.SelectArrowDown}
      alt="Arrow Icon"
      style={{
        width: '16px',
        height: '16px',
        marginRight: '10px',
        transition: 'transform 0.3s ease',
        cursor: 'pointer',
        filter: isOpen
          ? 'invert(29%) sepia(10%) saturate(178%) hue-rotate(199deg) brightness(87%) contrast(88%)'
          : 'invert(29%) sepia(10%) saturate(178%) hue-rotate(199deg) brightness(87%) contrast(88%)',
      }}
    />
  </div>
);
interface OtherDetailsProps {
  formData: CompleteProductFormData;
  setFormData: (data: CompleteProductFormData) => void;
  onClose: () => void;
  isEdit: boolean;
  listDivisionAPIResponse: any;
  onBack: () => void;
  onContinue: () => void;
}

interface DivisionOption {
  name: string;
  code: string;
  data: Array<{
    name: string;
    code: string;
  }>;
}

interface Option {
  id: string;
  cfaCode: string;
}

export const OtherDetails: React.FC<OtherDetailsProps> = ({
  formData,
  setFormData,
  onClose,
  isEdit,
  listDivisionAPIResponse,
  onBack,
  onContinue,
}) => {
  // RTK Queries

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  // State
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    DivisionOption[]
  >([]);
  const [cfaSearchTerm, setCfaSearchTerm] = useState('');
  const [cfaOptions, setCfaOptions] = useState<Option[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isHeadDivisionDropdownOpen, setIsHeadDivisionDropdownOpen] =
    useState(false);
  const [isSelectCfaDropdownOpen, setIsSelectCfaDropdownOpen] = useState(false);

  // Selectors
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  // Load data on component mount instead of dropdown open
  useEffect(() => {
    // if (selectedPrincipal?.sellerId) {
    //   listHeadDivisionAPI(selectedPrincipal.sellerId);
    //   listDivisionAPI({
    //     workspaceId: selectedPrincipal.sellerId,
    //   });
    // }
  }, [selectedPrincipal?.sellerId]);

  // Remove the onOpenHeadDivisionDropdown handler since we're loading data on mount

  const extractHeadDivisionData = (data: any) => {
    const result: { name: string; code: string; data: any }[] = [];

    data.forEach((item: any) => {
      const existing = result.find(
        (entry) => entry.code === item.headDivision?.code
      );

      if (existing) {
        existing.data.push({ name: item?.name, code: item?.code });
      } else {
        result.push({
          name: item.headDivision?.name,
          code: item.headDivision?.code,
          data: [{ name: item?.name, code: item?.code }],
        });
      }
    });

    return result;
  };

  console.log(formData, 'formData formData formData');

  const isValidDecimal = (value: string): boolean => {
    // This regex allows for:
    // - Optional digits before decimal point
    // - Optional decimal point followed by up to 2 digits
    // - Accounts for commas being removed before testing
    const cleanValue = value.replace(/,/g, '');
    return /^(\d*)?(\.\d{0,2})?$/.test(cleanValue);
  };
  const [displayMrp, setDisplayMrp] = useState(formData.price || '');
  // Effects
  useEffect(() => {
    if (listDivisionAPIResponse?.isSuccess) {
      const extractData = extractHeadDivisionData(
        listDivisionAPIResponse.data.divisions
      );
      setHeadDivisionOptions(extractData);
    }
  }, [listDivisionAPIResponse]);

  const handleInputChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    if (formData.mrp !== displayMrp) {
      setDisplayMrp(formData.mrp || '');
    }
  }, [formData.mrp]);
  // Simplify division change handler
  const handleDivisionChange = (event: SelectChangeEvent<unknown>) => {
    const value = event.target.value as string;
    handleInputChange('division', value);
  };

  // Add CFA handlers
  const onOpenCFADropdown = () => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: cfaSearchTerm,
    });
  };

  const onSelectCfa = (selectedCfaId: string) => {
    const selectedCfa = cfaSearchAPIResponse?.data?.cfas?.find(
      (cfa) => cfa?.fulfillmentLocationCode === selectedCfaId
    );
    if (selectedCfa) {
      setFormData({
        ...formData,
        cfas: [
          ...(formData.cfas || []),
          {
            ...selectedCfa,
            minOrderQty: 1,
            cfaCode: selectedCfa.fulfillmentLocationCode || '',
          },
        ],
      });
    }
  };

  const onUpdateMOQ = (moqValue: number, selectedCfaId: string) => {
    if (formData.cfas && moqValue > 0) {
      setFormData({
        ...formData,
        cfas: formData.cfas.map((item) => {
          if (item?.id === selectedCfaId) {
            return { ...item, minOrderQty: moqValue };
          }
          return item;
        }),
      });
    }
  };

  const onDeleteCfa = (id: string) => {
    if (formData.cfas) {
      setFormData({
        ...formData,
        cfas: formData.cfas.filter((cfa) => cfa?.id !== id),
      });
    }
  };

  // Add search handler
  const handleCfaSearch = (searchValue: string) => {
    setCfaSearchTerm(searchValue);
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchValue,
    });
  };

  React.useEffect(() => {
    onOpenCFADropdown();
  }, []);

  // Add debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (selectedPrincipal?.sellerId) {
        cfaSearchAPI({
          workspaceId: selectedPrincipal.sellerId,
          searchKey: cfaSearchTerm,
        });
      }
    }, 300); // 300ms delay

    return () => clearTimeout(timer);
  }, [cfaSearchTerm, selectedPrincipal?.sellerId]);

  const handleChipDelete = (cfaCode: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const updatedCfas =
      formData.cfas?.filter((item) => item.cfaCode !== cfaCode) || [];
    setFormData({
      ...formData,
      cfas: updatedCfas,
    });
  };

  return (
    <div className="products-other-details-container tour-product-add-drawer tour-product-edit-drawer">
      <div className="product-form-header fixed">
        <div className="header-left">
          <div className="back-button" onClick={onBack}>
            <SVGS.LeftArrowComp width={20} height={20} />
          </div>
          <div className="header-content">
            <h2>Other details</h2>
            <div className="breadcrumb primary-font-regular">
              {/* <button className="back-button-addNewProduct" onClick={onBack}>
                {isEdit ? 'Edit product' : 'Add new product'}
              </button>{' '}
              / Product list */}
              {formData.title}
            </div>
          </div>
        </div>
        <Tooltip title="Close" arrow>
          <div
            className="product-details-header-right-close-icon tour-product-drawer-close-icon"
            onClick={() => {
              onClose();
            }}
          >
            <SHARED_SVGS.CloseIconNewComp className="product-details-header-close-icon icon-button" />
          </div>
        </Tooltip>
      </div>

      <div className="product-form-content scrollable">
        <section
          className="organize-product primary-font-regular"
          style={{ marginTop: '16px' }}
        >
          <div className="organize-product-header">
            <span
              style={{ fontSize: '16px', lineHeight: '22px', color: 'black' }}
              className="primary-font-semibold"
            >
              Organize product
            </span>
            <span
              className="primary-font-regular"
              style={{ fontSize: '12px', lineHeight: '16px', color: '#8C8C8C' }}
            >
              Below are details to classify a product by HSN, UPC, category,
              division, and CFA assignment.
            </span>
          </div>
          {/* <p className="products-section-description">
            Below are CFAs assigned to this product.
          </p> */}

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>HSN</label>
              <div
                className="input-wrapper"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <input
                  type="text"
                  value={formData.hsn}
                  onChange={(e) => handleInputChange('hsn', e.target.value)}
                  placeholder="Ex: 27285607"
                  maxLength={8}
                  style={{
                    //@ts-ignore
                    '&::placeholder': {
                      fontFamily: 'Segoe-UI-VF',
                      fontSize: '14px',
                    },
                  }}
                />
                <span className="character-count">
                  {formData.hsn?.length || 0}/8
                </span>
              </div> */}

              <ZoInputText
                title="HSN"
                placeholder="Ex: 27285607"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'hsn',
                  value: formData.hsn,
                  onChange: (e) => handleInputChange('hsn', e.target.value),
                  maxLength: 8,
                }}
                required={false}
                endAdornment={
                  <span className="character-count primary-font-regular">
                    {formData.hsn?.length || 0}/8
                  </span>
                }
                name={''}
              />
            </div>

            <div className="form-field">
              {/* <label>UPC</label>
              <div
                className="input-wrapper"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <input
                  type="text"
                  value={formData.upc}
                  onChange={(e) => handleInputChange('upc', e.target.value)}
                  placeholder="Ex: 04637333"
                  maxLength={8}
                />
                <span className="character-count">
                  {formData.upc?.length || 0}/8
                </span>
              </div> */}
              <ZoInputText
                title="UPC"
                placeholder="Ex: 04637333"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'upc',
                  value: formData.upc,
                  onChange: (e) => handleInputChange('upc', e.target.value),
                  maxLength: 8,
                }}
                required={false}
                endAdornment={
                  <span className="character-count primary-font-regular">
                    {formData.upc?.length || 0}/8
                  </span>
                }
                name={''}
              />
            </div>
          </div>

          <div className="product-form-row one-column">
            <div className="zo-select-container product-select-field">
              <span
                className="primary-font-regular"
                style={{
                  fontSize: '14px',
                  color: isHeadDivisionDropdownOpen ? '#32a7e8' : '#000000',
                }}
              >
                Head Division and Division
              </span>
              <Select
                value={formData.division || ''}
                onChange={(e) => handleDivisionChange(e)}
                IconComponent={() => (
                  <ArrowIcon isOpen={isHeadDivisionDropdownOpen} />
                )}
                sx={{
                  '& .MuiSelect-select': {
                    color: '#bfbfbf',
                    fontSize: '16px',
                    padding: '10px',
                    paddingRight: '0px',
                    zIndex: 99,
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#32a7e8',
                  },
                  borderRadius: '6px',
                }}
                className="custom-select font-regular"
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return (
                      <span
                        className="seller-font-regular primary-font-regular"
                        style={{ color: '#bfbfbf' }}
                      >
                        Select Head Division and Division
                      </span>
                    );
                  }
                  const selectedValue = String(selected);
                  const selectedDivision = headDivisionOptions
                    .flatMap((hd) =>
                      hd.data.map((d) => ({
                        ...d,
                        headDivisionName: hd.name,
                      }))
                    )
                    .find((d) => d.code === selectedValue);

                  return (
                    <div
                      className="seller-font-regular primary-font-regular"
                      style={{ color: '#000' }}
                    >
                      {selectedDivision
                        ? `${
                            selectedDivision.headDivisionName
                              ? selectedDivision.headDivisionName + ' / '
                              : ''
                          }${selectedDivision.name}`
                        : ''}
                    </div>
                  );
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 400,
                    },
                  },
                }}
                onOpen={() => setIsHeadDivisionDropdownOpen(true)}
                onClose={() => setIsHeadDivisionDropdownOpen(false)}
              >
                {headDivisionOptions.map((headDiv, index) => [
                  <ListSubheader
                    key={`header-${headDiv.code}`}
                    disableSticky
                    sx={{ padding: '0px' }}
                    style={{
                      fontWeight: 'bold',
                      fontSize: '12px',
                      color: '#414854',
                      lineHeight: '20px',
                      padding: '0px 16px',
                      textTransform: 'uppercase',
                      fontFamily: 'Segoe-UI-VF',
                    }}
                  >
                    {headDiv.name}
                  </ListSubheader>,
                  ...(headDiv.data?.map((subDiv) => (
                    <MenuItem
                      className="divisionMenuItem"
                      key={subDiv.code}
                      value={subDiv.code}
                      sx={{
                        '& .option-container': {
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          boxSizing: 'border-box',
                          fontFamily: 'Segoe-UI-VF',
                        },
                        '&.Mui-selected': { backgroundColor: '#ebf6fd' },
                        '&:hover': {
                          backgroundColor: '#ebf6fd', // Replace with your desired hover color
                        },
                      }}
                    >
                      {subDiv.name}
                    </MenuItem>
                  )) || []),
                  headDivisionOptions.length - 1 !== index && (
                    <div
                      key={`divider-${headDiv.code}`}
                      className="head-divison-divider"
                    />
                  ),
                ])}
              </Select>
            </div>
          </div>

          <div className="product-form-row one-column">
            {formData.division && (
              <div className="zo-select-container product-select-field">
                <span
                  className="primary-font-regular"
                  style={{
                    fontSize: '14px',
                    color: isSelectCfaDropdownOpen ? '#32a7e8' : '#000000',
                  }}
                >
                  Select CFAs
                  <span style={{ color: '#DD360C', marginLeft: '2px' }}>*</span>
                </span>
                <FormControl
                  fullWidth
                  error={
                    formData.division &&
                    (!formData.cfas || formData.cfas.length === 0)
                  }
                >
                  <Select
                    multiple
                    value={formData.cfas?.map((cfa) => cfa.cfaCode) || []}
                    onChange={(event) => {
                      event.stopPropagation();
                      const selectedIds = event.target.value as string[];
                      const selectedCfas = cfaSearchAPIResponse?.data?.cfas
                        ?.filter((cfa) =>
                          selectedIds.includes(cfa.fulfillmentLocationCode)
                        )
                        .map((cfa) => ({
                          ...cfa,
                          minOrderQty: 1,
                          cfaCode: cfa.fulfillmentLocationCode || '',
                        }));
                      console.log(selectedCfas, 'selectedCfas');
                      selectedCfas &&
                        setFormData({
                          ...formData,
                          cfas: selectedCfas || [],
                        });
                    }}
                    IconComponent={() => (
                      <ArrowIcon isOpen={isSelectCfaDropdownOpen} />
                    )}
                    sx={{
                      '& .MuiSelect-select': {
                        color: '#bfbfbf',
                        fontSize: '16px',
                        padding: '10px',
                        paddingRight: '0px',
                        zIndex: 99,
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#32a7e8',
                      },
                      borderRadius: '6px',
                    }}
                    className="custom-select font-regular"
                    renderValue={(selected) => (
                      <Box
                        sx={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}
                      >
                        {formData.cfas?.map((cfa) => (
                          <Chip
                            key={cfa.id}
                            label={cfa.supplierName}
                            size="small"
                            className="seller-font-regular primary-font-regular"
                            onMouseDown={(e) => e.stopPropagation()}
                            deleteIcon={
                              <X
                                size={16}
                                onMouseDown={(e) =>
                                  handleChipDelete(cfa.cfaCode, e)
                                }
                              />
                            }
                            onDelete={() => {}} // Empty handler to show delete icon
                            style={{
                              margin: '2px',
                              fontFamily: 'Segoe-UI-VF',
                              fontSize: '14px',
                            }}
                          />
                        ))}
                      </Box>
                    )}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          maxHeight: 400,
                        },
                      },
                    }}
                    onOpen={() => setIsSelectCfaDropdownOpen(true)}
                    onClose={() => setIsSelectCfaDropdownOpen(false)}
                  >
                    <MenuItem
                      disableRipple
                      style={{
                        padding: '8px 16px',
                        position: 'sticky',
                        top: 0,
                        backgroundColor: 'white',
                        zIndex: 1,
                      }}
                      sx={{
                        '& .option-container': {
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          boxSizing: 'border-box',
                          fontFamily: 'Segoe-UI-VF',
                        },
                        '&.Mui-selected': { backgroundColor: '#ebf6fd' },
                        '&:hover': {
                          backgroundColor: '#ebf6fd',
                        },
                      }}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <TextField
                        size="small"
                        placeholder="Search CFAs..."
                        className="primary-font-regular seller-font-regular"
                        value={cfaSearchTerm}
                        onChange={(e) => handleCfaSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        fullWidth
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: '#f9fafb',
                          },
                          '& .MuiOutlinedInput-input': {
                            fontFamily: 'Segoe-UI-VF',
                            fontSize: '14px',
                          },
                        }}
                        style={{ fontSize: '14px', fontFamily: 'Segoe-UI-VF' }}
                      />
                    </MenuItem>
                    {cfaSearchAPIResponse.isLoading && (
                      <MenuItem
                        disabled
                        style={{ justifyContent: 'center' }}
                        sx={{
                          '& .option-container': {
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            boxSizing: 'border-box',
                            fontFamily: 'Segoe-UI-VF',
                          },
                          '&.Mui-selected': { backgroundColor: '#ebf6fd' },
                          '&:hover': {
                            backgroundColor: '#ebf6fd',
                          },
                        }}
                      >
                        Loading...
                      </MenuItem>
                    )}
                    {cfaSearchAPIResponse?.data?.cfas?.map((cfa) => (
                      <MenuItem
                        key={cfa.id}
                        value={cfa.fulfillmentLocationCode}
                        style={{
                          fontSize: '14px',
                          color: '#414854',
                          textTransform: 'capitalize',
                          padding: '8px 16px',
                        }}
                        sx={{
                          '& .option-container': {
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            boxSizing: 'border-box',
                            fontFamily: 'Segoe-UI-VF',
                          },
                          '&.Mui-selected': { backgroundColor: '#ebf6fd' },
                          '&:hover': {
                            backgroundColor: '#ebf6fd',
                          },
                        }}
                      >
                        <Checkbox
                          checked={formData.cfas?.some(
                            (selected) =>
                              selected.cfaCode === cfa.fulfillmentLocationCode
                          )}
                          style={{ padding: '4px' }}
                        />
                        {cfa.supplierName}
                      </MenuItem>
                    ))}
                    {!cfaSearchAPIResponse.isLoading &&
                      cfaSearchAPIResponse?.data?.cfas?.length === 0 && (
                        <MenuItem
                          disabled
                          style={{ justifyContent: 'center' }}
                          sx={{
                            '& .option-container': {
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '12px',
                              boxSizing: 'border-box',
                              fontFamily: 'Segoe-UI-VF',
                            },
                            '&.Mui-selected': { backgroundColor: '#ebf6fd' },
                            '&:hover': {
                              backgroundColor: '#ebf6fd',
                            },
                          }}
                        >
                          No CFAs found
                        </MenuItem>
                      )}
                  </Select>
                  {formData.division &&
                    (!formData.cfas || formData.cfas.length === 0) && (
                      <div
                        style={{
                          color: '#DD360C',
                          fontSize: '12px',
                          marginTop: '4px',
                          fontFamily: 'Segoe-UI-VF',
                        }}
                      >
                        Please select at least one CFA
                      </div>
                    )}
                </FormControl>
              </div>
            )}
          </div>
          {/* {formData.cfas && formData.cfas.length > 0 && (
            <div className="moq-inputs" style={{ marginTop: '10px' }}>
              {formData.cfas.map((cfa) => (
                <div key={cfa.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px',
                  marginBottom: '8px' 
                }}>
                  <span style={{ flex: 1 }}>{cfa.supplierName}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <label style={{ fontSize: '14px' }}>MOQ:</label>
                    <input
                      type="number"
                      value={cfa.minOrderQty}
                      onChange={(e) => onUpdateMOQ(Number(e.target.value), cfa.id)}
                      min="1"
                      style={{
                        width: '80px',
                        height: '32px',
                        padding: '4px 8px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '4px'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )} */}
        </section>

        <section className="pricing-tax primary-font-regular">
          <div className="pricing-tax-header">
            <h3>Pricing and tax</h3>
            <p className="products-section-description">
              Provide the pricing details and tax information for your product.
            </p>
          </div>

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>MRP</label>
              <div className="input-wrapper" style={{ position: 'relative' }}>
                <span className="input-prefix">₹</span>
                <input
                  type="number"
                  placeholder="200"
                  className="with-prefix"
                  value={formData.mrp || ''}
                  onChange={(e) => handleInputChange('mrp', e.target.value)}
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              </div> */}
              <ZoInputText
                title="MRP"
                placeholder="Ex: 200"
                onFocus={() => setIsFocused(true)}
                onBlur={() => {}}
                inputFieldProps={{
                  name: 'mrp',
                  value: displayMrp || '',
                  onChange: (e) => {
                    if (isValidDecimal(e.target.value)) {
                      setDisplayMrp(e.target.value);
                      handleInputChange('mrp', e.target.value);
                    }
                  },
                  type: 'number',
                }}
                required={false}
                startAdornment={<SVGS.RupeeComp width={20} height={20} />}
                name={''}
              />
            </div>

            <div className="form-field">
              <ZoSelect
                title="Tax Category"
                value={formData?.taxCategory || 'Select Tax Category'}
                options={taxOptions?.map((option) => ({
                  value: option?.value,
                  label: option?.label,
                }))}
                customZoContainerStyle={{
                  width: '100%',
                }}
                placeholder="Select Tax Category"
                onSelectValue={(value) =>
                  handleInputChange('taxCategory', value)
                }
                renderValue={(val) => {
                  const foundLabel = taxOptions.find(
                    (option) => option.value === val
                  )?.label;
                  return (
                    <div className="primary-font-regular">
                      {foundLabel || val}
                    </div>
                  );
                }}
                required={false} // Set `true` if the field is required
              />
            </div>
          </div>
        </section>

        <section className="base-unit primary-font-regular">
          <div className="base-unit-header">
            <h3>Base unit and pack size</h3>
            <p className="products-section-description">
              Specify the base unit of measure and packaging details for your
              product.
            </p>
          </div>

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>Base UoM</label> */}
              {/* <Select
                  value={formData.baseUom || ''}
                  onChange={(e) => handleInputChange('baseUom', e.target.value)}
                  IconComponent={CustomDropdownIcon}
                  sx={commonSelectStyles}
                  displayEmpty
                  renderValue={(selected) => {
                    if (!selected) {
                      return (
                        <span
                          style={{
                            color: 'rgba(0, 0, 0, 0.38)',
                            fontSize: '14px',
                            fontFamily: 'Segoe-UI-VF',
                          }}
                        >
                          Select UoM
                        </span>
                      );
                    }
                    const selectedOption = uomOptions.find(
                      (opt) => opt.value === selected
                    );
                    return `${selectedOption?.label} (${selectedOption?.value})`;
                  }}
                >
                  {uomOptions.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      style={{
                        fontSize: '14px',
                        color: '#414854',
                        textTransform: 'capitalize',
                        padding: '8px 16px',
                      }}
                    >
                      {option.label} ({option.value})
                    </MenuItem>
                  ))}
                </Select> */}
              <ZoSelect
                title="Base UoM"
                value={formData.baseUom || 'Select UoM'}
                options={uomOptions.map((option) => ({
                  value: option.value,
                  label: `${option.label} (${option.value})`,
                }))}
                placeholder="Select UoM"
                onSelectValue={(value) => handleInputChange('baseUom', value)}
              />
              {/* <Tooltip
                title="Select the unit of measure for your product"
                arrow
              >
                <button
                  type="button"
                  className="info-button"
                  style={{ position: 'absolute', right: '-40px', top: '30px' }}
                >
                  i
                </button>
              </Tooltip> */}
            </div>
            <div className="form-field">
              {/* <label>Pack Size</label> */}{' '}
              {/* <input
                  type="number"
                  placeholder="10"
                  value={formData.packSize || ''}
                  onChange={(e) =>
                    handleInputChange('packSize', e.target.value)
                  }
                /> */}
              <ZoInputText
                title="Pack Size"
                placeholder="Ex: 10"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'packSize',
                  value: formData.packSize || '',
                  onChange: (e) =>
                    handleInputChange('packSize', e.target.value),
                  type: 'number',
                }}
                required={false}
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Number of units in a single pack. Helps define how the product is sold or dispatched"
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>
          </div>
          <div className="product-form-row two-columns">
            <div className="form-field">
              <ZoSelect
                title="Weight UoM"
                value={formData.weightUOM || 'Select UoM'}
                options={uomOptions.map((option) => ({
                  value: option.value,
                  label: `${option.label} (${option.value})`,
                }))}
                placeholder="Select UoM"
                onSelectValue={(value) => handleInputChange('weightUOM', value)}
              />
            </div>
            <div className="form-field">
              <ZoSelect
                title="Additional UoM"
                value={formData.additionalUOM || 'Select UoM'}
                options={uomOptions.map((option) => ({
                  value: option.value,
                  label: `${option.label} (${option.value})`,
                }))}
                placeholder="Select UoM"
                onSelectValue={(value) =>
                  handleInputChange('additionalUOM', value)
                }
              />
            </div>
          </div>
          <div className="product-form-row one-column">
            <div className="form-field">
              {/* <label>Box Quantity</label> */}
              {/* <input
                  type="number"
                  placeholder="1"
                  value={formData.boxQty || ''}
                  onChange={(e) => handleInputChange('boxQty', e.target.value)}
                /> */}
              <ZoInputText
                title="Box Quantity"
                placeholder="Ex: 1"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'boxQty',
                  value: formData.boxQty || '',
                  onChange: (e) => handleInputChange('boxQty', e.target.value),
                  type: 'number',
                }}
                required={false} // Optional, can be changed if needed
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Enter the Box Quantity, e.g., 10, 24, 50, etc."
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>
          </div>
        </section>

        <section className="product-attributes primary-font-regular">
          <div className="product-attributes-head">
            <h3>Product attributes</h3>
            <p className="products-section-description">
              Provide the product attributes information for your product.
            </p>
          </div>

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>Sort Order</label> */}
              <ZoInputText
                title="Sort Order"
                placeholder="Ex: 1"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'sortOrder',
                  value: formData.sortOrder || '',
                  onChange: (e) => {
                    if (parseFloat(e.target.value) < 0) return;
                    handleInputChange('sortOrder', e.target.value);
                  },
                  type: 'number',
                }}
                required={false} // Optional, can be changed if needed
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Specify the display order, e.g., 1 for top, 2 for second, etc."
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>

            {/* <div className="form-field">
              <label>Remaining Shelf Life</label>
              <div className="input-wrapper zoinputIcon">
                <input
                  type="number"
                  placeholder="Enter remaining shelf life"
                  value={formData.shelfLife || ''}
                  onChange={(e) =>
                    handleInputChange('shelfLife', e.target.value)
                  }
                />
                <span className="primary-font-regular">
                  Remaining Shelf Life
                </span>
                <ZoInputText
                  placeholder="Enter remaining shelf life"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'shelfLife',
                    value: formData.shelfLife || '',
                    onChange: (e) =>
                      handleInputChange('shelfLife', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, based on your requirements
                  name={''}
                />

                 <button type="button" className="info-button">
                  i
                </button> 
              </div>
            </div> */}
            <div className="form-field">
              {/* <label>Max Order Qty</label> */}
              <ZoInputText
                title="Max Order Qty"
                placeholder="Enter Max Order Qty"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'maxOrderQty',
                  value: formData.maxOrderQty || '',
                  onChange: (e) => {
                    if (parseFloat(e.target.value) < 0) return;
                    handleInputChange('maxOrderQty', e.target.value);
                  },
                  type: 'number',
                }}
                required={false} // Optional, adjust based on requirements
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Enter the maximum quantity that can be ordered, e.g., 100 units."
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>
          </div>

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>Qty Multiplier</label> */}
              <ZoInputText
                title="Qty Multiplier"
                placeholder="Ex: 10"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'qtyMultiplier',
                  value: formData.qtyMultiplier || '',
                  onChange: (e) => {
                    if (parseFloat(e.target.value) < 0) return;
                    handleInputChange('qtyMultiplier', e.target.value);
                  },
                  type: 'number',
                }}
                required={false} // Optional, adjust based on requirements
                name={''}
              />
            </div>
            <div className="form-field">
              {/* <label>Conditions</label> */}

              {/* <input
                  type="text"
                  placeholder="Enter few conditions"
                  value={formData.conditions || ''}
                  onChange={(e) =>
                    handleInputChange('conditions', e.target.value)
                  }
                /> */}
              {/* <ZoInputText
                  title="Conditions"
                  placeholder="Enter few conditions"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'conditions',
                    value: formData.conditions || '',
                    onChange: (e) => handleInputChange('conditions', e.target.value),
                    type: 'text',
                  }}
                  required={false} // Adjust based on requirements
                  name={''}
                /> */}
              <ZoSelect
                title="Conditions"
                placeholder="Select a Condition"
                options={[
                  { value: 'New', label: 'New' },
                  { value: 'Old', label: 'Old' },
                ]}
                value={formData.conditions || 'Select a Condition'}
                onSelectValue={(selectedValue) =>
                  handleInputChange('conditions', selectedValue)
                }
                required={false} // Adjust based on requirements
              />
            </div>
          </div>

          {/* <div className="product-form-row two-columns"> */}
          {/* <div className="form-field"> */}
          {/* <label>Product Expiry</label> */}
          {/* <div className="input-wrapper zoinputIcon"> */}
          {/* <input
                  type="date"
                  value={formData.expiryDate || ''}
                  onChange={(e) =>
                    handleInputChange('expiryDate', e.target.value)
                  }
                  min={new Date().toISOString().split('T')[0]}
                /> */}
          {/* <ZoInputText
                  title="Product Expiry"
                  placeholder="Select a date"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'expiryDate',
                    value: formData.expiryDate || '',
                    onChange: (e) => handleInputChange('expiryDate', e.target.value),
                    type: 'date',
                    min: new Date().toISOString().split('T')[0],
                    style: { textTransform: 'uppercase' },
                  }}
                  required={false}
                  name={''}
                  textFeildStyleProps={{ paddingRight: 28, }} />

                <Tooltip title="Select the product expiry date" arrow>
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
          {/* <span className="primary-font-regular">Product Expiry</span>
                <ZoDatePicker
                  label=""
                  placeholder="DD-MM-YYYY"
                  value={
                    formData.expiryDate ? dayjs(formData.expiryDate) : null
                  }
                  onChange={(e) => {
                    const formattedDate = e ? e.format('YYYY-MM-DD') : '';
                    handleInputChange('expiryDate', formattedDate);
                  }}
                  disablePast
                  dateFeildStyleProps={{ paddingRight: 28 }}
                  endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px')}
                  inputFieldProps={{ padding: '6px 8px' }}
                /> */}
          {/* </div> */}
          {/* </div> */}
          {/* </div> */}
        </section>

        <section className="shipping-size primary-font-regular">
          <div className="shipping-size-header">
            <h3>Shipping and size</h3>
            <p className="products-section-description">
              Specify the shipping and size details for your product. product.
            </p>
          </div>

          <div className="product-form-row two-columns">
            <div className="form-field">
              {/* <label>Gross Weight</label> */}
              <ZoInputText
                title="Gross Weight"
                placeholder="Ex: 1.2 kg"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'grossWeight',
                  value: formData.grossWeight || '',
                  onChange: (e) =>
                    handleInputChange('grossWeight', e.target.value),
                  type: 'text',
                }}
                required={false} // Optional, set to true if the field is mandatory
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Enter the total weight including packaging, e.g., 1.2 kg."
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>

            <div className="form-field">
              <ZoInputText
                title="Net Weight"
                placeholder="Ex: 1.0 kg"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'netWeight',
                  value: formData.netWeight || '',
                  onChange: (e) =>
                    handleInputChange('netWeight', e.target.value),
                  type: 'text',
                }}
                required={false} // Optional, set to true if the field is mandatory
                name={''}
                endAdornment={
                  <ZoTooltip
                    title="Enter the net weight of the product, e.g., 1.0 kg."
                    arrowDirection="bottom"
                    buttonText="i"
                    theme="dark"
                    buttonStyle={{
                      position: 'static',
                    }}
                  />
                }
              />
            </div>
          </div>
          <div className="product-form-row one-column">
            <div className="form-field">
              <ZoInputText
                title="Volume"
                placeholder="Ex: 500 ml"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'volume',
                  value: formData.volume || '',
                  onChange: (e) => handleInputChange('volume', e.target.value),
                  type: 'text',
                }}
                required={false} // Optional, set to true if the field is mandatory
                name={''}
                endAdornment={
                  <div
                    className=""
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <ZoTooltip
                      title="Enter the product volume, e.g., 500 ml, 1 cubic meter, etc."
                      arrowDirection="bottom"
                      buttonText="i"
                      theme="dark"
                      buttonStyle={{
                        position: 'static',
                      }}
                    />
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {/* Add extra space at bottom for footer visibility */}
        <div style={{ height: '100px' }} />
      </div>

      {/* Add form actions footer */}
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
          zIndex: 100,
          backgroundColor: '#132c45',
        }}
      >
        {/* <button
          style={{ width: '40%', display: 'flex', justifyContent: 'center' }}
          type="button"
          className="cancel-button"
          onClick={onClose}
        >
          <X size={18} color="#DD360C" />
          Cancel
        </button>
        */}
        <ZoButton
          className="primary-font-semibold"
          style={{ width: '40%', marginLeft: 24 }}
          label="Cancel"
          variant="secondaryDanger"
          size="medium"
          shape="squared"
          startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
          // endIcon={<ArrowForwardIcon />}
          onClick={onClose}
        />
        {/* <button
          style={{ width: '40%', display: 'flex', justifyContent: 'center' }}
          type="submit"
          className="submit-button"
          onClick={onContinue}
        >
          <Check size={18} />
          {isEdit ? 'Continue' : 'Add Product'}
        </button> */}

        <ZoButton
          className="font-semiBold"
          style={{ width: '40%', marginRight: 24 }}
          label={isEdit ? 'Update Product' : 'Add Product'}
          variant="primary"
          size="medium"
          shape="squared"
          startIcon={<Check size={20} />}
          // isLoading={isLoading}
          // disabled={isLoading || isLoadingProduct}
          onClick={onContinue}
        />
      </div>
    </div>
  );
};
