import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { Switch } from 'react-native-paper';

interface PreferenceSelectionCardProps {
  iconName: string;
  //   iconType: IconType;
  paymentType: string;
}

export const PreferenceSelectionCard: React.FC<
  PreferenceSelectionCardProps
> = ({ iconName, paymentType }) => {
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
  return (
    <View
      style={{
        backgroundColor: '#21222B',
        width: '25%',
        height: '100%',
        borderRadius: 8,
        marginRight: '1%',
        justifyContent: 'space-between',
        paddingBottom: 20,
        paddingHorizontal: 15,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          //   justifyContent: 'space-between',
          paddingTop: 20,
        }}
      >
        {/* <Icon name={iconName} type={iconType} /> */}
        <img
          src={iconName}
          height={20}
          width={20}
          style={{ marginRight: 15 }}
        />

        <Text
          style={{
            fontSize: 19,
            fontFamily: 'Fira Sans, Regular',
            color: '#FFFFFF',
          }}
        >
          {paymentType}
        </Text>
        <Switch
          value={isSwitchOn}
          onValueChange={onToggleSwitch}
          style={{ marginLeft: 15, marginTop: 4 }}
        />
      </View>
      <Text
        style={{
          color: '#9295A5',
          fontFamily: 'Fira Sans, Regular',
          fontSize: 14,
          width: '70%',
        }}
      >
        a fixed amount of 0 & 0% of total trasaction amount will be levied as
        transation charge
      </Text>
    </View>
  );
};
