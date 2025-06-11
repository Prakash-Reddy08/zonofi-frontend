import React, { useState, useContext } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from './index.styles';
import SelectDropDown from './selectDropDown';
import { ThemeContext, fontConfig } from '@zonofi/shared';

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const {
    addressLine1,
    setAddressLine1,
    addressLine2,
    setAddressLine2,
    state,
    setState,
    country,
    setCountry,
    pincode,
    setPincode,
    statesData,
    countriesData,
    city,
    setCity,
  } = props;
  const [showState, setShowState] = useState(false);
  const [showCountry, setShowCountry] = useState(false);

  const onChangeText = (v, callBack) => {
    callBack(v);
    setShowState(false);
    setShowCountry(false);
  };

  return (
    <View>
      <View style={Styles.labelView}>
        <Text
          style={[
            Styles.number,
            fonts.semiBold,
            {
              color: theme.enableEdit ? 'rgb(52, 52, 60)' : theme.input.label,
              marginRight: 10,
            },
          ]}
        >
          4
        </Text>
        <Text
          style={[
            fonts.reglar,
            Styles.label,
            {
              color: theme.input.label,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          Address Details
        </Text>
      </View>
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="Address Line 1"
        value={addressLine1}
        onChangeText={(v) => onChangeText(v, setAddressLine1)}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="Address Line 2"
        value={addressLine2}
        onChangeText={(v) => onChangeText(v, setAddressLine2)}
      />

      <SelectDropDown
        data={countriesData}
        title="Country"
        showDropdown={showCountry}
        setShowDropdown={setShowCountry}
        selectedValue={country}
        changeSelected={(v) => onChangeText(v, setCountry)}
        onOpen={() => {
          setShowState(false);
        }}
      />
      <SelectDropDown
        data={statesData}
        title="State"
        showDropdown={showState}
        setShowDropdown={setShowState}
        selectedValue={state}
        changeSelected={(v) => onChangeText(v, setState)}
        onOpen={() => {
          setShowCountry(false);
        }}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="City"
        value={city}
        onChangeText={(v) => onChangeText(v, setCity)}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="PinCode"
        value={pincode}
        onChangeText={(v) => onChangeText(v, setPincode)}
      />
    </View>
  );
};
