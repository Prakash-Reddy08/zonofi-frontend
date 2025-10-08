import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React, { useState, useEffect } from 'react';
import { useConfigure } from '../hooks/use-configure';
import '../erp-sync-config-drawer.scss';
import { Toast } from '@zonofi/seller-design-system';
import { FormControlLabel, Radio, RadioGroup, Checkbox } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';

export const Configure: React.FC = () => {
  const {
    priceLevel,
    setPriceLevel,
    toastMsg,
    setToastMsg,
    productCategory,
    setProductCategory,
    onUpdateProductCategory,
    orderOutbound,
    setOrderOutbound,
    excludedProductCategories,
    setExcludedProductCategories,
    updateErpSyncSettingsResponse,
  } = useConfigure();

  const [showExcludeCategories, setShowExcludeCategories] = useState(false);
  const [excludeChecked, setExcludeChecked] = useState(false);

  useEffect(() => {
    if (excludedProductCategories?.trim().length > 0) {
      setExcludeChecked(true);
    }
  }, [excludedProductCategories]);

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setProductCategory(value);
    setShowExcludeCategories(value === 'true');
  };

  return (
    <div className="erp-sync-configure-container">
      <div className="info-banner">
        <img src={SHARED_SVGS.InfoIconBlack} alt="" />
        <span className="primary-font-regular seller-font-size-regular">
          Data Import/Export preferences.
        </span>
      </div>

      <div className="section-container">
        <div className="config-section-title primary-font-semibold seller-font-size-medium">
          Import Data
        </div>

        <ZoInputText
          name="priceLevel"
          value={priceLevel}
          inputFieldProps={{
            name: 'priceLevel',
            value: priceLevel,
            onChange: (e) => setPriceLevel(e.target.value),
            type: 'text',
            placeholder: 'Enter names comma separated',
          }}
          title="Price List"
          onFocus={() => {}}
          onBlur={() => {}}
        />

        <div className="erp-config-form-group">
          <div className="subconfig-section-title primary-font-semibold seller-font-size-regular">
            Import options
          </div>
          <div className="erp-config-form-group-importOptions">
            <RadioGroup
              value={productCategory}
              // onChange={(e) => setProductCategory(e?.target?.value)}
              onChange={handleRadioChange}
              className="radio-group-horizontal primary-font-regular seller-font-size-regular"
              title="Import options"
            >
              {/* <FormControlLabel
                value="true"
                control={<Radio />}
                label={
                  <div className="radio-label-content">
                    <span className="primary-font-regular seller-font-size-regular">
                      Import all categories and products
                    </span>
                    <span className="radio-description primary-font-regular seller-font-size-regular">
                      All categories and their products will be imported.
                    </span>
                  </div>
                }
              /> */}
              <FormControlLabel
                value="true"
                control={<Radio />}
                label={
                  <div className="radio-label-content">
                    <span className="primary-font-regular seller-font-size-regular">
                      Import all categories and products
                    </span>
                    <span className="radio-description primary-font-regular seller-font-size-regular">
                      All categories and their products will be imported.
                    </span>

                    {productCategory === 'true' && (
                      <div className="exclude-categories-section">
                        <label className="exclude-checkbox">
                          <img
                            src={
                              excludeChecked
                                ? SHARED_SVGS.CheckBoxZonoBlue
                                : SHARED_SVGS.CheckBoxDefault
                            }
                            alt="checkbox"
                            className="exclude-checkbox-icon"
                            onClick={() => setExcludeChecked(!excludeChecked)}
                            style={{
                              cursor: 'pointer',
                              width: '18px',
                              height: '18px',
                            }}
                          />
                          <span className="primary-font-regular seller-font-size-regular">
                            Exclude Categories (optional): Enter category names
                            to exclude from import.
                          </span>
                        </label>

                        {excludeChecked && (
                          <ZoInputText
                            name="excludeProductCategories"
                            value={excludedProductCategories}
                            inputFieldProps={{
                              name: 'excludeProductCategories',
                              value: excludedProductCategories,
                              onChange: (e) =>
                                setExcludedProductCategories(e.target.value),
                              type: 'text',
                              placeholder:
                                'Enter category names, separated by commas',
                            }}
                            onFocus={() => {}}
                            onBlur={() => {}}
                            containerStyles={{ backgroundColor: '#fff' }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                }
                style={{
                  backgroundColor:
                    productCategory === 'true' ? '#EBF6FD' : 'transparent',
                  border: `1px solid ${
                    productCategory === 'true' ? '#32A7E8' : '#d9d9d9'
                  }`,
                  borderRadius: '6px',
                  padding: '12px',
                }}
              />
              <FormControlLabel
                value="false"
                control={<Radio />}
                label={
                  <div className="radio-label-content">
                    <span className="primary-font-regular seller-font-size-regular">
                      Import only products (ignore category grouping)
                    </span>
                    <span className="radio-description primary-font-regular seller-font-size-regular">
                      All products will be imported without their category
                      labels.
                    </span>
                    {productCategory === 'false' && (
                      <div className="exclude-categories-section">
                        <label className="exclude-checkbox">
                          <img
                            src={
                              excludeChecked
                                ? SHARED_SVGS.CheckBoxZonoBlue
                                : SHARED_SVGS.CheckBoxDefault
                            }
                            alt="checkbox"
                            className="exclude-checkbox-icon"
                            onClick={() => setExcludeChecked(!excludeChecked)}
                            style={{
                              cursor: 'pointer',
                              width: '18px',
                              height: '18px',
                            }}
                          />
                          <span className="primary-font-regular seller-font-size-regular">
                            Exclude Categories (optional): Enter category names
                            to exclude from import.
                          </span>
                        </label>

                        {excludeChecked && (
                          <ZoInputText
                            name="excludeProductCategories"
                            value={excludedProductCategories}
                            inputFieldProps={{
                              name: 'excludeProductCategories',
                              value: excludedProductCategories,
                              onChange: (e) =>
                                setExcludedProductCategories(e.target.value),
                              type: 'text',
                              placeholder:
                                'Enter category names, separated by commas',
                            }}
                            onFocus={() => {}}
                            onBlur={() => {}}
                            containerStyles={{ backgroundColor: '#fff' }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                }
                style={{
                  backgroundColor:
                    productCategory === 'false' ? '#EBF6FD' : 'transparent',
                  border: `1px solid ${
                    productCategory === 'false' ? '#32A7E8' : '#d9d9d9'
                  }`,
                  borderRadius: '6px',
                  padding: '12px',
                }}
              />
            </RadioGroup>
          </div>
        </div>
        {/* <div className="erp-config-form-group">
          <div className="subconfig-section-title primary-font-semibold seller-font-size-regular">
            Exclude products with these categories
          </div>
          <ZoInputText
            name="excludeProductCategories"
            value={excludedProductCategories}
            inputFieldProps={{
              name: 'excludeProductCategories',
              value: excludedProductCategories,
              onChange: (e) => setExcludedProductCategories(e.target.value),
              type: 'text',
              placeholder: 'Enter names comma separated',
            }}
            onFocus={() => { }}
            onBlur={() => { }}
          />
        </div> */}
        {/* <div className="column-config-horizontal-dashed-divider"></div> */}
      </div>
      <div className="section-container">
        <div className="config-section-title primary-font-semibold seller-font-size-medium">
          Export Data
        </div>
        <div>
          <div className="erp-config-field-label primary-font-regular seller-font-size-regular">
            Order Outbound
          </div>
          <div className="checkbox-group">
            <label
              className="checkbox-label"
              onClick={(e) => {
                setOrderOutbound({
                  ...orderOutbound,
                  accepted: !orderOutbound.accepted,
                });
              }}
            >
              <img
                src={
                  orderOutbound.accepted
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
              />
              <span className="primary-font-regular seller-font-size-regular">
                Accepted
              </span>
            </label>
            <label
              className="checkbox-label"
              onClick={(e) => {
                setOrderOutbound({
                  ...orderOutbound,
                  submitted: !orderOutbound.submitted,
                });
              }}
            >
              <img
                src={
                  orderOutbound.submitted
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
              />
              <span className="primary-font-regular seller-font-size-regular">
                Submitted
              </span>
            </label>
          </div>
        </div>
      </div>
      {/* <div className="column-config-horizontal-dashed-divider"></div> */}

      <ZoButton
        variant="primary"
        label="Save Preferences"
        className="erp-sync-configure-button"
        onClick={() => {
          onUpdateProductCategory();
        }}
        size="medium"
        isLoading={updateErpSyncSettingsResponse?.isLoading}
      />

      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </div>
  );
};
