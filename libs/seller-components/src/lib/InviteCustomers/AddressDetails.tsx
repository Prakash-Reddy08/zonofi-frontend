import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from './index.styles';
import SelectDropDown from './selectDropDown';

export default (props) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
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
        <Text style={[Styles.number, fonts.semiBold]}>4</Text>
        <Text style={[fonts.reglar, Styles.label]}>Address Details</Text>
      </View>
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
        ]}
        title="Address Line 1"
        value={addressLine1}
        onChangeText={(v) => onChangeText(v, setAddressLine1)}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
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
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
        ]}
        title="City"
        value={city}
        onChangeText={(v) => onChangeText(v, setCity)}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
        ]}
        title="PinCode"
        value={pincode}
        onChangeText={(v) => onChangeText(v, setPincode)}
      />
    </View>
  );
};
