import React, {Component} from 'react';
import {Text, View} from 'react-native';
import OtpInput from 'react-otp-input';

const OTPInput = (props) => {
  const {value, setValue} = props;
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
        focusStyle={{borderColor: '#eb7554'}}
      />
    </View>
  );
};

export default OTPInput;
