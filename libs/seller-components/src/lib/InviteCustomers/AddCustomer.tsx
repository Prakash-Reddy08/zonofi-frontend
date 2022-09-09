import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from './index.styles';

export default (props) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
  const { firmName, setFirmName } = props;

  return (
    <View>
      <View style={Styles.labelView}>
        <Text style={[Styles.number, fonts.semiBold]}>1</Text>
        <Text style={[fonts.reglar, Styles.label]}>
          Get started by entering your customer’s company or trade name
        </Text>
      </View>
      <FloatingTextInput
        // attrName="lastName"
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
        title="* Enter Company or trade name"
        value={firmName}
        onChangeText={setFirmName}
      />
    </View>
  );
};
