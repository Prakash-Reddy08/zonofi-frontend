import { Product } from '@zonofi/seller-rtk-store';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import { TextField } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import { SchemeDetails, Slab } from '../model';

interface SchemeAddDrawerSlabsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
  onBack: () => any;
  onContinue: () => any;
}

export const SchemeAddDrawerSlabs: React.FC<SchemeAddDrawerSlabsProps> = ({
  onChange,
  schemeDetails,
  onBack,
  onContinue,
}) => {
  const { theme } = useContext(ThemeContext);

  const onAddSlab = () => {
    const temp = [...schemeDetails?.slabs];
    temp?.push({
      minOrderQty: '',
      maxOrderQty: '',
      freeQty: '',
      discount: '',
    });
    onChange(temp, 'slabs');
  };

  const onRemoveSlab = (index: number) => {
    let temp = [...schemeDetails?.slabs];
    temp = temp?.filter((item, i) => index !== i);
    onChange(temp, 'slabs');
  };

  const onUpdate = (val: any, name: string, index: number) => {
    const temp = [
      ...schemeDetails?.slabs?.map((slab, i) => {
        if (index === i) {
          return {
            ...slab,
            [name]: val,
          };
        }
        return slab;
      }),
    ];
    onChange(temp, 'slabs');
  };

  const isBtnDisabled = useMemo(() => {
    const slab = schemeDetails?.slabs?.[0];
    if (!slab) return true;

    const { minOrderQty, maxOrderQty, discount, freeQty } = slab;
    if (!minOrderQty?.length || !maxOrderQty?.length) return true;

    if (schemeDetails?.type === 'discount') {
      return !discount?.length;
    } else {
      return !freeQty?.length;
    }
  }, [schemeDetails]);

  return (
    <div className="scheme-add-drawer-details">
      <div
        className="scheme-drawer-section-back-section"
        style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
        onClick={onBack}
      >
        <CustomSvg
          svg={SVGS.DownArrowComponent}
          colors={{
            fill: '#000',
            stroke: '#000',
          }}
          height={16}
          width={16}
          className="scheme-drawer-back-img"
        />
        Back
      </div>
      <span
        className="scheme-drawer-section "
        style={{ ...theme.fontConfig.semiBold }}
      >
        What is the minimum & maximum quantity and how much{' '}
        {schemeDetails?.type === 'discount' ? 'discount' : 'free quantity'}{' '}
        would you like to give?
      </span>
      {schemeDetails?.slabs?.map((slab, index) => {
        return (
          <div className="scheme-drawer-section scheme-drawer-section-slab fade-in-bottom">
            <div className="scheme-drawer-block">
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                  maxLength: 50,
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: { borderRadius: '10px' },
                }}
                label={'Min Order Qty'}
                name={'minOrderQty'}
                id={'minOrderQty'}
                required={true}
                onChange={(e) =>
                  onUpdate(e?.target?.value, 'minOrderQty', index)
                }
                value={slab?.minOrderQty}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                error={false}
              />
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                  maxLength: 50,
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: { borderRadius: '10px' },
                }}
                label={'Max Order Qty'}
                name={'maxOrderQty'}
                id={'maxOrderQty'}
                required={true}
                onChange={(e) =>
                  onUpdate(e?.target?.value, 'maxOrderQty', index)
                }
                value={slab?.maxOrderQty}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                error={false}
              />
              {schemeDetails?.type === 'freeProduct' ? (
                <TextField
                  variant="outlined"
                  inputProps={{
                    style: { fontSize: 13 },
                    maxLength: 50,
                  }}
                  InputLabelProps={{ style: { fontSize: 13 } }}
                  InputProps={{
                    sx: { borderRadius: '10px' },
                  }}
                  label={'Free Quantity'}
                  name={'freeQty'}
                  id={'freeQty'}
                  required={true}
                  onChange={(e) => onUpdate(e?.target?.value, 'freeQty', index)}
                  value={slab?.freeQty}
                  style={{
                    flex: 1,
                    marginLeft: 5,
                    marginRight: 5,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              ) : (
                <TextField
                  variant="outlined"
                  inputProps={{
                    style: { fontSize: 13 },
                    maxLength: 50,
                  }}
                  InputLabelProps={{ style: { fontSize: 13 } }}
                  InputProps={{
                    sx: { borderRadius: '10px' },
                  }}
                  label={'Discount(%)'}
                  name={'discount'}
                  id={'discount'}
                  required={true}
                  onChange={(e) =>
                    onUpdate(e?.target?.value, 'discount', index)
                  }
                  value={slab?.discount}
                  style={{
                    flex: 1,
                    marginLeft: 5,
                    marginRight: 5,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              )}
              <div
                className="scheme-drawer-remove-slab-btn-wrapper"
                onClick={() => onRemoveSlab(index)}
              >
                {index !== 0 && (
                  <CustomSvg
                    svg={SVGS.DeleteIcon}
                    className="scheme-drawer-remove-slab-btn"
                    colors={{
                      fill: 'red',
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
      <div className="scheme-drawer-section">
        <div className="scheme-drawer-block">
          <button
            style={{
              ...theme.fontConfig.semiBold,
            }}
            onClick={onContinue}
            className={`scheme-add-inputs-btn ${
              isBtnDisabled && ' scheme-add-inputs-btn-disabled'
            }`}
            disabled={isBtnDisabled}
          >
            Continue
          </button>
          <span
            className="scheme-drawer-add-slab-btn"
            style={{
              ...theme.fontConfig.semiBold,
            }}
            onClick={onAddSlab}
          >
            Add More
          </span>
        </div>
      </div>
    </div>
  );
};
