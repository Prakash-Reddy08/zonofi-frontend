import React, { useEffect, useRef, useState, useMemo } from 'react';
import './slider.scss';

export interface SliderProps {
  divisions: number;
  maxValue: number;
  disableFloat?: boolean;
  customSliderPin?: React.ReactElement;
  sliderStyle?: React.CSSProperties;
  sliderClassName?: string;
  onChange?: (value: number) => void;
  sliderValueDisplayClassName?: string;
  sliderMarkingsClassName?: string;
  sliderMarkingsTextClassName?: string;
  formatLabel?: (value: number) => string;
  setOrdersPerQuarter?: (value: number) => void;
  defaultValue?: number;
  onUpdatePlan?: (ordersPerQuarter: number) => void;
}

export const Slider: React.FC<SliderProps> = ({
  divisions,
  maxValue,
  disableFloat = false,
  customSliderPin,
  sliderStyle,
  sliderClassName = '',
  onChange,
  sliderValueDisplayClassName,
  sliderMarkingsClassName,
  sliderMarkingsTextClassName,
  formatLabel,
  setOrdersPerQuarter,
  defaultValue,
  onUpdatePlan,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(866);

  const [pinPosition, setPinPosition] = useState(
    defaultValue * ((width || 866) / maxValue)
  );

  const values = useMemo(() => {
    return Array.from(
      { length: divisions },
      (_, i) => ((i + 1) * maxValue) / divisions
    );
  }, [divisions, maxValue]);

  const division = width / divisions;

  const currentValue = (maxValue / width) * pinPosition;
  const displayValue = disableFloat
    ? Math.round(currentValue)
    : currentValue.toFixed(2);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    const slider = sliderRef.current;
    if (!slider) return;

    const rect = slider.getBoundingClientRect();
    const sliderLeft = rect.left;
    const sliderWidth = rect.width;

    const onMouseMove = (moveEvent: MouseEvent) => {
      let newLeft = moveEvent.clientX - sliderLeft;
      newLeft = Math.max(0, Math.min(newLeft, sliderWidth)); // Clamp to bounds
      setPinPosition(newLeft);
      setOrdersPerQuarter((maxValue / width) * newLeft);
      const value = (maxValue / sliderWidth) * newLeft;
      onChange?.(
        disableFloat ? Math.round(value) : parseFloat(value.toFixed(2))
      );
      onUpdatePlan(
        disableFloat ? Math.round(value) : parseFloat(value.toFixed(2))
      );
    };

    const finalize = (moveEvent: MouseEvent) => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', finalize);
      let currentLeft = moveEvent.clientX - sliderLeft;
      currentLeft = Math.max(0, Math.min(currentLeft, sliderWidth));
      setPinPosition(currentLeft);
      setOrdersPerQuarter((maxValue / width) * currentLeft);
      const value = (maxValue / sliderWidth) * currentLeft;
      onUpdatePlan(
        disableFloat ? Math.round(value) : parseFloat(value.toFixed(2))
      );
      document.removeEventListener('mouseleave', finalize);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', finalize);
    document.addEventListener('mouseleave', finalize);
  };

  useEffect(() => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      setWidth(rect.width);
    }
  }, [sliderRef.current]);

  return (
    <div
      className={`slider ${sliderClassName}`}
      ref={sliderRef}
      style={sliderStyle}
    >
      {values.map((val, idx) => (
        <div
          key={idx}
          className={`slider-markings ${
            sliderMarkingsClassName ? sliderMarkingsClassName : ''
          }`}
          style={{ left: `${division * (idx + 1)}px` }}
        />
      ))}
      {values.map((val, idx) => (
        <>
          {idx === 0 && (
            <span
              key={idx}
              className={`slider-markings-text ${
                sliderMarkingsTextClassName ? sliderMarkingsTextClassName : ''
              }`}
              style={{ left: `${division * idx}px`, top: '15px' }}
            >
              0
            </span>
          )}
          <span
            key={idx}
            className={`slider-markings-text ${
              sliderMarkingsTextClassName ? sliderMarkingsTextClassName : ''
            }`}
            style={{ left: `${division * (idx + 1)}px`, top: '15px' }}
          >
            {`${(val / 1000).toFixed(0)}k`}
          </span>
        </>
      ))}

      {customSliderPin ? (
        React.cloneElement(customSliderPin, {
          style: {
            left: `${pinPosition}px`,
            ...(customSliderPin.props.style || {}),
          },
          onMouseDown: handleMouseDown,
        })
      ) : (
        <div
          className="slider-pin"
          onMouseDown={handleMouseDown}
          style={{ left: `${pinPosition}px` }}
        >
          <div className="slider-pin-value-arrow" />
          <span
            className={`slider-pin-value ${
              sliderValueDisplayClassName ? sliderValueDisplayClassName : ''
            }`}
          >
            {formatLabel ? formatLabel(Number(displayValue)) : displayValue}
          </span>
        </div>
      )}
    </div>
  );
};
