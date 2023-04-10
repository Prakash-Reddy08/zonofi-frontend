import React from 'react';
import { View, Text } from 'react-native';
import { SVGS } from '../../assets';
import { DashboardColors } from '../../colors';

interface DateSelectionOptionProps {
  label: string;
  selectedId: string;
}

const DateSelectionOption: React.FC<DateSelectionOptionProps> = ({
  label,
  selectedId,
}) => {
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
          color: DashboardColors.zonoWhite,
        }}
      >
        {label}
      </Text>
      {selectedId === label ? (
        <View
          style={{
            backgroundColor: DashboardColors.zonoWhite,
            borderRadius: 100,
          }}
        >
          <img src={SVGS.CheckCircleIcon} alt="" />
        </View>
      ) : (
        <img src={SVGS.CircleIcon} alt="" />
      )}
    </View>
  );
};

export default DateSelectionOption;
