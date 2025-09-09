import React, { useEffect, useState, useRef } from 'react';
import './custom-swipeable-drawer.scss';

interface CustomSwipeableDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  height?: string;
  maxHeight?: string;
  backdrop?: boolean;
  showHandle?: boolean;
}

export const CustomSwipeableDrawer: React.FC<CustomSwipeableDrawerProps> = ({
  open,
  onClose,
  children,
  height,
  maxHeight = '50%',
  backdrop = true,
  showHandle = true,
}) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startY, setStartY] = useState<number>(0);
  const [translateY, setTranslateY] = useState<number>(0);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    e.preventDefault();
    const touch = e.touches[0];
    const deltaY = touch.clientY - startY;

    if (deltaY > 0) {
      const percentage = (deltaY / window.innerHeight) * 100;
      setTranslateY(Math.min(percentage, 100));
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);

    if (translateY > 30) {
      setTranslateY(100);
      setTimeout(onClose, 300);
    } else {
      setTranslateY(0);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartY(e.clientY);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    e.preventDefault();
    const deltaY = e.clientY - startY;

    if (deltaY > 0) {
      const percentage = (deltaY / window.innerHeight) * 100;
      setTranslateY(Math.min(percentage, 100));
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;

    setIsDragging(false);

    if (translateY > 30) {
      setTranslateY(100);
      setTimeout(onClose, 300);
    } else {
      setTranslateY(0);
    }
  };

  useEffect(() => {
    if (open) {
      setTranslateY(0);
    } else {
      setTranslateY(100);
    }
  }, [open]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (!open && translateY === 100) return null;

  return (
    <>
      {backdrop && (
        <div
          className="custom-swipeable-drawer-backdrop"
          style={{
            opacity: open ? 1 : 0,
          }}
          onClick={onClose}
        />
      )}

      <div
        className="custom-swipeable-drawer-body"
        ref={drawerRef}
        style={{
          ...(height ? { height: height } : {}),
          maxHeight: maxHeight,
          transform: `translateY(${translateY}%)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-in-out',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {showHandle && <div className="custom-swipeable-drawer-body-handle" />}

        {/* Content */}
        <div className="custom-swipeable-drawer-body-content">{children}</div>
      </div>
    </>
  );
};
