import { DualButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { useConfigure } from '../hooks/use-configure';
import '../erp-sync-config-drawer.scss';
import { Toast } from '@zonofi/seller-design-system';
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from '@mui/material';

export const Configure: React.FC = () => {
  const {
    priceLevel,
    setPriceLevel,
    updateConfig,
    isSaveDisabled,
    toastMsg,
    setToastMsg,
    productCategory,
    setProductCategory,
    onUpdateProductCategory,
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

        <DualButton
          primary={{
            text: 'Save',
            onClick: () => {
              updateConfig();
            },
            disabled: isSaveDisabled,
            backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
            width: '72px',
            height: '44px',
            fontColor: '#fff',
            borderRadius: '4px',
          }}
        />
      </div>

      <div className="erp-sync-configure-setting-input">
        <div>
          <span className="zo-input-text-container">
            <span className={`input_text__title`}>
              Include Product Category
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
        <DualButton
          primary={{
            text: 'Save',
            onClick: () => {
              onUpdateProductCategory();
            },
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
