import _ from 'lodash';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Switch } from 'react-native-paper';

interface PreferenceSelectionCardProps {
  iconName: string;
  paymentType: string;
  isSelected: boolean;
  onChange: (type: string, selected: boolean) => void;
  text: string;
}

export const PreferenceSelectionCard: React.FC<
  PreferenceSelectionCardProps
> = ({ iconName, paymentType, isSelected, onChange, text }) => {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <img
          src={iconName}
          height={20}
          width={20}
          style={{ marginRight: 15 }}
        />

        <Text style={styles.paymentType}>{paymentType}</Text>
        <Switch
          value={isSelected}
          onValueChange={() => onChange(paymentType, !isSelected)}
          style={styles.switch}
        />
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#21222B',
    width: '19%',
    height: '100%',
    borderRadius: 8,
    marginRight: '1%',
    paddingHorizontal: 15,
    paddingBottom: 15,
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
    paddingTop: 20,
    paddingBottom: 22,
  },
});
