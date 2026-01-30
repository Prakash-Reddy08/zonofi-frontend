import { Button } from '@mui/material';
import React from 'react';
import { SHARED_SVGS, CustomSvg, LoadingSpinner } from '@zonofi/shared';
import { TailSpin } from 'react-loader-spinner';

interface ButtonProps {
  /**
   * Provide the Name of the button;
   */
  text: string;
  /**
   * Callback function to be called on click of the button.
   */
  onClick: () => void;
  /**
   * Button font size. by default 14px is given for both button.
   */
  fontSize?: string;
  /**
   * Button text color. By default white color is given,
   */
  fontColor?: string;
  /**
   * Button background color. By default color #32A7E8 for primary and #DCDFE4 for secondary button is given.
   */
  backgroundColor?: string;
  /**
   * Width of the button. by default 150px is given for both butotn
   */
  width?: string;

  height?: string;
  /**
   * disabled button. By default false is given.
   */
  disabled?: boolean;
  /**
   * Border for the button.
   */
  border?: string;
  borderRadius?: string;
  icon?: any;
  endIcon?: any;
  styles?: React.CSSProperties;
  font?: 'regular' | 'semibold' | 'bold';
  isLoading?: boolean;
  loadingText?: string;
  showTick?: boolean;
  isSendButton?: boolean;
  showArrow?: boolean;
}

interface DualButtonProps {
  primary: ButtonProps;
  secondary?: ButtonProps;
  buttonStyles?: React.CSSProperties;
  customClassName?: string;
}

export const DualButton = (props: DualButtonProps) => {
  const { primary, secondary = null } = props;
  const font =
    primary.font === 'regular'
      ? 'primary-font-regular'
      : primary.font === 'semibold'
        ? 'primary-font-semibold'
        : 'primary-font-bold';
  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        ...(props?.buttonStyles ? props?.buttonStyles : {}),
      }}
      className={props?.customClassName || ''}
    >
      {/* {primary.isLoading  && <LoadingSpinner size={'small'} /> } */}
      {/* uploading customers */}
      <Button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          primary.onClick();
        }}
        startIcon={
          props?.primary?.showTick && <img src={SHARED_SVGS.TickDoneCheck} />
        }
        className={`${primary?.font ? font : 'primary-font-regular'} campaign-btn`}
        style={{
          fontSize: primary.fontSize || '14px',
          color: primary.disabled
            ? 'rgba(0, 0, 0, 0.26)'
            : primary.fontColor || 'white',
          padding: '8px 12px',
          ...(primary.height ? { height: primary.height } : {}),
          width: primary.width || 'auto',
          borderRadius: primary.borderRadius || '8px',
          backgroundColor: primary.disabled
            ? 'rgba(0, 0, 0, 0.12)'
            : primary.backgroundColor || '#32A7E8',
          boxShadow: 'none',
          textTransform: 'capitalize',
          border: primary.border,
          cursor: primary.disabled ? 'not-allowed' : 'pointer',
          opacity: primary.disabled ? 0.6 : 1,
          ...(primary?.styles ? primary?.styles : {}),
        }}
        disabled={primary.disabled}
        endIcon={
          props?.primary?.isSendButton ? (
            <div style={{ marginLeft: 4, marginTop: 3 }}>
              <CustomSvg
                svg={SHARED_SVGS.SendArrowComponent}
                colors={{
                  fill: '#FFF',
                }}
                height={20}
                width={20}
              />
            </div>
          ) : (
            props?.primary?.showArrow && (
              <div style={{ marginLeft: 4, marginTop: 3 }}>
                <img src={SHARED_SVGS.ArrowRightWhite} alt="" />
              </div>
            )
          )
        }
      >
        {primary.isLoading ? (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <TailSpin
              height={25}
              color="#fff"
              width={25}
              wrapperStyle={{
                padding: '8px',
              }}
            />
            <div style={{ fontSize: 14 }} className="primary-font-regular">
              {primary?.loadingText}
            </div>
          </div>
        ) : (
          <>
            {primary.icon && primary.icon}
            {primary.text}
            {primary.endIcon && primary.endIcon}
          </>
        )}
      </Button>
      {secondary && (
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            secondary?.onClick();
          }}
          className={`${primary?.font ? font : 'primary-font-regular'}`}
          style={{
            fontSize: secondary.fontSize || '14px',
            color: secondary.disabled
              ? 'rgba(0, 0, 0, 0.26)'
              : secondary.fontColor || 'white',
            padding: '8px 12px',
            width: secondary.width || 'auto',
            borderRadius: primary.borderRadius || '8px',
            backgroundColor: secondary.disabled
              ? 'rgba(0, 0, 0, 0.12)'
              : secondary.backgroundColor || '#DCDFE4',
            boxShadow: 'none',
            textTransform: 'capitalize',
            border: secondary.border,
            cursor: secondary.disabled ? 'not-allowed' : 'pointer',
            opacity: secondary.disabled ? 0.6 : 1,
            ...(secondary?.styles ? secondary?.styles : {}),
          }}
          disabled={secondary.disabled}
        >
          {secondary.icon && secondary.icon}
          {secondary.text}
        </Button>
      )}
    </div>
  );
};
