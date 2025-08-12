import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from 'react';
import './slider.scss';
import { SHARED_SVGS } from '@zonofi/shared';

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
  sliderMarkingFill?: string;
  sliderPinClassName?: string;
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
  sliderMarkingFill,
  sliderPinClassName,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(866);
  const [isDragging, setIsDragging] = useState(false);

  const [pinPosition, setPinPosition] = useState(
    defaultValue ? defaultValue * ((width || 866) / maxValue) : 0,
  );

  const values = useMemo(() => {
    return Array.from(
      { length: divisions },
      (_, i) => ((i + 1) * maxValue) / divisions,
    );
  }, [divisions, maxValue]);

  const division = width / divisions;

  const currentValue = (maxValue / width) * pinPosition;
  const displayValue = disableFloat
    ? Math.round(currentValue)
    : currentValue.toFixed(2);

  // Calculate value from position
  const calculateValue = useCallback(
    (position: number, sliderWidth: number) => {
      const value = (maxValue / sliderWidth) * position;
      return disableFloat ? Math.round(value) : parseFloat(value.toFixed(2));
    },
    [maxValue, disableFloat],
  );

  // Mouse Move handler
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      let newLeft = e.clientX - rect.left;
      newLeft = Math.max(0, Math.min(newLeft, rect.width)); // Clamp to bounds

      setPinPosition(newLeft);
      const value = calculateValue(newLeft, rect.width);
      setOrdersPerQuarter?.(value);
      onChange?.(value);
    },
    [isDragging, calculateValue, setOrdersPerQuarter, onChange],
  );

  // Mouse Up handler
  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      let finalLeft = e.clientX - rect.left;
      finalLeft = Math.max(0, Math.min(finalLeft, rect.width));

      setPinPosition(finalLeft);
      const finalValue = calculateValue(finalLeft, rect.width);
      setOrdersPerQuarter?.(finalValue);

      // Call onUpdatePlan only when dragging ends
      onUpdatePlan?.(finalValue);

      // Clean up
      setIsDragging(false);
    },
    [isDragging, calculateValue, setOrdersPerQuarter, onUpdatePlan],
  );

  // Mouse Down - Start dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  // Effect to manage global mouse events
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);

      // Cleanup function
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }

    // Return undefined when not dragging to satisfy TypeScript
    return undefined;
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Effect to handle slider width changes
  useEffect(() => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      setWidth(rect.width);
    }
  }, []);

  // Effect to handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (sliderRef.current) {
        const rect = sliderRef.current.getBoundingClientRect();
        setWidth(rect.width);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
        <React.Fragment key={`text-${idx}`}>
          {idx === 0 && (
            <span
              className={`slider-markings-text ${
                sliderMarkingsTextClassName ? sliderMarkingsTextClassName : ''
              }`}
              style={{ left: `${division * idx}px`, top: '15px' }}
            >
              0
            </span>
          )}
          <span
            className={`slider-markings-text ${
              sliderMarkingsTextClassName ? sliderMarkingsTextClassName : ''
            }`}
            style={{ left: `${division * (idx + 1)}px`, top: '15px' }}
          >
            {`${(val / 1000).toFixed(0)}k`}
          </span>
        </React.Fragment>
      ))}
      <div
        className={sliderMarkingFill || ''}
        style={{
          width: `${pinPosition}px`,
        }}
      />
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
          className={`slider-pin ${isDragging ? 'dragging' : ''} ${
            sliderPinClassName || ''
          }`}
          onMouseDown={handleMouseDown}
          style={{ left: `${pinPosition}px` }}
        >
          <div className="slider-pin-value-arrow"></div>
          <span
            className={`slider-pin-value ${
              sliderValueDisplayClassName ? sliderValueDisplayClassName : ''
            }`}
          >
            <img src={SHARED_SVGS?.CustomerCountIcon} alt="barIcon" />
            {formatLabel ? formatLabel(Number(displayValue)) : displayValue}
          </span>
        </div>
      )}
    </div>
  );
};
