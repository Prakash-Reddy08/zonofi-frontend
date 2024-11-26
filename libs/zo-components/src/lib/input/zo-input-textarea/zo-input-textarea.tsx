import React, { useContext } from 'react';
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import { ThemeContext } from '@zonofi/shared';
import { styled } from '@mui/system';

interface InputTextAreaProps {
  /** Title for the input text area */
  title?: string;
  /**
   * The placeholder text displayed inside the input field when it is empty.
   */
  placeholder?: string;
  /**
   * The current value of the input field.
   * This should be controlled by the parent component.
   */
  value?: string | any;
  /**
   * Maximum number of rows to display.
   */
  maxRows?: number;
  /**
   * Additional HTML attributes to be spread onto the input element.
   */
  inputTextAreaStyle?: React.CSSProperties;
  /**
   * onChange function to be called on onchange of input
   */
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  containerStyles?: React.CSSProperties;
}

const Textarea = styled(BaseTextareaAutosize)(
  ({ theme }) => `
    box-sizing: border-box;
    width: 100%;
    font-size: 14px;
    padding: 8px;
    color: #091E42;
    background: #fff;
    border-radius: 4px;
    border: 1px solid #626F86;
    resize: none;

     &::placeholder {
      color: #BFC0C2;
      opacity: 1;
      fontSize: 14px;
      fontFamily: Segoe-UI;
      fontWeight: 400;
    }
    &:hover {
      border-color: none;
    }
    &:focus {
      border-color: #33A7E8;
    }
    &:focus-visible {
      outline: 0;
    }
  `
);

export const ZoInputTextArea = (props: InputTextAreaProps) => {
  const { onChange, inputTextAreaStyle, placeholder, maxRows, value, title, containerStyles } =
    props;
  const { theme } = useContext(ThemeContext);

  const styleContainer = {
    ...theme.fontConfig.regular,
    height: '70px',
    ...inputTextAreaStyle,
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        ...(containerStyles ? containerStyles : {})
      }}
    >
      {title && (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '12px',
            color: '#091E42',
          }}
        >
          {title}
        </span>
      )}
      <Textarea
        style={styleContainer}
        value={value}
        maxRows={maxRows}
        onChange={(e) => {
          onChange(e);
        }}
        placeholder={placeholder}
      />
    </div>
  );
};