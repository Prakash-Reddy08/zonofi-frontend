import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { SVGS } from '../../../Assets';
import { Colors } from '../../colors';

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
          // color: Colors.zonoWhite,
          color: theme.text.primary,
        }}
      >
        {label}
      </Text>
      {selectedId === label ? (
        <View style={{ backgroundColor: Colors.zonoWhite, borderRadius: 100 }}>
          <img src={SVGS.CheckCircleIconSVG} />
        </View>
      ) : (
        <img src={SVGS.CircleIcon} />
      )}
    </View>
  );
};

export default DateSelectionOption;
