import React from 'react';
import { X, ArrowLeft } from 'lucide-react';
import './OtherDetails.scss';

interface OtherDetailsProps {
  onClose: () => void;
}

export const OtherDetails: React.FC<OtherDetailsProps> = ({ onClose }) => {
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
              <label>Provide the HSN</label>
              <div className="input-wrapper">
                <input type="text" placeholder="27285607" maxLength={8} />
                <div className="character-count">8/8</div>
              </div>
            </div>

            <div className="form-field">
              <label>Provide the UPC</label>
              <div className="input-wrapper">
                <input type="text" placeholder="04637333" maxLength={8} />
                <div className="character-count">8/8</div>
              </div>
            </div>
          </div>

          <div className="form-field">
            <label>Collection</label>
            <select defaultValue="">
              <option value="" disabled>
                Placeholder
              </option>
            </select>
          </div>

          <div className="form-field">
            <label>
              Select the Head Division and Division
              <span className="required">*</span>
            </label>
            <select defaultValue="food-masala">
              <option value="food-masala">Food / Masala</option>
            </select>
          </div>
        </section>

        <section className="pricing-tax">
          <h3>Pricing and tax</h3>
          <p className="section-description">
            Provide the pricing details and tax information for your product.
          </p>

          <div className="form-row">
            <div className="form-field">
              <label>What is the MRP?</label>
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
              <label>Select the Tax Category</label>
              <div className="input-wrapper">
                <select defaultValue="gst18" className="with-suffix">
                  <option value="gst18">GST 18%</option>
                </select>
                <span className="input-suffix">₹</span>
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
              <label>What is the Base UoM</label>
              <div className="input-wrapper">
                <input type="text" placeholder="CAN" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>Enter the Pack Size</label>
              <div className="input-wrapper">
                <input type="number" placeholder="10" />
                <span className="input-suffix">₹</span>
              </div>
            </div>

            <div className="form-field">
              <label>Enter Box Quantity</label>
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
              <label>What is the Sort Order?</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>What is the Remaining Shelf Life?</label>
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
              <label>Enter the Max Order Qty?</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>What is the Qty Multiplier</label>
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
              <label>When will the Product Expiry?</label>
              <div className="input-wrapper">
                <input type="text" placeholder="Placeholder" />
                <button type="button" className="info-button">
                  i
                </button>
              </div>
            </div>

            <div className="form-field">
              <label>What is the product Conditions</label>
              <div className="input-wrapper">
                <select defaultValue="" className="with-suffix">
                  <option value="" disabled>
                    Select
                  </option>
                </select>
                <span className="input-suffix">₹</span>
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
