import { Button } from '@mui/material';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';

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
  styles?:  React.CSSProperties;
}

interface DualButtonProps {
  primary: ButtonProps;
  secondary?: ButtonProps;
}

export const DualButton = (props: DualButtonProps) => {
  const { primary, secondary = null } = props;
  const { theme } = useContext(ThemeContext);
  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button
        onClick={() => {
          primary.onClick();
        }}
        style={{
          ...theme.fontConfig.regular,
          fontSize: primary.fontSize || '14px',
          color: primary.fontColor || 'white',
          padding: '4px 12px',
          ...(primary.height ? {height: primary.height}: {}),
          width: primary.width || '150px',
          borderRadius: primary.borderRadius || '8px',
          backgroundColor: primary.backgroundColor || '#32A7E8',
          boxShadow: 'none',
          textTransform: 'capitalize',
          border: primary.border,
          ...(primary?.styles ? primary?.styles: {}),
    
        }}
        disabled={primary.disabled}
      >
        {primary.icon && primary.icon} 
        {primary.text}
      </Button>
      {secondary && (
        <Button
          onClick={() => secondary?.onClick()}
          style={{
            ...theme.fontConfig.regular,
            fontSize: secondary.fontSize || '14px',
            color: secondary.fontColor || 'white',
            padding: '4px 12px',
            width: secondary.width || '150px',
            borderRadius: primary.borderRadius || '8px',
            backgroundColor: secondary.backgroundColor || '#DCDFE4',
            boxShadow: 'none',
            textTransform: 'capitalize',
            border: secondary.border,
            ...(secondary?.styles ? primary?.styles: {}),
          }}
          disabled={secondary.disabled}
        >
          {secondary.text}
        </Button>
      )}
    </div>
  );
};
