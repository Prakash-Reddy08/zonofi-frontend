import { DualButton, GetString, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { useConfigure } from '../hooks/use-configure';
import '../erp-sync-config-drawer.scss';
import { Toast } from '@zonofi/seller-design-system';
import { FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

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
  } = useConfigure();
  return (
    <div className="erp-sync-configure-setting">
      <div className="erp-sync-configure-setting-input">
        <ZoInputText
          name="priceLevel"
          title="Price Level"
          value={priceLevel}
          inputFieldProps={{
            name: 'priceLevel',
            value: priceLevel,
            onChange: (e) => setPriceLevel(e.target.value),
            type: 'text',
          }}
          required={true}
          onFocus={() => {}}
          onBlur={() => {}}
        />
      </div>

      <div className="erp-sync-configure-setting-input">
        <div>
          <span className="zo-input-text-container">
            <span className={`input_text__title`} style={{ color: '#8C8C8C' }}>
              Include Product Categories
              <span className="input_text__asterisk">*</span>
            </span>
          </span>
          <RadioGroup
            aria-labelledby="include-product-category"
            defaultValue="false"
            name="product-category"
            className="erp-sync-configure-setting-radio"
            value={productCategory}
            onChange={(e) => setProductCategory(e?.target?.value)}
          >
            <FormControlLabel
              value={'false'}
              control={<Radio />}
              label="False"
              className="seller-font-size-regular primary-font-regular"
              sx={{ fontSize: 14 }}
            />
            <FormControlLabel
              value={'true'}
              control={<Radio />}
              label="True"
              className="seller-font-size-regular primary-font-regular"
              sx={{ fontSize: 14 }}
            />
          </RadioGroup>
        </div>
      </div>
      <div className="erp-sync-configure-setting-input">
        <ZoInputText
          name="excludeProductCategories"
          title="Exclude Product Categories"
          value={excludedProductCategories}
          inputFieldProps={{
            name: 'excludeProductCategories',
            value: excludedProductCategories,
            onChange: (e) => setExcludedProductCategories(e.target.value),
            type: 'text',
          }}
          required={true}
          onFocus={() => {}}
          onBlur={() => {}}
        />
      </div>
      <div className="erp-sync-configure-setting-input">
        <div>
          <span className="zo-input-text-container" style={globalStyles.mB10}>
            <span className={`input_text__title`} style={{ color: '#8C8C8C' }}>
              Order Outbound
              <span className="input_text__asterisk">*</span>
            </span>
          </span>

          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.alignItemsCenter,
              gap: 12,
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.alignItemsCenter,
                cursor: 'pointer',
              }}
              onClick={() => {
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
                style={globalStyles.mR4}
              />
              <GetString text="Accepted" fontSize="16px" />
            </div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.alignItemsCenter,
                cursor: 'pointer',
              }}
              onClick={() => {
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
                style={globalStyles.mR4}
              />
              <GetString text="Submitted" fontSize="16px" />
            </div>
          </div>
        </div>

        <DualButton
          primary={{
            text: 'Save',
            onClick: () => {
              onUpdateProductCategory();
            },
            ...globalStyles.mT12,
            backgroundColor: '#32A7E8',
            width: '72px',
            height: '44px',
            fontColor: '#fff',
            borderRadius: '4px',
          }}
        />
      </div>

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
