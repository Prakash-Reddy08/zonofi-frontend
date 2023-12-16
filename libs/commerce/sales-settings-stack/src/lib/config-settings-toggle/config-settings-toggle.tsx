import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Switch } from 'react-native-paper';

interface ConfigSettingsToggleProps {
  heading: string;
  description: string;
  toggleSwitch: (val: string) => void;
  selected: boolean;
}

export const ConfigSettingsToggle: React.FC<ConfigSettingsToggleProps> = ({
  heading,
  description,
  toggleSwitch,
  selected,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={[
        styles.settingsContainer,
        {
          backgroundColor: theme.enableEdit
            ? colors.darkGunmetal.primary
            : '#F4F9FB',
        },
      ]}
    >
      <View style={{ flexDirection: 'column', width: '80%' }}>
        <Text
          style={[
            styles.moduleText,
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
              marginBottom: 5,
            },
          ]}
        >
          {heading}
        </Text>
        <Text
          style={[
            styles.moduleText,
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
              marginLeft: 5,
            },
          ]}
        >
          {description}
        </Text>
      </View>
      <Switch
        value={selected}
        onValueChange={() => toggleSwitch(!selected ? '1' : '2')}
        style={[
          styles.switch,
          {
            backgroundColor: selected ? '#4481B4' : '#808285',
          },
        ]}
        color="#fff"
        trackColor={{ false: '#808285', true: '#4481B4' }}
        thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
      />
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  settingsContainer: {
    height: 'auto',
    marginTop: 10,
    width: '100%',
    borderRadius: 6,
    padding: 10,
    elevation: 4,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    borderWidth: 0.6,
    borderColor: '#00000029',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moduleText: {
    fontSize: 16,
  },
  switch: { height: 24, borderRadius: 14 },
});
