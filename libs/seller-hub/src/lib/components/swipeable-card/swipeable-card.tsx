import React, { PropsWithChildren } from 'react';
import './swipeable-card.scss';
import { BUTTON_WIDTH, SwipeableCardButton } from './swipeable-card-button';
import { SwipeButtons, useSwipeableCard } from './use-swipeable-card';

interface SwipeableCardProps {
  leftButtons?: SwipeButtons[];
  rightButtons?: SwipeButtons[];
  className?: string;
  swipeableClassName?: string;
}

type Props = PropsWithChildren<SwipeableCardProps>;

export const SwipeableCard: React.FC<Props> = ({
  children,
  className = '',
  swipeableClassName = '',
  leftButtons = [],
  rightButtons = [],
}) => {
  const {
    translateX,
    resetCard,
    isDragging,
    handleTouchStart,
    handleTouchEnd,
    handleTouchMove,
  } = useSwipeableCard({ leftButtons, rightButtons });

  return (
    <div className={`swipeable-card-container ${swipeableClassName}`}>
      <div
        className="buttons-container left"
        style={{
          display: translateX <= 0 ? 'none' : 'flex',
          width: leftButtons.length * BUTTON_WIDTH,
        }}
      >
        {leftButtons.map(({ element, onPress }) => (
          <SwipeableCardButton
            onPress={() => {
              onPress();
              resetCard();
            }}
          >
            {element}
          </SwipeableCardButton>
        ))}
      </div>
      <div
        className="buttons-container right"
        style={{
          display: translateX >= 0 ? 'none' : 'flex',
          width: rightButtons.length * BUTTON_WIDTH,
        }}
      >
        {rightButtons.map(({ element, onPress }) => (
          <SwipeableCardButton
            onPress={() => {
              onPress();
              resetCard();
            }}
          >
            {element}
          </SwipeableCardButton>
        ))}
      </div>
      <div
        className={className}
        style={{
          transform: `translateX(${translateX}px)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.25s cubic-bezier(.2,1,.3,1)',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {children}
      </div>
    </div>
  );
};
