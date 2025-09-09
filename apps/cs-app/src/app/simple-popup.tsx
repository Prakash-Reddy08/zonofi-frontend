import React, { useEffect, useRef } from 'react';

interface SimplePopupProps {
  open: boolean;
  anchor: HTMLElement | null;
  children: React.ReactNode;
  placement?: 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start';
  offset?: number;
  style?: React.CSSProperties;
}

export const SimplePopup: React.FC<SimplePopupProps> = ({
  open,
  anchor,
  children,
  placement = 'top-end',
  offset = 8,
  style = {},
}) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !anchor || !popupRef.current) return undefined;

    const updatePosition = () => {
      if (!anchor || !popupRef.current) return;

      const anchorRect = anchor.getBoundingClientRect();
      const popup = popupRef.current;

      let top = 0;
      let left = 0;

      switch (placement) {
        case 'top-end':
          top = anchorRect.top - offset;
          left = anchorRect.right;
          popup.style.transform = 'translate(-100%, -100%)';
          break;
        case 'top-start':
          top = anchorRect.top - offset;
          left = anchorRect.left;
          popup.style.transform = 'translate(0, -100%)';
          break;
        case 'bottom-end':
          top = anchorRect.bottom + offset;
          left = anchorRect.right;
          popup.style.transform = 'translate(-100%, 0)';
          break;
        case 'bottom-start':
          top = anchorRect.bottom + offset;
          left = anchorRect.left;
          popup.style.transform = 'translate(0, 0)';
          break;
      }

      popup.style.position = 'fixed';
      popup.style.top = `${top}px`;
      popup.style.left = `${left}px`;
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, anchor, placement, offset]);

  if (!open) return null;

  return (
    <div
      ref={popupRef}
      style={{
        position: 'fixed',
        zIndex: 10001,
        pointerEvents: 'auto',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
