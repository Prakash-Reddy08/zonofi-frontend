import { Button, Divider, MenuItem, Popover, Select } from '@mui/material';
import * as React from 'react';
import { Image } from 'react-native';
import { PopupActions } from 'reactjs-popup/dist/types';
import {
  DiscountDetails,
  DiscountPayloadData,
} from '../sku-name-order-details/sku-name-order-details';
import { SHARED_SVGS } from '../assets';
import { ThemeContext } from '../contexts/ThemeContext';

export interface IDiscountPopupProps {
  test?: any;
  ref?: React.Ref<PopupActions>;
  children?: JSX.Element;
  discountPopupOpen: boolean;
  setDiscountPopupOpen: (val: boolean) => void;
  handleApplyDiscount: (data: DiscountPayloadData) => void;
  discountDetails: DiscountDetails;
  anchorEl: SVGSVGElement | HTMLButtonElement | null;
  id?: string;
  handleClose: () => void;
  isDiscountApplied: boolean;
}

export default function DiscountPopupNew(props: IDiscountPopupProps) {
  const { theme } = React.useContext(ThemeContext);
  const [discountInputValue, setDiscountInputVaue] = React.useState<
    number | undefined
  >(undefined);
  const [discountType, setDiscountType] = React.useState<'percent' | 'direct'>(
    'percent'
  );

  React.useEffect(() => {
    if (props.discountDetails.lineDiscount?.discount) {
      if (props.discountDetails.lineDiscount?.discountType === 'percent') {
        setDiscountType('percent');
        setDiscountInputVaue(
          Number(props.discountDetails?.lineDiscount?.discount)
        );
      } else {
        setDiscountType('direct');
        setDiscountInputVaue(
          Number(props.discountDetails?.lineDiscount?.discount) / 100
        );
      }
    }
  }, [props.discountDetails]);

  const header = () => (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 18,
      }}
    >
      <div
        style={{
          fontSize: 16,
          color: 'white',
          ...theme.fontConfig.semiBold,
          fontWeight: 500,
        }}
      >
        {props.isDiscountApplied ? 'Edit Discount' : 'Add Discount'}
      </div>
      <div
        onClick={() => {
          props.handleClose();
          props.setDiscountPopupOpen(false);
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
        width: '100%',
        color: '#F7F8F9',
        flexDirection: 'column',
        marginBottom: 15,
      }}
    >
      <div
        style={{
          ...theme.fontConfig.regular,
          color: 'white',
          fontSize: 12,
          marginBottom: 4,
        }}
      >
        Please enter the discount value below
      </div>
      <div style={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
        {/* <span
            style={{
              height: 28,
              flex: 1,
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
            height: 32,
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
            flex: 10,
            borderRight: 0,
            borderTop: 0,
            borderBottom: 0,
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
            color: '#091E42',
            paddingTop: 6,
            paddingBottom: 6,
            ...theme.fontConfig.semiBold,
            fontWeight: 500,
            fontSize: 14,
            paddingLeft: '10px',
          }}
          ref={(input) => input && input.focus()}
          type="number"
          value={Number(discountInputValue)?.toString()}
          autoFocus={true}
          onChange={(e) => {
            if (e.target.value === '') setDiscountInputVaue(undefined);
            if (discountType === 'direct') {
              setDiscountInputVaue(Number(e.target.value));
            } else if (
              Number(e.target.value) > -1 &&
              Number(e.target.value) < 101
            ) {
              setDiscountInputVaue(Number(e.target.value));
            }
          }}
          onKeyDown={(e) => {
            if (e.key !== 'Escape') {
              e.stopPropagation();
            }
            if (e.key === 'Enter') {
              props.handleApplyDiscount({
                discount: discountInputValue || 0,
                discountType: discountType,
              });
            }
          }}
        />
      </div>
    </div>
  );
  const discountedPricePerQuantity =
    (discountInputValue || 0) / props.discountDetails.quantity;
  const inlineTotal = () => {
    return discountType === 'percent'
      ? (props.discountDetails?.oldPrice -
          (discountInputValue || 0) * 0.01 * props.discountDetails?.oldPrice) *
          props.discountDetails?.quantity
      : parseFloat(
          (
            parseFloat(props.discountDetails?.oldPrice.toFixed(2)) -
            parseFloat(discountedPricePerQuantity.toFixed(2))
          )?.toFixed(2)
        ) * props.discountDetails?.quantity;
  };
  const renderBody = () => (
    <div
      style={{
        display: 'flex',
        width: '100%',

        flexDirection: 'column',
        color: 'white',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.regular,
          fontWeight: 600,
          fontSize: 10,
          color: 'white',
          marginBottom: 12,
        }}
      >
        ESTIMATE:
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          ...theme.fontConfig.regular,
          fontWeight: 600,
          fontSize: 12,
          color: '#F1F2F4',
          marginBottom: 4,
        }}
      >
        {' '}
        <div>Old Price</div> <div>{props.discountDetails?.oldPrice}</div>{' '}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          ...theme.fontConfig.regular,
          fontWeight: 600,
          fontSize: 12,
          color: '#F1F2F4',
          marginBottom: 4,
        }}
      >
        {' '}
        <div>Discount</div>{' '}
        <div>
          {discountType === 'percent'
            ? `${discountInputValue || 0} %`
            : `₹ ${discountedPricePerQuantity.toFixed(2) || 0}`}{' '}
        </div>{' '}
      </div>
      <Divider
        sx={{
          height: 1,
          width: '100%',
          color: 'white',
          borderColor: 'white',
          backgroundColor: 'white',
          marginBottom: '10px',
          marginTop: '10px',
        }}
        orientation="horizontal"
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          ...theme.fontConfig.regular,
          fontWeight: 600,
          fontSize: 12,
          color: '#F1F2F4',
          marginBottom: 4,
        }}
      >
        {' '}
        <div>New Price</div>{' '}
        <div>
          {discountType === 'percent'
            ? props.discountDetails?.oldPrice -
              (discountInputValue || 0) * 0.01 * props.discountDetails?.oldPrice
            : (
                parseFloat(props.discountDetails?.oldPrice.toFixed(2)) -
                parseFloat(discountedPricePerQuantity.toFixed(2))
              )?.toFixed(2)}
        </div>{' '}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          ...theme.fontConfig.regular,
          fontWeight: 600,
          fontSize: 12,
          color: '#F1F2F4',
          marginBottom: 4,
        }}
      >
        {' '}
        <div>Quantity</div> <div>{props.discountDetails?.quantity}</div>{' '}
      </div>
      <Divider
        sx={{
          height: 1,
          width: '100%',
          color: 'white',
          borderColor: 'white',
          backgroundColor: 'white',
          marginBottom: '10px',
          marginTop: '10px',
        }}
        orientation="horizontal"
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          ...theme.fontConfig.bold,
          fontSize: 12,
          color: '#F1F2F4',
          marginBottom: 4,
        }}
      >
        {' '}
        <div>Inline Total</div> <div>{inlineTotal()}</div>{' '}
      </div>
    </div>
  );
  const applyBtn = () => (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'flex-end',
        marginTop: '10px',
      }}
    >
      <Button
        style={{
          background:
            inlineTotal() < 0 || discountInputValue === undefined
              ? 'grey'
              : 'rgb(52, 167, 232)',
          ...theme.fontConfig.semiBold,
          fontWeight: 500,
          width: '100%',
          fontSize: 14,
          color: 'white',
          cursor: 'pointer',
          textTransform: 'none',
        }}
        disabled={inlineTotal() < 0 || discountInputValue === undefined}
        onClick={() =>
          props.handleApplyDiscount({
            discount: discountInputValue || 0,
            discountType: discountType,
          })
        }
        onKeyDown={(e) => {
          if (e.key !== 'Escape') {
            e.stopPropagation();
          }
          if (e.key === 'Enter') {
            props.handleApplyDiscount({
              discount: discountInputValue || 0,
              discountType: discountType,
            });
          }
        }}
      >
        Apply
      </Button>
    </div>
  );

  console.log('DISCOUNT IS RENDERING');

  return (
    <Popover
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      open={props.discountPopupOpen}
      // trigger={props.children}
      anchorEl={props.anchorEl}
      id={props.id}
      onClose={() => {
        props.handleClose();
      }}
    >
      <div
        style={{
          background: '#091E42',
          padding: 16,
          borderRadius: 4,
          width: 250,
        }}
      >
        {header()}
        {discountInput()}
        {renderBody()}
        {applyBtn()}
      </div>
    </Popover>
  );
}
