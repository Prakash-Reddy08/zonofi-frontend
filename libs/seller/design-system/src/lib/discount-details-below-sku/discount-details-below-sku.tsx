import { Button, SvgIcon } from '@mui/material';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import {
  DiscountDetails,
  DiscountPayloadData,
} from '../sku-name-order-details/sku-name-order-details';
import DiscountPopupNew from '../discount-pop-up/discount-pop-up';

export interface DiscountDetailsBelowSKUProps {
  handleApplyDiscount: (data: DiscountPayloadData) => void;
  discountDetails: DiscountDetails;
}

export default function DiscountDetailsBelowSKU(
  props: DiscountDetailsBelowSKUProps
) {
  const { theme } = React.useContext(ThemeContext);
  const { discountDetails, handleApplyDiscount } = props;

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

  const discountRender = () => {
    let isDiscountApplied = false;
    console.log(discountDetails.lineDetails, 'LINE DETAILS');
    if (
      //@ts-ignore
      discountDetails?.lineDetails?.discountedPrice !==
      //@ts-ignore
      discountDetails.lineDetails.price
    ) {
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
            }}
            className="comms-font-size-small"
            onClick={handleOpen}
          >
            <SvgIcon
              viewBox={SHARED_SVGS.PromotionPurple}
              color={'inherit'}
              htmlColor="#5B3EF4"
              style={{
                height: 10,
                fill: '#5B3EF4',
                color: '#5B3EF4',
                width: 10,
                marginRight: 4,
                // transform: 'translateY(1px)',
              }}
            />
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
          color: '#5B3EF4',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
        }}
        className="comms-font-size-small"
        onClick={handleOpen}
      >
        <CustomSvg
          svg={SHARED_SVGS.PromotionPurple}
          colors={{ fill: '#5B3EF4' }}
          height={10}
          width={10}
        />
        <span style={{ marginLeft: 4 }}>Inline Discount applied</span>
        <span
          style={{
            marginLeft: 6,
            border: `1px solid #5B3EF4`,
            ...theme.fontConfig.semiBold,
            fontSize: 10,
            borderRadius: 2,
            color: '#5B3EF4',
            paddingLeft: 2,
            paddingRight: 2,
          }}
        >
          {' '}
          Edit{' '}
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
        ></DiscountPopupNew>
      )}
      {discountRender()}
    </>
  );
}
