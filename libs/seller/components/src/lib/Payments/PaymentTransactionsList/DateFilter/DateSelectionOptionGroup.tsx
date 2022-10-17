import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from './DateSelectionOpen';
import { PaymentDateSelectionOptionsArray } from '../../helpers';

interface DateSelectionOptionGroupProps {
  getSelectedId: (selectedId: string) => void;
  selectedId: string;
}

const DateSelectionOptionGroup: React.FC<DateSelectionOptionGroupProps> = ({
  getSelectedId,
  selectedId,
}) => {
  return (
    <View style={{ flexDirection: 'column' }}>
      {PaymentDateSelectionOptionsArray.map((value) => {
        return (
          <TouchableOpacity
            onPress={() => {
              getSelectedId(value.label);
              console.log('h');
            }}
            style={{ marginTop: 16 }}
          >
            <DateSelectionOption label={value.label} selectedId={selectedId} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default DateSelectionOptionGroup;
