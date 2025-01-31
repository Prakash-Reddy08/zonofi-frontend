import { DualButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { useConfigure } from '../hooks/use-configure';
import '../erp-sync-config-drawer.scss';
import { Toast } from '@zonofi/seller-design-system';

export const Configure: React.FC = () => {
  const {
    priceLevel,
    setPriceLevel,
    updateConfig,
    isSaveDisabled,
    toastMsg,
    setToastMsg,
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
