import React from 'react';
import { View } from 'react-native';
import OtpInput, { AllowedInputTypes } from 'react-otp-input';

const OTPInput = (props) => {
  const { value, setValue } = props;
  return (
    <View>
      <OtpInput
        value={value}
        onChange={setValue}
        shouldAutoFocus={true}
        numInputs={4}
        inputStyle={{
          width: '60px',
          height: '60px',
          backgroundColor: 'transparent',
          marginRight: '10px',
          borderRadius: '6px',
          marginTop: '15px',
          marginBottom: '15px',
          borderColor: '#3e454a',
          fontSize: '28px',
          color: '#fff',
        }}
        renderInput={function (
          inputProps: Required<
            Pick<
              React.InputHTMLAttributes<HTMLInputElement>,
              | 'style'
              | 'value'
              | 'onChange'
              | 'aria-label'
              | 'onFocus'
              | 'onBlur'
              | 'onKeyDown'
              | 'onPaste'
              | 'autoComplete'
              | 'inputMode'
              | 'onInput'
            > & {
              ref: (instance: HTMLInputElement) => void;
              placeholder: string;
              className: string;
              type: AllowedInputTypes;
            }
          >,
          index: number
        ): React.ReactNode {
          throw new Error('Function not implemented.');
        }} // focusStyle={{ borderColor: '#eb7554' }}
      />
    </View>
  );
};

export default OTPInput;
