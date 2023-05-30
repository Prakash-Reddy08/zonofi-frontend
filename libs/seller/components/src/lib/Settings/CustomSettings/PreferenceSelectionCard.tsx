import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Switch } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';

interface PreferenceSelectionCardProps {
  icon: JSX.Element;
  paymentType: string;
  isSelected: boolean;
  onChange: (type: string, selected: boolean) => void;
  text: string;
}

export const PreferenceSelectionCard: React.FC<
  PreferenceSelectionCardProps
> = ({ icon, paymentType, isSelected, onChange, text }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.enableEdit
            ? '#21222B'
            : theme.linearGradient.secondary,
        },
      ]}
    >
      <View style={styles.subContainer}>
        <View style={{ marginRight: 11 }}>
         {icon}
        </View>
        <Text style={[styles.paymentType, { color: theme.text.primary, width: 'auto' }]}>
          {paymentType}
        </Text>
        <Switch
          value={isSelected}
          onValueChange={() => onChange(paymentType, !isSelected)}
          style={styles.switch}
        />
      </View>
      <Text style={[styles.text, { color:  theme.input.label }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#21222B',
    width: '19%',
    height: '100%',
    borderRadius: 8,
    marginRight: '1%',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  switch: { marginLeft: 15, marginTop: 4 },
  text: {
    color: '#9295A5',
    fontFamily: 'Fira Sans, Regular',
    fontSize: 14,
    textAlign: 'left',
  },
  paymentType: {
    fontSize: 19,
    fontFamily: 'Fira Sans, Regular',
    color: '#FFFFFF',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 14,
  },
});
