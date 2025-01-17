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
import { CompleteCustomerFormData } from '../../types';
import {
  AvatarNameStatus,
  taxOptions,
  uomOptions,
  SHARED_SVGS,
} from '@zonofi/shared';
import { ZoInputText, ZoDatePicker } from '@zonofi/zo-components';
import { ZoSelect, ZoButton } from '@zonofi/zo-components';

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
    fontFamily: 'Segoe-UI',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
  // '& .MuiInputBase-input::placeholder': {
  //   fontFamily: 'Segoe-UI',
  //   fontSize: '10px',
  // },
};

interface OtherDetailsProps {
  formData: CompleteCustomerFormData;
  setFormData: (data: CompleteCustomerFormData) => void;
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

  console.log(formData, 'formData');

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
    <div className="other-details-container">
      <div className="customer-form-header fixed">
        <div className="header-left">
          <button className="back-button" onClick={onBack}>
            <ChevronLeft size={18} />
          </button>
          <div className="header-content">
            <h2>Other details (Optional)</h2>
            <div className="breadcrumb">Hero Motors PVT LTD</div>
          </div>
        </div>
        <button
          className="close-button"
          onClick={onClose}
          style={{
            backgroundColor: '#d9d9d9',
            borderRadius: '50%',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>
      </div>

      <div className="form-content scrollable">
        <section className="organize-product" style={{ marginTop: '16px' }}>
          <h3>Segments/Routes</h3>
          <p className="section-description">
            Assign segments/routes to this Customer
          </p>

          <div className="form-field">
            <FormControl fullWidth>
            <div className="form-field" style={{marginBottom:20,}}>
              <ZoSelect
                title="Segments"
                value={formData.segments || 'Select'}
                options={taxOptions.map((option) => ({
                  value: option.value,
                  label: option.label,
                }))}
                placeholder="Select"
                onSelectValue={(value) =>
                  handleInputChange('segments', value)
                }
                required={false} // Set `true` if the field is required
                endAdornment={<CustomDropdownIcon />} // Optional: if you want a custom dropdown icon
               />
               </div>
               <div className="form-field" style={{marginBottom:20,}}>
               <ZoSelect
                title="Routes"
                value={formData.routes || 'Select'}
                options={taxOptions.map((option) => ({
                  value: option.value,
                  label: option.label,
                }))}
                placeholder="Select"
                onSelectValue={(value) =>
                  handleInputChange('routes', value)
                }
                required={false} // Set `true` if the field is required
                endAdornment={<CustomDropdownIcon />} // Optional: if you want a custom dropdown icon
               />
               </div>
            </FormControl>
          </div>
        </section>

        <section className="pricing-tax">
          <h3>Pricing and tax</h3>
          <p className="section-description">
            Provide the pricing details and tax information for your product.
          </p>

          <div className="form-row">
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
              {/* <ZoInputText
                title="MRP"
                placeholder="200"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'mrp',
                  value: formData.mrp || '',
                  onChange: (e) => handleInputChange('mrp', e.target.value),
                  type: 'number',
                }}
                required={false}
                startAdornment={<span>₹</span>} name={''} /> */}
            </div>

            <div className="form-field">
              {/* <label>Tax Category</label> */}
              <FormControl fullWidth>
                {/* <Select
                  value={formData.taxCategory || ''}
                  onChange={(e) =>
                    handleInputChange('taxCategory', e.target.value)
                  }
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
                            fontFamily: 'Segoe-UI',
                          }}
                        >
                          Select Tax Category
                        </span>
                      );
                    }
                    return (
                      taxOptions.find((option) => option.value === selected)
                        ?.label || ''
                    );
                  }}
                >
                  {taxOptions.map((option) => (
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
                      {option.label}
                    </MenuItem>
                  ))}
                </Select> */}
                {/* <ZoSelect
                  title="Tax Category"
                  value={formData.taxCategory || 'Select Tax Category'}
                  options={taxOptions.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                  placeholder="Select Tax Category"
                  onSelectValue={(value) => handleInputChange('taxCategory', value)}
                  required={false} // Set `true` if the field is required
                  endAdornment={<CustomDropdownIcon />} // Optional: if you want a custom dropdown icon
                // customInputStyle={{
                //   color: formData.taxCategory ? '#000' : 'rgba(0, 0, 0, 0.38)', // Black for selected value, gray for placeholder
                //   fontSize: '14px',
                //   paddingTop: '10px',
                //   paddingBottom: '10px',
                //   fontFamily: 'Segoe UI',
                // }}
                /> */}
              </FormControl>
            </div>
          </div>
        </section>

        <section className="base-unit">
          <h3>Base unit and pack size</h3>
          <p className="section-description">
            Specify the base unit of measure and packaging details for your
            product.
          </p>

          <div className="form-row ">
            <div className="form-field">
              {/* <label>Base UoM</label> */}
              <FormControl fullWidth>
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
                            fontFamily: 'Segoe-UI',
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
                {/* <ZoSelect
                  title="Base UoM"
                  value={formData.baseUom || 'Select UoM'}
                  options={uomOptions.map((option) => ({
                    value: option.value,
                    label: `${option.label} (${option.value})`,
                  }))}
                  placeholder="Select UoM"
                  onSelectValue={(value) => handleInputChange('baseUom', value)}
                  endAdornment={<CustomDropdownIcon />} // Custom dropdown icon
                  // customInputStyle={{
                  //   color: formData.baseUom ? '#000' : 'rgba(0, 0, 0, 0.38)', // Black for selected value, gray for placeholder
                  //   fontSize: '14px',
                  //   fontFamily: 'Segoe UI',
                  //   padding: '8px 16px',
                  // }}
                  singleSelect={true} // Ensure it's a single-select dropdown
                  required={false} // Optional: Set to true if it's required
                  disabled={false} // Optional: Disable the select if needed
                /> */}
              </FormControl>
              <Tooltip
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
              </Tooltip>
            </div>

            <div className="form-field">
              {/* <label>Pack Size</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="10"
                  value={formData.packSize || ''}
                  onChange={(e) =>
                    handleInputChange('packSize', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Pack Size"
                  placeholder="10"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'packSize',
                    value: formData.packSize || '',
                    onChange: (e) => handleInputChange('packSize', e.target.value),
                    type: 'number',
                  }}
                  required={false} name={''} />
                <Tooltip
                  title="Enter the Pack size, e.g., 6 bottles, 12 pcs, 500g pack, etc."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              {/* <label>Box Quantity</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="1"
                  value={formData.boxQty || ''}
                  onChange={(e) => handleInputChange('boxQty', e.target.value)}
                /> */}
                {/* <ZoInputText
                  title="Box Quantity"
                  placeholder="1"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'boxQty',
                    value: formData.boxQty || '',
                    onChange: (e) => handleInputChange('boxQty', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, can be changed if needed
                  name={''} />
                <Tooltip
                  title="Enter the Box Quantity, e.g., 10, 24, 50, etc."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>
          </div>
        </section>

        <section className="customer-attributes">
          <h3>Product attributes</h3>
          <p className="section-description">
            Provide the product attributes information for your product.
          </p>

          <div className="form-row">
            <div className="form-field">
              {/* <label>Sort Order</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="Ex: 1"
                  value={formData.sortOrder || ''}
                  onChange={(e) =>
                    handleInputChange('sortOrder', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Sort Order"
                  placeholder="Ex: 1"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'sortOrder',
                    value: formData.sortOrder || '',
                    onChange: (e) => handleInputChange('sortOrder', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, can be changed if needed
                  name={''} />

                <Tooltip
                  title="Specify the display order, e.g., 1 for top, 2 for second, etc."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>

            <div className="form-field">
              {/* <label>Remaining Shelf Life</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="Enter remaining shelf life"
                  value={formData.shelfLife || ''}
                  onChange={(e) =>
                    handleInputChange('shelfLife', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Remaining Shelf Life"
                  placeholder="Enter remaining shelf life"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'shelfLife',
                    value: formData.shelfLife || '',
                    onChange: (e) => handleInputChange('shelfLife', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, based on your requirements
                  name={''} /> */}

                {/* <button type="button" className="info-button">
                  i
                </button> */}
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              {/* <label>Max Order Qty</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="Enter Max Order Qty"
                  value={formData.maxOrderQty || ''}
                  onChange={(e) =>
                    handleInputChange('maxOrderQty', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Max Order Qty"
                  placeholder="Enter Max Order Qty"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'maxOrderQty',
                    value: formData.maxOrderQty || '',
                    onChange: (e) => handleInputChange('maxOrderQty', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, adjust based on requirements
                  name={''}
                />

                <Tooltip
                  title="Enter the maximum quantity that can be ordered, e.g., 100 units."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>

            <div className="form-field">
              {/* <label>Qty Multiplier</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="number"
                  placeholder="Ex: 10"
                  value={formData.qtyMultiplier || ''}
                  onChange={(e) =>
                    handleInputChange('qtyMultiplier', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Qty Multiplier"
                  placeholder="Ex: 10"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'qtyMultiplier',
                    value: formData.qtyMultiplier || '',
                    onChange: (e) => handleInputChange('qtyMultiplier', e.target.value),
                    type: 'number',
                  }}
                  required={false} // Optional, adjust based on requirements
                  name={''} /> */}

                {/* <button type="button" className="info-button">
                  i
                </button> */}
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              {/* <label>Product Expiry</label> */}
              <div className="input-wrapper zoinputIcon">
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
                  textFeildStyleProps={{ paddingRight: 28 }} /> */}
                {/* <ZoDatePicker
                  label={''}
                  title="Product Expiry"
                  placeholder="DD/MM/YYYY"
                  value={formData.expiryDate || ''}
                  onChange={(e) => handleInputChange('expiryDate', e.format('YYYY-MM-DD'))}
                  disablePast
                  dateFeildStyleProps={{ paddingRight: 28 }}
                  endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px')}
                  inputFieldProps={{ padding: '6px 8px' }}
                /> */}
              </div>
            </div>

            <div className="form-field">
              {/* <label>Conditions</label> */}
              <div className="input-wrapper zoinputIcon">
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

                {/* <button type="button" className="info-button">
                  i
                </button> */}
              </div>
            </div>
          </div>
        </section>

        <section className="shipping-size">
          <h3>Shipping and size</h3>
          <p className="section-description">
            Specify the shipping and size details for your product. product.
          </p>

          <div className="form-row">
            <div className="form-field">
              {/* <label>Gross Weight</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="text"
                  placeholder="Ex: 1.2 kg"
                  value={formData.grossWeight || ''}
                  onChange={(e) =>
                    handleInputChange('grossWeight', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Gross Weight"
                  placeholder="Ex: 1.2 kg"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'grossWeight',
                    value: formData.grossWeight || '',
                    onChange: (e) => handleInputChange('grossWeight', e.target.value),
                    type: 'text',
                  }}
                  required={false} // Optional, set to true if the field is mandatory
                  name={''}
                /> */}

                {/* <Tooltip
                  title="Enter the total weight including packaging, e.g., 1.2 kg."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>

            <div className="form-field">
              {/* <label>Net Weight</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="text"
                  placeholder="Ex: 1.0 kg"
                  value={formData.netWeight || ''}
                  onChange={(e) =>
                    handleInputChange('netWeight', e.target.value)
                  }
                /> */}
                {/* <ZoInputText
                  title="Net Weight"
                  placeholder="Ex: 1.0 kg"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'netWeight',
                    value: formData.netWeight || '',
                    onChange: (e) => handleInputChange('netWeight', e.target.value),
                    type: 'text',
                  }}
                  required={false} // Optional, set to true if the field is mandatory
                  name={''}
                /> */}
                {/* 
                <Tooltip
                  title="Enter the net weight of the product, e.g., 1.0 kg."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
            </div>
          </div>
          <div className="form-row" style={{ width: 'calc(50% - 1rem' }}>
            <div className="form-field">
              {/* <label>Volume</label> */}
              <div className="input-wrapper zoinputIcon">
                {/* <input
                  type="text"
                  placeholder="Ex: 500 ml"
                  value={formData.volume || ''}
                  onChange={(e) => handleInputChange('volume', e.target.value)}
                /> */}
                {/* <ZoInputText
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
                />

                <Tooltip
                  title="Enter the product volume, e.g., 500 ml, 1 cubic meter, etc."
                  arrow
                >
                  <button type="button" className="info-button">
                    i
                  </button>
                </Tooltip> */}
              </div>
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
          backgroundColor: 'white',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-around',
          zIndex: 100,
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
        <ZoButton className='font-semiBold'
          style={{ width: '40%', marginLeft: 24, }}
          label="Cancel"
          variant="secondaryDanger"
          size='medium'
          shape='squared'
          startIcon={<SHARED_SVGS.CloseCross width={12} height={12} />}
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

        <ZoButton className='font-semiBold'
          style={{ width: '40%', marginRight: 24, }}
          label="Add Product"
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
