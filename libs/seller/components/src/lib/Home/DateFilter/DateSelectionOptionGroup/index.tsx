import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from '../DateSelectionOption/index';
import { DateSelectionOptionsArray } from '../../helpers';

interface DateSelectionOptionGroupProps {
  getSelectedId: (selectedId: string) => void;
  selectedId: string;
  showDropdown: boolean;
  setShowDropdown: (state: boolean) => void;
}

const DateSelectionOptionGroup: React.FC<DateSelectionOptionGroupProps> = ({
  getSelectedId,
  selectedId,
  showDropdown,
  setShowDropdown,
}) => {
  return (
    <>
      {!showDropdown && (
        <View style={{ flexDirection: 'column' }}>
          {DateSelectionOptionsArray.map((value) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  getSelectedId(value.label);
                  setShowDropdown(!showDropdown);
                }}
                style={{ paddingTop: 16 }}
              >
                <DateSelectionOption
                  label={value.label}
                  selectedId={selectedId}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </>
  );
};

export default DateSelectionOptionGroup;
