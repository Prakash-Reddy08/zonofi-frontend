import React, { useEffect, useState, useRef } from 'react';

interface CustomSwipeableDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxHeight?: string;
  backdrop?: boolean;
}

export const CustomSwipeableDrawer: React.FC<CustomSwipeableDrawerProps> = ({
  open,
  onClose,
  children,
  maxHeight = '50%',
  backdrop = true,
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
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            opacity: open ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
            zIndex: 999,
          }}
          onClick={onClose}
        />
      )}

      <div
        ref={drawerRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: maxHeight,
          backgroundColor: 'white',
          borderTopLeftRadius: '16px',
          borderTopRightRadius: '16px',
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.15)',
          transform: `translateY(${translateY}%)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-in-out',
          zIndex: 1000,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {/* Drag Handle */}
        <div
          style={{
            width: '40px',
            height: '4px',
            backgroundColor: '#ccc',
            borderRadius: '2px',
            margin: '8px auto',
            cursor: 'grab',
          }}
        />

        {/* Content */}
        <div
          style={{
            height: 'calc(100% - 20px)',
            overflow: 'auto',
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
};
