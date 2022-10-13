import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Switch } from 'react-native-paper';

interface PreferenceSelectionCardProps {
  iconName: string;
  paymentType: string;
  isSwitchOn: boolean;
  setIsSwitchOn: (state: boolean) => void;
  disable?: boolean;
}

export const PreferenceSelectionCard: React.FC<
  PreferenceSelectionCardProps
> = ({ iconName, paymentType, isSwitchOn, setIsSwitchOn, disable }) => {
  const onToggleSwitch = () => {
    disable ? setIsSwitchOn(true) : setIsSwitchOn(!isSwitchOn);
  };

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
          value={isSwitchOn}
          onValueChange={onToggleSwitch}
          style={styles.switch}
          // disabled={disable}
        />
      </View>
      <Text style={styles.text}>
        a fixed amount of 0 & 0% of total trasaction amount will be levied as
        transation charge
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#21222B',
    width: '20%',
    height: '100%',
    borderRadius: 8,
    marginRight: '1%',
    justifyContent: 'space-between',
    paddingBottom: 20,
    paddingHorizontal: 15,
  },
  switch: { marginLeft: 15, marginTop: 4 },
  text: {
    color: '#9295A5',
    fontFamily: 'Fira Sans, Regular',
    fontSize: 14,
  },
  paymentType: {
    fontSize: 19,
    fontFamily: 'Fira Sans, Regular',
    color: '#FFFFFF',
  },
  subContainer: {
    flexDirection: 'row',
    paddingTop: 20,
  },
});
