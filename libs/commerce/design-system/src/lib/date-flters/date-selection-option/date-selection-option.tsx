import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { SVGS } from '../../assets';
import { DashboardColors } from '../../colors';
import { ThemeContext } from '@zonofi/shared';

interface DateSelectionOptionProps {
  label: string;
  selectedId: string;
}

const DateSelectionOption: React.FC<DateSelectionOptionProps> = ({
  label,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
      }}
    >
      {selectedId === label ? (
        <SVGS.CheckCircleIconPrimary height="16" width="16" />
      ) : (
        <SVGS.CircleIconPrimary height="16" width="16" />
      )}
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 14,
          color: theme.text.primary,
          marginLeft: 10,
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default DateSelectionOption;
