import { Button } from '@mui/material';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import {
  DiscountDetails,
  DiscountPayloadData,
} from '../sku-name-order-details/sku-name-order-details';
import DiscountPopupNew from '../discount-pop-up/discount-pop-up';
import {
  useGetLoggedInUserType,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

export interface DiscountDetailsBelowSKUProps {
  handleApplyDiscount: (data: DiscountPayloadData) => void;
  // handleRemoveDiscount: () => void;
  handleRemoveDiscount?: any; // Added handleRemoveDiscount prop
  discountDetails: DiscountDetails;
  customButton?: (handleOpen: any) => any;
  showPopOver?: boolean;
  discountRef?: any;
  setOpenDiscountForRowIndex?: (val: any) => void;
}

export function DiscountDetailsBelowSKU(props: DiscountDetailsBelowSKUProps) {
  const { theme } = React.useContext(ThemeContext);
  const {
    discountDetails,
    handleApplyDiscount,
    handleRemoveDiscount,
    showPopOver,
  } = props; // Destructured handleRemoveDiscount

  const [discountPopupOpen, setDiscountPopupOpen] = React.useState(
    showPopOver ?? false
  );
  const [anchorEl, setAnchorEl] = React.useState<
    HTMLButtonElement | SVGSVGElement | null
  >(null);

  const handleOpen = (
    event:
      | React.MouseEvent<HTMLButtonElement>
      | React.MouseEvent<SVGSVGElement, MouseEvent>
  ) => {
    console.log('click is happening', anchorEl);
    setAnchorEl(event.currentTarget);
    setDiscountPopupOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setDiscountPopupOpen(false);
    props?.setOpenDiscountForRowIndex?.(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  const loggedInUserType = useGetLoggedInUserType();
  const isUserAllowedToEditDiscount =
    useGetIsUserPermitted(['sales_order_price_edit']) &&
    loggedInUserType !== 'distributor';

  const discountValue = React.useMemo(() => {
    if (discountDetails?.lineDiscount?.discountType === 'percent') {
      return `${discountDetails?.lineDiscount?.discount}%`;
    } else {
      return getFormattedAmount(
        Number(discountDetails?.lineDiscount?.discount),
        true
      );
    }
  }, [discountDetails]);

  React.useEffect(() => {
    if (typeof showPopOver === 'boolean') {
      if (showPopOver) {
        setDiscountPopupOpen(true);
        if (props?.discountRef) {
          setAnchorEl(props?.discountRef?.current);
        }
      } else {
        handleClose();
      }
    }
  }, [props?.discountRef, showPopOver]);

  const discountRender = () => {
    let isDiscountApplied = false;
    if (Number(discountDetails?.lineDiscount?.discount) > 0) {
      isDiscountApplied = true;
    }
    if (!isDiscountApplied)
      return (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          {props?.customButton ? (
            props?.customButton(handleOpen)
          ) : (
            <Button
              sx={{
                ...theme.fontConfig.regular,
                color: '#0067FF',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                justifyContent: 'flex-start',
                textTransform: 'none',
                gap: '2px',
                padding: 0,
                minWidth: 'auto',
                backgroundColor: 'transparent',

                '&:hover': {
                  backgroundColor: 'transparent',
                },

                '&:active': {
                  backgroundColor: 'transparent',
                },

                '&.Mui-focusVisible': {
                  backgroundColor: 'transparent',
                },
              }}
              className="comms-font-size-small"
              onClick={handleOpen}
            >
              {/* <img
                src={SHARED_SVGS.AddCircleBlueOutlined}
                style={{ marginRight: 4 }}
                alt=""
              /> */}
              <CustomSvg
                svg={SHARED_SVGS.AddCircleBlueOutlinedComp}
                height={16}
                width={16}
                colors={{
                  fill: '#0067FF',
                }}
              />
              Add Discount
            </Button>
          )}
        </div>
      );
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            ...theme.fontConfig.regular,
            color: '#5B3EF4',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {/* <img src={SHARED_SVGS.DiscountIcon} alt="" height={14} width={14} /> */}
          <span
            style={{
              color: '#2ABB7F',
              display: 'flex',
              fontSize: 14,
            }}
          >
            {discountValue}
          </span>
          <div
            ref={props?.discountRef}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <SHARED_SVGS.EditIconNew
              color={'#0067FF'}
              height={16}
              width={16}
              onClick={handleOpen}
            />
          </div>
        </div>
        <SHARED_SVGS.DeleteIcon
          color={'#DD360C'}
          height={16}
          width={16}
          onClick={() => {
            handleApplyDiscount({
              discount: 0,
              discountType: 'percent',
            });
          }}
        />
      </div>
    );
  };

  return (
    <>
      {discountPopupOpen && (
        <DiscountPopupNew
          setDiscountPopupOpen={() => {
            setDiscountPopupOpen(false);
          }}
          discountPopupOpen={discountPopupOpen}
          handleClose={handleClose}
          handleApplyDiscount={(data) => {
            handleApplyDiscount(data);
            handleClose();
          }}
          discountDetails={discountDetails}
          anchorEl={anchorEl}
          id={id}
          isDiscountApplied={
            Number(discountDetails?.lineDiscount?.discount) > 0
          }
        />
      )}
      {isUserAllowedToEditDiscount && discountRender()}
    </>
  );
}
