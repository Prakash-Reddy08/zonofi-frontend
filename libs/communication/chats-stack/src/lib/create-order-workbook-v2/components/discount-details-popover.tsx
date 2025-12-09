import { Button } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import {
  useGetLoggedInUserType,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import DiscountCellPopupNew from './discount-cell-popup-new';

export interface DiscountDetailsPopoverProps {
  handleApplyDiscount: (data: any) => void;
  handleRemoveDiscount?: any;
  discountDetails: any;
  customButton?: (handleOpen: any) => any;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function DiscountDetailsPopover(props: DiscountDetailsPopoverProps) {
  const { theme } = React.useContext(ThemeContext);
  const { discountDetails, handleApplyDiscount, isOpen, onOpen, onClose } =
    props;

  const [anchorEl, setAnchorEl] = React.useState<
    HTMLButtonElement | SVGSVGElement | null
  >(null);

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const editIconRef = React.useRef<HTMLDivElement>(null);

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

  const isDiscountApplied = Number(discountDetails?.lineDiscount?.discount) > 0;

  const handleOpen = (
    event:
      | React.MouseEvent<HTMLButtonElement>
      | React.MouseEvent<SVGSVGElement, MouseEvent>
  ) => {
    setAnchorEl(event.currentTarget);
    onOpen();
  };

  const handleClose = () => {
    setAnchorEl(null);
    onClose();
  };

  // Sync anchorEl with isOpen prop
  React.useEffect(() => {
    if (isOpen) {
      if (buttonRef.current) {
        setAnchorEl(buttonRef.current);
      } else if (editIconRef.current) {
        setAnchorEl(editIconRef.current as any);
      }
    } else {
      setAnchorEl(null);
    }
  }, [isOpen]);

  // Handle keyboard events on button/icon
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      if (!isOpen) {
        if (buttonRef.current) {
          setAnchorEl(buttonRef.current);
        } else if (editIconRef.current) {
          setAnchorEl(editIconRef.current as any);
        }
        onOpen();
      }
    }
  };

  const discountRender = () => {
    if (!isDiscountApplied)
      return (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          {props?.customButton ? (
            props?.customButton(handleOpen)
          ) : (
            <Button
              ref={buttonRef}
              tabIndex={0}
              style={{
                ...theme.fontConfig.regular,
                color: '#0067FF',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                textTransform: 'none',
                minWidth: 'initial',
              }}
              className="comms-font-size-small"
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
            >
              <img src={SHARED_SVGS.DiscountTag} alt="" />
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
          <img src={SHARED_SVGS.DiscountIcon} alt="" height={15} width={15} />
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
            ref={editIconRef}
            tabIndex={0}
            role="button"
            aria-label="Edit discount"
            onKeyDown={handleKeyDown}
          >
            <SHARED_SVGS.EditIcon
              color={'#0067FF'}
              height={13}
              width={14}
              onClick={handleOpen}
            />
          </div>
        </div>
        <div
          tabIndex={0}
          role="button"
          aria-label="Remove discount"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              handleApplyDiscount({
                discount: 0,
                discountType: 'percent',
              });
            }
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          <SHARED_SVGS.DeleteIcon
            color={'#DD360C'}
            height={17}
            width={18}
            onClick={() => {
              handleApplyDiscount({
                discount: 0,
                discountType: 'percent',
              });
            }}
          />
        </div>
      </div>
    );
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  return (
    <>
      {isOpen && (
        <DiscountCellPopupNew
          setDiscountPopupOpen={handleClose}
          discountPopupOpen={isOpen}
          handleClose={handleClose}
          handleApplyDiscount={(data) => {
            handleApplyDiscount(data);
            handleClose();
          }}
          discountDetails={discountDetails}
          anchorEl={anchorEl}
          id={id}
          isDiscountApplied={isDiscountApplied}
        />
      )}
      {isUserAllowedToEditDiscount && discountRender()}
    </>
  );
}
