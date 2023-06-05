import React, { useEffect, useContext } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Styles } from './index.styles';
import { FloatingTextInput } from '../FloatingTextInput';
import { isWeb } from '@zonofi/seller-helpers';
import { ThemeContext, fontConfig } from '@zonofi/shared';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const {
    gstNumber,
    setGstNumber,
    distributorCode,
    setDistributorCode,
    setHeaderTitle,
  } = props;

  useEffect(() => {
    setHeaderTitle('Firm Details');
  });

  return (
    <View style={styles.container}>
      <View style={Styles.labelView}>
        <Text
          style={[
            Styles.number,
            fonts.semiBold,
            {
              color: theme.enableEdit ? 'rgb(52, 52, 60)' : theme.input.label,
              marginRight: 10
            },
          ]}
        >
          3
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
          Provide the business details of the customer’s company or trade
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
        title="Enter GST No"
        value={gstNumber}
        onChangeText={setGstNumber}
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
        title="Enter Customer Code"
        value={distributorCode}
        onChangeText={setDistributorCode}
      />
      {/* <Pressable
        style={styles.dropDownContainer}
        onPress={() => setShowDropdown(!showDropdown)}>
        <Text style={[styles.dropDownTextInputStyle, fonts.regular]}>
          {zone === '' ? 'Select cluster/grouping' : zone}
        </Text>
        <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
      </Pressable> */}
      {/* {showDropdown && (
        <View
          style={{
            marginTop: -5,
            borderBottomLeftRadius: 6,
            borderBottomRightRadius: 6,
            backgroundColor: '#34353e',
            paddingTop: 10,
          }}>
          {dataList.map((list, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dropDownListStyle,
                  {backgroundColor: zone === list ? '#4a4c58' : '#34353e'},
                ]}
                onPress={() => {
                  setShowDropdown(false);
                  onSelectCluster(list);
                }}>
                <Text
                  style={[
                    fonts.regular,
                    styles.textStyle,
                    {color: colors.white},
                  ]}>
                  {list}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )} */}
      {/* <TextInput
        mode='outlined'
        label='Select territory'
        value={territory}
        onChangeText={setTerritory}
        selectionColor={selectionColor}
        style={styles.textInput}
      />
      <TextInput
        mode='outlined'
        label='Select zone'
        value={zone}
        onChangeText={setZone}
        selectionColor={selectionColor}
        style={styles.textInput}
      />
      <TextInput
        mode='outlined'
        label='Select region'
        value={region}
        onChangeText={setRegion}
        selectionColor={selectionColor}
        style={styles.textInput}
      /> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginTop: '-10rem',
  },
  dropDownContainer: {
    height: '65rem',
    borderRadius: '6rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
    marginTop: '6rem',
  },
  dropDownTextInputStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
  },
  dropDownListStyle: {
    // height: '48rem',
    borderRadius: '6rem',
    paddingLeft: '15rem',
    paddingVertical: '20rem',
    justifyContent: 'center',
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
});
