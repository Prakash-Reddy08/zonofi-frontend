import { Button, SvgIcon } from '@mui/material';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import {
  DiscountDetails,
  DiscountPayloadData,
} from '../sku-name-order-details/sku-name-order-details';
import DiscountPopupNew from '../discount-pop-up/discount-pop-up';
import { Image } from 'react-native';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

export interface DiscountDetailsBelowSKUProps {
  handleApplyDiscount: (data: DiscountPayloadData) => void;
  // handleRemoveDiscount: () => void;
  handleRemoveDiscount?: any; // Added handleRemoveDiscount prop
  discountDetails: DiscountDetails;
}

export default function DiscountDetailsBelowSKU(
  props: DiscountDetailsBelowSKUProps
) {
  const { theme } = React.useContext(ThemeContext);
  const { discountDetails, handleApplyDiscount, handleRemoveDiscount } = props; // Destructured handleRemoveDiscount

  const [discountPopupOpen, setDiscountPopupOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('click is happening', anchorEl);
    setAnchorEl(event.currentTarget);
    setDiscountPopupOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setDiscountPopupOpen(false);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  const loggedInUserType = useGetLoggedInUserType();
  const isUserAllowedToEditDiscount =
    useGetIsUserPermitted(['sales_order_price_edit']) &&
    loggedInUserType !== 'distributor';

  const discountValue = () => {
    if (discountDetails?.lineDiscount?.discountType === 'percent') {
      return `${discountDetails?.lineDiscount?.discount} %`;
    } else {
      return `₹ ${Number(discountDetails?.lineDiscount?.discount) / 100}`;
    }
  };

  const discountRender = () => {
    let isDiscountApplied = false;
    if (Number(discountDetails?.lineDiscount?.discount) > 0) {
      isDiscountApplied = true;
    }
    if (!isDiscountApplied)
      return (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <Button
            style={{
              ...theme.fontConfig.regular,
              padding: 0,
              margin: 0,
              color: '#0067FF',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              justifyContent: 'flex-start',
              textTransform: 'none',
            }}
            className="comms-font-size-small"
            onClick={handleOpen}
          >
            <img src={SHARED_SVGS.PlusIcon} style={{ marginRight: 4 }} alt="" />
            Add Discount
          </Button>
        </div>
      );
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          padding: 0,
          margin: 0,
          paddingBottom: '2px',
          color: '#5B3EF4',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
        }}
        className="comms-font-size-small"
      >
        <span
          style={{
            ...theme.fontConfig.regular,
            padding: 0,
            margin: 0,
            color: '#5B3EF4',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
          className="comms-font-size-small"
          onClick={handleOpen}
        >
          {/* <Image
          source={{ uri: SHARED_SVGS.WarningIcon }}
          style={{
            height: 100,
            width: 100,
          }}
        /> */}
          <span style={{ marginLeft: 0, color: '#2ABB7F', display: 'flex' }}>
            <img
              src={SHARED_SVGS.DiscountIcon}
              style={{ marginRight: '2px' }}
              alt=""
            />
            {discountValue()} Inline Discount
          </span>
          <span
            style={{
              marginLeft: 6,
              border: `1px solid #0067FF`,
              ...theme.fontConfig.semiBold,
              fontSize: 10,
              borderRadius: 2,
              color: '#0067FF',
              background: '#FFFFFF',
              paddingLeft: 2,
              paddingRight: 2,
            }}
          >
            {' '}
            Edit{' '}
          </span>
        </span>
        <span
          style={{
            marginLeft: 6,
            border: `1px solid #DD360C`,
            ...theme.fontConfig.semiBold,
            fontSize: 10,
            borderRadius: 2,
            color: '#DD360C',
            background: '#FFFFFF',
            paddingLeft: 2,
            paddingRight: 2,
          }}
          onClick={() =>
            handleApplyDiscount({
              discount: 0,
              discountType: 'percent',
            })
          }
        >
          {' '}
          Remove{' '}
        </span>
      </span>
    );
  };

  return (
    <>
      {' '}
      {discountPopupOpen && (
        <DiscountPopupNew
          setDiscountPopupOpen={() => {
            setDiscountPopupOpen(false);
          }}
          discountPopupOpen={discountPopupOpen}
          handleClose={handleClose}
          handleApplyDiscount={handleApplyDiscount}
          discountDetails={discountDetails}
          anchorEl={anchorEl}
          id={id}
          isDiscountApplied={Number(discountDetails?.lineDiscount?.discount) > 0}
        ></DiscountPopupNew>
      )}
      {isUserAllowedToEditDiscount && discountRender()}
    </>
  );
}
