import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';
import {colors, ZInput }from '@zonofi/design-system'
import { InputKeyboardType, onlyDigits } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface ZlabelInputProps {
  actionText: string;
  labelText: string;
}

export const ZlabelInput: React.FC<ZlabelInputProps> = ({
  actionText,
  labelText,
}) => {

  const [labelInput, setLabelInput] = useState('+91')
  return (
    <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
      <Text style={{ color: 'black' }}>{labelText}</Text>
      <View
        style={{
          flexDirection: 'row',
          // alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 17,
          paddingVertical: 11,
          width: '100%',
          borderRadius: 10,
          borderStyle: 'solid',
          borderColor: colors.tertiaryInputBorderColor.color,
          borderWidth: 1,
          marginTop: 3
        }}
      >
        <View style={{width: '80%'}}>
        <ZInput 
        initialValue={labelInput}
        placeholder=''
        // mask={{
        //   mask: '9999-999-999'
        // }}
        borderless={true}
        onChangeText={(text: string) => {
          text = text.split('+91').join('')
          setLabelInput(`+91${text}`)
        }}
        validationRules={[onlyDigits]}
        keyboardType={InputKeyboardType.PHONE}
        />
    </View>
        
        <Text style={{ color: 'black',alignSelf:'center' }}>{actionText}</Text>
        
      </View>
    </View>
  );
};

export default ZlabelInput;
