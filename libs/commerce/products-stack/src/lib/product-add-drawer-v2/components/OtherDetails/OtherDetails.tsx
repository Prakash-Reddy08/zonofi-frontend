import React, { useState, useEffect } from 'react';
import { X, ArrowLeft } from 'lucide-react';
import {
  Select,
  MenuItem,
  ListSubheader,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  useAppSelector,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import './OtherDetails.scss';
import { CompleteProductFormData } from '../../types';

interface OtherDetailsProps {
  formData: CompleteProductFormData;
  setFormData: (data: CompleteProductFormData) => void;
  onClose: () => void;
}

export const OtherDetails: React.FC<OtherDetailsProps> = ({
  formData,
  setFormData,
  onClose,
}) => {
  // RTK Queries
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  // State
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    Array<{
      name: string;
      code: string;
      data: Array<{
        name: string;
        code: string;
      }>;
    }>
  >([]);
  const [selectedDivision, setSelectedDivision] = useState('');

  // Selectors
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  // Load data on component mount instead of dropdown open
  useEffect(() => {
    if (selectedPrincipal?.sellerId) {
      listHeadDivisionAPI(selectedPrincipal.sellerId);
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
      });
    }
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

  const handleDropdownChange = (
    name: string,
    value: { value: string; label: string }
  ) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <>
      <div className="product-form-header">
        <div className="header-left">
          <button className="back-button" onClick={onClose}>
            <ArrowLeft size={18} />
          </button>
          <div className="header-content">
            <h2>Other details</h2>
            <div className="breadcrumb">Add new product / Product list</div>
          </div>
        </div>
        <button className="close-button" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="form-content">
        <section className="organize-product">
          <h3>Organize product</h3>
          <p className="section-description">
            Below are CFAs assigned to this product.
          </p>

          <div className="form-row">
            <div className="form-field">
              <label>HSN</label>
              <input
                type="text"
                value={formData.hsn}
                onChange={(e) => handleInputChange('hsn', e.target.value)}
                placeholder="Ex: 27285607"
                maxLength={8}
              />
            </div>

            <div className="form-field">
              <label>UPC</label>
              <input
                type="text"
                value={formData.upc}
                onChange={(e) => handleInputChange('upc', e.target.value)}
                placeholder="Ex: 04637333"
                maxLength={8}
              />
            </div>
          </div>

          {/* <div className="form-field">
            <label>
              <strong>Collection</strong>
            </label>
            <select defaultValue="">
              <option value="" disabled>
                Placeholder
              </option>
            </select>
          </div> */}

          <div className="form-field">
            <FormControl fullWidth>
              <InputLabel id="head-division-label">
                Select the Head Division and Division
              </InputLabel>
              <Select
                labelId="head-division-label"
                value={selectedDivision}
                label="Select the Head Division and Division"
                onChange={(e) => setSelectedDivision(e.target.value)}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 400,
                    },
                  },
                }}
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
                    }}
                  >
                    {headDiv.name}
                  </ListSubheader>,
                  ...(headDiv.data?.map((subDiv) => (
                    <MenuItem
                      className="divisionMenuItem"
                      key={subDiv.code}
                      value={subDiv.code}
                      style={{
                        fontSize: '14px',
                        color: '#414854',
                        textTransform: 'capitalize',
                        lineHeight: '20px',
                        padding: '8px 16px',
                        background: 'white',
                      }}
                      sx={{
                        '&.Mui-selected': {
                          backgroundColor: '#E8F4FA !important',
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
              <label>
                What is the <strong>MRP</strong>?
              </label>
              <div className="input-wrapper">
                <span className="input-prefix">₹</span>
                <input
                  type="number"
                  placeholder="200"
                  className="with-prefix"
                />
              </div>
            </div>

            <div className="form-field">
              <label>
                Select the <strong>Tax Category</strong>
              </label>
              <div className="input-wrapper">
                <select defaultValue="gst18" className="with-suffix">
                  <option value="gst0">GST 0%</option>
                  <option value="gst5">GST 5%</option>
                  <option value="gst12">GST 12%</option>
                  <option value="gst18">GST 18%</option>
                  <option value="gst28">GST 28%</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="base-unit">
          <h3>Base unit and pack size</h3>
          <p className="section-description">
            Specify the base unit of measure and packaging details for your
            product.
          </p>

          <div className="form-row three-columns">
            <div className="form-field">
              <label>
                What is the <strong>Base UoM</strong>
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="CAN" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>
                Enter the <strong>Pack Size</strong>
              </label>
              <div className="input-wrapper">
                <input type="number" placeholder="10" />
              </div>
            </div>

            <div className="form-field">
              <label>
                Enter <strong>Box Quantity</strong>
              </label>
              <div className="input-wrapper">
                <input type="number" placeholder="1" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="product-attributes">
          <h3>Product attributes</h3>
          <p className="section-description">
            Provide the pricing details and tax information for your product.
          </p>

          <div className="form-row">
            <div className="form-field">
              <label>
                What is the <strong>Sort Order</strong>?
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Ex: 1" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>
                What is the <strong>Remaining Shelf Life</strong>?
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>
                Enter the <strong>Max Order Qty</strong>?
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>
                What is the <strong>Qty Multiplier</strong>?
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>
                When will the <strong>Product Expiry</strong>?
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>
                What is the product <strong>Conditions</strong>
              </label>
              <div className="input-wrapper">
                <input type="text" placeholder="Enter product condition" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="shipping-size">
          <h3>Shipping and size</h3>
          <p className="section-description">
            Specify the base unit of measure and packaging details for your
            product.
          </p>

          <div className="form-row three-columns">
            <div className="form-field">
              <label>Gross Weight</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>Net Weight</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>Volume</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
