import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { SVGS } from '../../../Assets';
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
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 14,
          color: theme.text.primary,
        }}
      >
        {label}
      </Text>
      {selectedId === label ? (
        <View
          style={{
            backgroundColor: theme.text.primary,
            borderRadius: 100,
          }}
        >
          <img src={SVGS.CheckCircleIconSVG} />
        </View>
      ) : (
        <img src={SVGS.CircleIconSVG} />
      )}
    </View>
  );
};

export default DateSelectionOption;
