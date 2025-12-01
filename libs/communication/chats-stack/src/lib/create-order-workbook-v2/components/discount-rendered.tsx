import { ICellRendererParams } from 'ag-grid-community';
import React, { useEffect, useRef, useState } from 'react';
import { DiscountDetailsPopover } from './discount-details-popover';

export const DiscountRenderer: React.FC<
  ICellRendererParams<any> & { context: any }
> = (props) => {
  const { data, context, eGridCell, node } = props;
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Focus the discount button/icon when cell gets focus
  useEffect(() => {
    const handleFocus = (event: FocusEvent) => {
      if (event.target === eGridCell && containerRef.current) {
        const focusableElement = containerRef.current.querySelector(
          'button, [tabindex="0"]'
        ) as HTMLElement;
        if (focusableElement) {
          focusableElement.focus();
        }
      }
    };

    eGridCell.addEventListener('focus', handleFocus);
    return () => {
      eGridCell.removeEventListener('focus', handleFocus);
    };
  }, [eGridCell]);

  // Handle keyboard events at cell level
  const handleCellKeyDown = (e: React.KeyboardEvent) => {
    // Prevent AG-Grid from handling keys when popover is open
    if (isPopoverOpen && (e.key === 'Tab' || e.key === 'Escape')) {
      e.stopPropagation();
    }
    if (e.key === 'Delete') {
      e.preventDefault();
      e.stopPropagation();
      context.onApplyDiscount(
        {
          discount: 0,
          discountType: 'percent',
        },
        data
      );
    }
    // Open popover on Enter
    if (e.key === 'Enter' && !isPopoverOpen) {
      e.preventDefault();
      e.stopPropagation();
      setIsPopoverOpen(true);
    }

    // Close popover on Escape
    if (e.key === 'Escape' && isPopoverOpen) {
      e.preventDefault();
      e.stopPropagation();
      handlePopoverClose();
    }
  };

  const handlePopoverClose = () => {
    setIsPopoverOpen(false);
    // Return focus to cell
    setTimeout(() => {
      const focusableElement = containerRef.current?.querySelector(
        'button, [tabindex="0"]'
      ) as HTMLElement;
      if (focusableElement) {
        focusableElement.focus();
      } else {
        eGridCell?.focus();
      }
    }, 0);
  };

  if (!data?.productVariantId) return <></>;

  return (
    <div
      ref={containerRef}
      onKeyDown={handleCellKeyDown}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <DiscountDetailsPopover
        handleApplyDiscount={(val) => {
          context.onApplyDiscount(val, data);
        }}
        discountDetails={{
          oldPrice: data?.price || 0,
          discount: data?.discount,
          newPrice: data?.discountedPrice || 0,
          quantity: data?.qty,
          lineDiscount: data?.discountType
            ? {
                discount: data?.discount?.toString() || '',
                discountType: data?.discountType,
              }
            : undefined,
        }}
        isOpen={isPopoverOpen}
        onOpen={() => setIsPopoverOpen(true)}
        onClose={handlePopoverClose}
      />
    </div>
  );
};
