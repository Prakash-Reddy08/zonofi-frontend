import React, { PropsWithChildren } from 'react';

type SwipeableCardButtonProps = PropsWithChildren<{
  onPress: () => void;
}>;

export const BUTTON_WIDTH = 80;

export const SwipeableCardButton: React.FC<SwipeableCardButtonProps> = ({
  children,
  onPress,
}) => {
  return (
    <button
      className="swipe-btn"
      style={{ width: BUTTON_WIDTH }}
      onClick={onPress}
    >
      {children}
    </button>
  );
};
