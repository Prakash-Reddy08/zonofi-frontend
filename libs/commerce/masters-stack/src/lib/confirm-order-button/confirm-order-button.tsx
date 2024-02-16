import React, { Ref, useContext, useMemo, useState } from 'react';
import {
  CustomPopUp,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { isUndefined } from 'lodash';
import Icon from 'react-native-easy-icon';
import { TextField } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';

export const ConfirmOrderButton: React.FC<{
  selectedIds: number[];
  onConfirmOrder: (coNo: string) => any;
  isConfirming: boolean | undefined;
  coPopUpRef: Ref<any>;
}> = ({ selectedIds, onConfirmOrder, isConfirming, coPopUpRef }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [coNo, setCoNo] = useState<string>('');

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    setCoNo(e.target.value);
  };

  const onUploadInvoice = () => {};

  const onConfirm = () => {
    onConfirmOrder(coNo);
  };

  const confirmDisabled = useMemo(() => {
    return coNo?.length < 10;
  }, [coNo]);

  if (isUndefined(selectedIds) || selectedIds?.length === 0) {
    return (
      <CustomPopUp
        icon={
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: 4,
              paddingTop: 8,
              paddingBottom: 8,
              paddingLeft: 12,
              paddingRight: 12,
              marginLeft: 10,
              justifyContent: 'center',
              cursor: 'pointer',
              backgroundColor: '#80828580',
            }}
          >
            <div
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color: '#eee',
              }}
            >
              Confirm (0)
            </div>
            <Icon
              type="material"
              name="check-circle"
              color={colors.white.color}
              size={16}
              style={{ marginLeft: 8 }}
            />
          </div>
        }
        event={'hover'}
        arrow={true}
        color={'#9399B0'}
        padding={'10px'}
        border={{
          borderRadius: 3,
        }}
        content={
          <span
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            }}
          >
            Select the product to assign CO number
          </span>
        }
      />
    );
  }

  return (
    <CustomPopUp
      event={'click'}
      position={'bottom right'}
      popupRef={coPopUpRef}
      icon={
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            borderRadius: 4,
            paddingTop: 8,
            paddingBottom: 8,
            paddingLeft: 12,
            paddingRight: 12,
            marginLeft: 10,
            justifyContent: 'center',
            cursor: 'pointer',
            backgroundColor: '#4481B4',
          }}
        >
          <div
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: colors.white.color,
            }}
          >
            Confirm {`(${selectedIds?.length})`}
          </div>
          <Icon
            type="material"
            name="check-circle"
            color={colors.white.color}
            size={16}
            style={{ marginLeft: 8 }}
          />
        </div>
      }
      content={
        <div
          style={{
            backgroundColor: colors.white.color,
            padding: 15,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: '#C9CCD680',
            boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 10px 10px',
            width: '32rem',
            borderRadius: 6,
          }}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 14,
              marginBottom: 5,
            }}
          >
            Confirm {selectedIds?.length} item(s)
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              marginBottom: 16,
              color: '#8D9198',
            }}
          >
            Enter the CO number & upload the invoice for {selectedIds?.length}{' '}
            items
          </span>
          <TextField
            label={'CO No.'}
            variant="outlined"
            inputProps={{
              style: { fontSize: 13 },
              maxLength: 10,
            }}
            InputLabelProps={{ style: { fontSize: 13 } }}
            InputProps={{
              sx: { borderRadius: '10px' },
            }}
            name={'coNo'}
            onChange={onChange}
            value={coNo}
            style={{
              flex: 1,
              marginBottom: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          />
          {/* <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              marginBottom: 6,
            }}
          >
            Upload invoice file
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              borderWidth: 1,
              borderRadius: 10,
              borderStyle: 'dashed',
              borderColor: '#29346280',
              marginBottom: 16,
              padding: 10,
              cursor: 'pointer',
            }}
            onClick={onUploadInvoice}
          >
            <img
              src={SVGS.UpArrow}
              style={{
                marginRight: 5,
              }}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
              }}
            >
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                Upload Invoice
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 10,
                  color: '#8D9198',
                }}
              >
                Upload only PNG, JPEG, PDF format and max file size is 2 MB
              </span>
            </div>
          </div> */}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: 4,
              paddingTop: 12,
              paddingBottom: 12,
              justifyContent: 'center',
              cursor: 'pointer',
              backgroundColor: confirmDisabled ? '#80828580' : '#4481B4',
            }}
            onClick={onConfirm}
          >
            {isConfirming ? (
              <LoadingSpinner size={18} color={colors.white.color} />
            ) : (
              <span
                style={{
                  ...theme.fontConfig.bold,
                  fontSize: 16,
                  color: confirmDisabled ? '#eee' : colors.white.color,
                }}
              >
                Confirm
              </span>
            )}
          </div>
        </div>
      }
    />
  );
};
