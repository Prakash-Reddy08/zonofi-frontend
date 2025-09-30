import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { useConfigure } from '../hooks/use-configure';
import '../erp-sync-config-drawer.scss';
import { Toast } from '@zonofi/seller-design-system';
import { FormControlLabel, Radio, RadioGroup } from '@mui/material';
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
            Import Categories
          </div>
          <div className="">
            <RadioGroup
              value={productCategory}
              onChange={(e) => setProductCategory(e?.target?.value)}
              className="radio-group-horizontal primary-font-regular seller-font-size-regular"
              title="Import Categories"
            >
              <FormControlLabel
                value="true"
                control={<Radio />}
                label={
                  <div className="radio-label-content">
                    <span className="primary-font-semibold seller-font-size-regular">
                      Include categories
                    </span>
                    <span className="radio-description primary-font-regular seller-font-size-regular">
                      Products and their categories will be imported
                    </span>
                  </div>
                }
              />
              <FormControlLabel
                value="false"
                control={<Radio />}
                label={
                  <div className="radio-label-content">
                    <span className="primary-font-semibold seller-font-size-regular">
                      Skip categories
                    </span>
                    <span className="radio-description primary-font-regular seller-font-size-regular">
                      Only products will be imported (without categories)
                    </span>
                  </div>
                }
              />
            </RadioGroup>
          </div>
        </div>
        <div className="erp-config-form-group">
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
            onFocus={() => {}}
            onBlur={() => {}}
          />
        </div>
        <div className="column-config-horizontal-dashed-divider"></div>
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
      </div>
      <div className="column-config-horizontal-dashed-divider"></div>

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
