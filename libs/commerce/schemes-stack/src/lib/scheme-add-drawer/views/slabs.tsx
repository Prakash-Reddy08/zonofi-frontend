import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { TextField } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';

interface Slab {
  minOrderQty: string;
  maxOrderQty: string;
  freeQty: string;
  discount: string;
}

interface SchemeDetails {
  name: string;
  code: string;
  type: 'freeProduct' | 'discount' | '';
  product: Product | null;
  cfas: Location[];
  startDate: string;
  endDate: string;
  slabs: Slab[];
}

interface SchemeAddDrawerSlabsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
  onBack: () => any;
}

export const SchemeAddDrawerSlabs: React.FC<SchemeAddDrawerSlabsProps> = ({
  onChange,
  schemeDetails,
  onBack,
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
        {/* <img src={PNGS.LeftArrow} className="scheme-drawer-back-img" />{' '} */}
        Back
      </div>
      {schemeDetails?.slabs?.map((slab, index) => {
        return (
          <div className="scheme-drawer-section scheme-drawer-section-slab">
            {index === 0 && (
              <p
                className="scheme-drawer-section-title"
                style={{ ...theme.fontConfig.bold }}
              >
                Slabs
              </p>
            )}
            <div className="scheme-drawer-block">
              <div
                style={{
                  display: 'flex',
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                }}
              >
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
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              </div>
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
              <div className="scheme-drawer-remove-slab">
                {index !== 0 && (
                  <span
                    className="scheme-drawer-remove-slab-btn"
                    style={{
                      ...theme.fontConfig.semiBold,
                    }}
                    onClick={() => onRemoveSlab(index)}
                  >
                    - Remove
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <div className="scheme-drawer-section">
        <div>
          <span
            className="scheme-drawer-add-slab-btn"
            style={{
              ...theme.fontConfig.semiBold,
            }}
            onClick={onAddSlab}
          >
            + Add Slab
          </span>
        </div>
      </div>
    </div>
  );
};
