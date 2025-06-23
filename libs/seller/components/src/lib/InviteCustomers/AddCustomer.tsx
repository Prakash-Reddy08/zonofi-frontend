import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from './index.styles';
import { ThemeContext, fontConfig } from '@zonofi/shared';

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { firmName, setFirmName } = props;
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
          1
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
          Get started by entering your customer’s company or trade name
        </Text>
      </View>
      <FloatingTextInput
        // attrName="lastName"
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
        title="* Enter Company or trade name"
        value={firmName}
        onChangeText={setFirmName}
      />
    </View>
  );
};
