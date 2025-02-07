import {
  Button,
  Divider,
  IconButton,
  InputBase,
  MenuItem,
  Popover,
  Select,
} from '@mui/material';
import { width } from '@mui/system';
import { DiscountType } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import * as React from 'react';
import { Image } from 'react-native';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

interface OrderDataLine {
  sequence: string | number;
  orderId?: number;
  orderLineId?: number;
  poFileLineId?: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  newPrice: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
  isEdited: boolean;
  uploadedProductName?: string;
  uploadedQty?: number;
  uploadedQuantity?: number;
  packSize?: number;
  promotionNames: Array<string>;

  discountedPrice: number;
  discountedTotal: number;
  promotionIds: string[];
  discountType?: DiscountType;
  discount?: number;
}

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}
export interface IOrderLevelDiscountProps {
  ref?: React.Ref<PopupActions>;
  children?: JSX.Element;
  handleApplyDiscount: (data: HandleDiscountPayload) => void;
  openDiscountPopup: boolean;
  handleClose: () => void;
  anchorEl: HTMLButtonElement | null;
  id?: string;
  orderValue: number;
}

export const OrderLevelDiscount = (props: IOrderLevelDiscountProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [discountInputValue, setDiscountInputVaue] = React.useState<number>();
  const [discountType, setDiscountType] = React.useState<'percent' | 'direct'>(
    'percent'
  );

  const header = () => (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 18,
        gap: 10,
      }}
    >
      <div style={{ fontSize: 14, color: 'white' }}>
        <span style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}>
          Order Level Discount:
        </span>{' '}
        <span style={{ ...theme.fontConfig.regular }}>
          Please enter and apply the discount percentage below
        </span>
      </div>
      <div
        onClick={() => {
          props.handleClose();
        }}
        style={{ cursor: 'pointer' }}
      >
        <Image
          resizeMode="contain"
          source={{ uri: SHARED_SVGS.CrossIcon }}
          style={{
            height: 16,
            width: 16,
            tintColor: 'white',
          }}
        />{' '}
      </div>
    </div>
  );
  const discountInput = () => (
    <div
      style={{
        display: 'flex',
        color: '#F7F8F9',
        flexDirection: 'column',
        marginBottom: 15,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        {/* <span
          style={{
            height: 28,
            width: 36,
            display: 'flex',
            alignItems: 'center',
            background: 'white',
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
            color: '#091E42',
            justifyContent: 'center',
            ...theme.fontConfig.bold,
            fontSize: 14,
            cursor: 'pointer',
          }}
          onClick={() => {
            if (discountType === 'percent') {
              setDiscountType('direct');
            } else {
              setDiscountType('percent');
            }
          }}
        >
          {discountType === 'percent' ? '%' : '₹'}
        </span> */}
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={discountType}
          label="Discount Type"
          //@ts-ignore
          onChange={(e) => setDiscountType(e.target.value)}
          sx={{
            backgroundColor: 'white',
            height: 36,
            paddingTop: '8px',
            paddingBottom: '8px',
            border: 'none',
            borderRadius: 0,
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
            ...theme.fontConfig.regular,
          }}
        >
          <MenuItem value="percent">
            <em
              style={{
                fontSize: 14,
                ...theme.fontConfig.semiBold,
                fontWeight: 500,
              }}
            >
              %
            </em>
          </MenuItem>
          <MenuItem value="direct">
            <em
              style={{
                fontSize: 14,
                ...theme.fontConfig.semiBold,
                fontWeight: 500,
              }}
            >
              ₹
            </em>
          </MenuItem>
        </Select>
        <input
          style={{
            height: 20,
            borderLeft: '1px solid #DCDFE4',
            borderRight: 0,
            borderTop: 0,
            borderBottom: 0,
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
            color: '#091E42',
            paddingTop: 8,
            paddingBottom: 8,
            ...theme.fontConfig.semiBold,
            fontWeight: 500,
            fontSize: 14,
            width: 250,
            paddingLeft: '10px',
          }}
          type="number"
          value={discountInputValue}
          onChange={(e) => {
            if (e.target.value === '') {
              setDiscountInputVaue(undefined);
              return;
            }
            if (
              (Number(e.target.value) > -1 && Number(e.target.value) < 101) ||
              discountType === 'direct'
            ) {
              setDiscountInputVaue(Number(e.target.value));
            }
          }}
        />
        {applyBtn()}
        {/* {cancelBtn()} */}
      </div>
    </div>
  );

  const applyBtn = () => (
    <div
      style={{
        display: 'flex',
        // justifyContent: 'flex-end',
      }}
    >
      <Button
        style={{
          background:
            discountType === 'direct' &&
            !_.isUndefined(discountInputValue) &&
            discountInputValue > props?.orderValue
              ? 'grey'
              : 'rgb(52, 167, 232)',
          ...theme.fontConfig.semiBold,
          fontWeight: 500,
          fontSize: 14,
          height: 36,
          color: 'white',
          cursor: 'pointer',
          textTransform: 'none',
          marginLeft: 6,
        }}
        disabled={
          discountType === 'direct' &&
          !_.isUndefined(discountInputValue) &&
          discountInputValue > props?.orderValue
            ? true
            : false
        }
        onClick={() => {
          if (!_.isNaN(discountInputValue)) {
            //  const updatedLine = data?.find((line, i) => {
            //    return i === index;
            //  });
            props.handleApplyDiscount({
              discountType: discountType,
              discount: discountInputValue || 0,
            });
            props.handleClose();
          }
        }}
      >
        Apply
      </Button>
    </div>
  );
  const cancelBtn = () => (
    <div
      style={{
        display: 'none',
        // justifyContent: 'flex-end',
      }}
    >
      <Button
        style={{
          background: 'white',
          ...theme.fontConfig.semiBold,
          fontSize: 14,
          height: 28,
          color: theme.text.primary,
          cursor: 'pointer',
          textTransform: 'none',
          marginLeft: 6,
          border: '1px solid #0067FF',
        }}
        onClick={() => {
          props.handleClose();
        }}
      >
        Cancel
      </Button>
    </div>
  );
  return (
    <Popover
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      anchorEl={props.anchorEl}
      open={props.openDiscountPopup}
      onClose={() => {
        props.handleClose();
      }}
      PaperProps={{
        style: {
          transform: 'translateY(-58px)',
          borderRadius: 0,
          right: 26, // Add the bottom offset here
          transition: 'transform 0.3s ease-in-out',
        },
      }}
      // trigger={props.children}
    >
      <div
        style={{
          background: '#091E42',
          padding: 16,
          borderTopLeftRadius: 6,
          borderTopRightRadius: 6,
        }}
      >
        {header()}
        {discountInput()}
      </div>
    </Popover>
  );
};
