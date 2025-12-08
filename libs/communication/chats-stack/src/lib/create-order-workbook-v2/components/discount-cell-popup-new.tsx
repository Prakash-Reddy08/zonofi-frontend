import { Button, Divider, MenuItem, Popover, Select } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { Image } from 'react-native';
import { PopupActions } from 'reactjs-popup/dist/types';
import {
  getCurrencySign,
  toMajorCurrency,
  toMinorCurrency,
} from '@zonofi/common';

export interface IDiscountCellPopupNew {
  ref?: React.Ref<PopupActions>;
  children?: JSX.Element;
  discountPopupOpen: boolean;
  setDiscountPopupOpen: (val: boolean) => void;
  handleApplyDiscount: (data: any) => void;
  discountDetails: any;
  anchorEl: SVGSVGElement | HTMLButtonElement | null;
  id?: string;
  handleClose: () => void;
  isDiscountApplied: boolean;
}

export default function DiscountCellPopupNew({
  discountPopupOpen,
  setDiscountPopupOpen,
  handleApplyDiscount,
  discountDetails,
  anchorEl,
  id,
  handleClose,
  isDiscountApplied,
}: IDiscountCellPopupNew) {
  const { theme } = React.useContext(ThemeContext);
  const [discountInputValue, setDiscountInputValue] =
    React.useState<string>('');
  const [discountType, setDiscountType] = React.useState<'percent' | 'direct'>(
    'percent'
  );

  const popoverRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Initialize discount values from existing discount
  React.useEffect(() => {
    if (discountDetails.lineDiscount?.discount) {
      const existingDiscount = discountDetails.lineDiscount;
      setDiscountType(existingDiscount.discountType as 'percent' | 'direct');
      setDiscountInputValue(String(existingDiscount.discount));
    } else {
      setDiscountInputValue('');
    }
  }, [discountDetails]);

  // Auto-focus input when popover opens
  React.useEffect(() => {
    if (discountPopupOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 100);
    }
  }, [discountPopupOpen]);

  const itemTotalPrice = React.useMemo(() => {
    return (discountDetails?.oldPrice || 0) * (discountDetails?.quantity || 0);
  }, [discountDetails]);

  // Parse discount value as number
  const discountValue = React.useMemo(() => {
    const parsed = Number(discountInputValue);
    return isNaN(parsed) || discountInputValue === '' ? 0 : parsed;
  }, [discountInputValue]);

  // Calculate discount per unit for direct discount type
  const discountPerUnit = React.useMemo(() => {
    if (discountType !== 'direct' || discountDetails.quantity === 0) {
      return 0;
    }
    return discountValue / discountDetails.quantity;
  }, [discountValue, discountType, discountDetails.quantity]);

  // Calculate new price per unit after discount
  const newPricePerUnit = React.useMemo(() => {
    const oldPrice = discountDetails.oldPrice;

    if (discountType === 'percent') {
      // Percentage discount
      return oldPrice - oldPrice * discountValue * 0.01;
    } else {
      // Direct discount - subtract per unit discount
      return Math.max(0, oldPrice - toMinorCurrency(discountPerUnit));
    }
  }, [discountDetails.oldPrice, discountType, discountValue, discountPerUnit]);

  // Calculate inline total (new price * quantity)
  const inlineTotal = React.useMemo(() => {
    return toMajorCurrency(newPricePerUnit * discountDetails.quantity);
  }, [newPricePerUnit, discountDetails.quantity]);

  // Calculate discount amount to display
  const discountAmountDisplay = React.useMemo(() => {
    if (discountType === 'percent') {
      return `${discountValue} %`;
    } else {
      return discountPerUnit;
    }
  }, [discountType, discountValue, discountPerUnit]);

  // Validation: Check if discount is valid
  const isValidDiscount = React.useMemo(() => {
    if (!discountInputValue || discountValue <= 0) return false;

    if (discountType === 'percent') {
      return discountValue > 0 && discountValue <= 100;
    } else {
      // For direct discount, check if it doesn't exceed total price
      const maxDiscount = itemTotalPrice;
      return discountValue > 0 && discountValue <= toMajorCurrency(maxDiscount);
    }
  }, [discountInputValue, discountValue, discountType, itemTotalPrice]);

  // Check if inline total is valid (not negative)
  const isInlineTotalValid = React.useMemo(() => {
    return parseFloat(String(inlineTotal)) >= 0;
  }, [inlineTotal]);

  const handleDiscountTypeChange = React.useCallback(
    (newType: 'percent' | 'direct') => {
      setDiscountType(newType);
      setDiscountInputValue('');
    },
    []
  );

  const handleInputChange = React.useCallback((value: string) => {
    // Allow empty string or valid numbers (including decimals)
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setDiscountInputValue(value);
    }
  }, []);

  const handleApply = React.useCallback(() => {
    if (!isValidDiscount || !isInlineTotalValid) return;

    const finalDiscount =
      discountType === 'percent'
        ? Number(discountValue) // Percent as-is
        : toMinorCurrency(Number(discountValue)); // Convert to minor currency

    handleApplyDiscount({
      discount: finalDiscount,
      discountType: discountType,
    });
  }, [
    isValidDiscount,
    isInlineTotalValid,
    discountValue,
    discountType,
    handleApplyDiscount,
  ]);

  // Handle keyboard events inside popover
  const handlePopoverKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      // Prevent event from bubbling to AG-Grid
      e.stopPropagation();

      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        setDiscountPopupOpen(false);
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        handleApply();
        return;
      }

      // Handle Tab navigation within popover (circular)
      if (e.key === 'Tab') {
        const focusableElements = popoverRef.current?.querySelectorAll(
          'input:not([disabled]), button:not([disabled]), select:not([disabled]), [tabindex="0"]:not([disabled])'
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[
          focusableElements.length - 1
        ] as HTMLElement;

        if (e.shiftKey) {
          // Shift + Tab (backwards)
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab (forwards)
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    },
    [handleApply, handleClose, setDiscountPopupOpen]
  );

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      handlePopoverKeyDown(e);
    },
    [handlePopoverKeyDown]
  );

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
        {isDiscountApplied ? 'Edit Discount' : 'Add Discount'}
      </div>
      <div
        onClick={() => {
          handleClose();
          setDiscountPopupOpen(false);
        }}
        tabIndex={0}
        role="button"
        aria-label="Close"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            handleClose();
            setDiscountPopupOpen(false);
          }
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
        />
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
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={discountType}
          label="Discount Type"
          onChange={(e) =>
            handleDiscountTypeChange(e.target.value as 'percent' | 'direct')
          }
          onKeyDown={handlePopoverKeyDown}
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

            '&.Mui-focused': {
              backgroundColor: '#E6F0FF',
            },

            '& .MuiSelect-select:focus': {
              backgroundColor: 'transparent',
            },
            '& .MuiOutlinedInput-input.Mui-focused': {
              backgroundColor: 'transparent',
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
              {getCurrencySign()}
            </em>
          </MenuItem>
        </Select>
        <input
          ref={inputRef}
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
            width: 150,
          }}
          type="number"
          value={discountInputValue}
          autoFocus={true}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          min={0}
          step={discountType === 'percent' ? '1' : '0.01'}
        />
      </div>
    </div>
  );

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
        <div>Old Price</div>
        <div>{toMajorCurrency(discountDetails.oldPrice)}</div>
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
        <div>Discount</div>
        <div>{discountAmountDisplay}</div>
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
        <div>New Price</div>
        <div>{toMajorCurrency(newPricePerUnit)}</div>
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
        <div>Quantity</div>
        <div>{discountDetails.quantity}</div>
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
        <div>Inline Total</div>
        <div>{inlineTotal}</div>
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
            !isValidDiscount || !isInlineTotalValid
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
        disabled={!isValidDiscount || !isInlineTotalValid}
        onClick={handleApply}
        onKeyDown={handleKeyDown}
      >
        Apply
      </Button>
    </div>
  );

  return (
    <Popover
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      open={discountPopupOpen}
      anchorEl={anchorEl}
      id={id}
      onClose={() => {
        handleClose();
      }}
      disableAutoFocus={false}
      disableEnforceFocus={false}
      disableRestoreFocus={false}
    >
      <div
        ref={popoverRef}
        onKeyDown={handlePopoverKeyDown}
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
