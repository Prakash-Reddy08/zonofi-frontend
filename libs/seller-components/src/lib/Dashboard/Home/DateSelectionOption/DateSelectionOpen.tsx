import React from 'react';
import { View, Text } from 'react-native';
import circleIcon from '../../../../Assets/circleIcon.svg';
import checkCircleIcon from '../../../../Assets/checkCircleIcon.svg';
import { Colors } from '../../colors';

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
      }}>
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 14,
          color: Colors.zonoWhite,
        }}>
        {label}
      </Text>
      {selectedId === label ? (
        <View style={{ backgroundColor: Colors.zonoWhite, borderRadius: 100 }}>
          <img src={checkCircleIcon} />
        </View>
      ) : (
        <img src={circleIcon} />
      )}
    </View>
  );
};

export default DateSelectionOption;
