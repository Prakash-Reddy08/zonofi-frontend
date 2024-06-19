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
    <div
      style={{
        ...styles['settingsContainer'],
          backgroundColor: theme.enableEdit
          ? 'trsnsparent'
          : theme?.menu?.background,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: '80%' }}>
        <p
          style={{
            ...styles['moduleText'],
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
              marginBottom: 0,
          }}
        >
          {heading}
        </p>
        <p
          style={{
            ...styles['moduleText'],
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
              marginLeft: 5,
          }}
        >
          {description}
        </p>
      </div>
      <Switch
        value={selected}
        onValueChange={() => toggleSwitch(!selected ? '1' : '2')}
        style={[
          styles['switch'],
          {
            backgroundColor: selected ? '#4481B4' : '#808285',
          },
        ]}
        color="#fff"
        trackColor={{ false: '#808285', true: '#4481B4' }}
        thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
      />
    </div>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import { padding } from '@mui/system';

const styles = EStyleSheet.create({
  settingsContainer: {
    marginTop: 10,
    marginBottom: 10,
    width: '93%',
    height: 'auto',
    marginLeft: 10,
    borderRadius: 6,
    paddingLeft: 10,
    paddingRight: 10,
    boxShadow: '0px 0px 3px 0.5px #00000029',
    borderWidth: 0.6,
    borderStyle: 'solid',
    borderColor: '#00000029',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moduleText: {
    fontSize: 16,
  },
  switch: { height: 24, borderRadius: 14 },
});
