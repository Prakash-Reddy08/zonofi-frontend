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
          borderBottomColor: theme.enableEdit ? theme.input.border : '#DFE0E0',
        },
      ]}
    >
      {icon}
      <Text
        style={[
          styles.paymentType,
          { color: theme.text.primary },
        ]}
      >
        {paymentType}
      </Text>

      <Text
        style={[
          styles.text,
          { color: theme.enableEdit ? theme.input.label : '#808285' },
        ]}
      >
        {text}
      </Text>
      <Switch
        value={isSelected}
        onValueChange={() => onChange(paymentType, !isSelected)}
        style={[
          styles.switch,
          { backgroundColor: isSelected ? '#4481B4' : '#808285' },
        ]}
        color="#fff"
        trackColor={{ false: '#808285', true: '#4481B4' }}
        thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#21222B',
    width: '100%',
    height: 92.6,
    borderRadius: 2,
    borderBottomColor: '#DFE0E0',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  switch: { height: 24, borderRadius: 14 },
  text: {
    color: '#9295A5',
    fontFamily: 'Fira Sans, Regular',
    fontSize: 14,
    textAlign: 'left',
    width: '65%',
  },
  paymentType: {
    fontSize: 16,
    fontFamily: 'Fira Sans, Regular',
    color: '#FFFFFF',
    width: 100,
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
