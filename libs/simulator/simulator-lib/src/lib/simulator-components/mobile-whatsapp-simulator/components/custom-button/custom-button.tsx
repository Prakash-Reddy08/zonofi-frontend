import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import './custom-button.scss';

export interface CustomButtonProps {
  label?: string;

  variant?:
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'primaryDanger'
    | 'secondaryDanger'
    | 'ghostDanger';

  size?: 'large' | 'medium' | 'small' | 'extraSmall';

  shape?: 'squared' | 'rounded';

  disabled?: boolean;

  isLoading?: boolean;

  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;

  style?: React.CSSProperties;

  className?: string;

  startIcon?: React.ReactNode;

  endIcon?: React.ReactNode;

  type?: 'button' | 'submit' | 'reset';
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  label = 'Button',
  variant = 'primary',
  size = 'medium',
  shape = 'squared',
  disabled = false,
  isLoading = false,
  onClick,
  style = {},
  className = '',
  startIcon,
  endIcon,
  type = 'button',
  onKeyDown,
}) => {
  const getButtonClass = () => {
    let baseClass = `custom-button custom-button--${variant}`;
    baseClass += ` custom-button--${size}`;
    baseClass += ` custom-button--${shape}`;
    if (disabled || isLoading) baseClass += ' custom-button--disabled';
    if (className) baseClass += ` ${className}`;
    return baseClass;
  };

  const loaderSize = size === 'large' ? 30 : size === 'small' ? 15 : 20;
  // const loaderColor =
  //     variant === 'secondary' ? 'primary' : variant === 'ghost' ? 'primary' : variant === 'secondaryDanger' ? 'primaryDanger' : variant === 'ghostDanger' ? 'primaryDanger' : 'inherit';
  const loaderColor =
    variant === 'secondary' || variant === 'ghost'
      ? '#32a7e8'
      : variant === 'secondaryDanger' || variant === 'ghostDanger'
        ? '#dd360c'
        : '#ffffff';

  return (
    <button
      type={type}
      className={getButtonClass()}
      style={style}
      onClick={!disabled && !isLoading ? onClick : undefined}
      disabled={disabled}
      aria-disabled={disabled}
      onKeyDown={onKeyDown}
    >
      {isLoading ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CircularProgress
            size={loaderSize}
            // color={loaderColor}
            style={{ color: loaderColor }}
            className="custom-button__loader"
          />
          {/* <span className="custom-button__label">{label}</span> */}
        </div>
      ) : (
        <>
          {startIcon && (
            <span className="custom-button__start-icon">{startIcon}</span>
          )}
          {label?.trim() && (
            <span className="custom-button__label">{label}</span>
          )}
          {endIcon && (
            <span className="custom-button__end-icon">{endIcon}</span>
          )}
        </>
      )}
    </button>
  );
};

export default CustomButton;
