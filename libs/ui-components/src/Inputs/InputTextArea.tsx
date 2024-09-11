import React, { useContext } from 'react';
import { styled } from '@mui/material';
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import { ThemeContext } from '@zonofi/shared';

interface InputTextAreaProps {
  placeholder?: string;
  inputTextAreaStyle?: React.CSSProperties;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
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

const InputTextArea = (props: InputTextAreaProps) => {
  const { onChange, inputTextAreaStyle, placeholder } = props;
  const { theme } = useContext(ThemeContext);

  const styleContainer = {
    ...theme.fontConfig.regular,
    height: '70px',
    ...inputTextAreaStyle,
  };

  return (
    <Textarea
      style={styleContainer}
      maxRows={8}
      onChange={(e) => {
        onChange(e);
      }}
      placeholder={placeholder}
    />
  );
};

export default InputTextArea;
