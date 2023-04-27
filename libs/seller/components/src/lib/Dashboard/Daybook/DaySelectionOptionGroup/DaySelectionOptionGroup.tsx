import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from '../DateSelectionOption/DateSelectionOpen';
import { DateRangeSelectionOptionsArray } from '../../../DayBook/helpers/helpers';

interface DaySelectionOptionGroupProps {
  getSelectedId: (selectedId: string) => void;
  selectedId: string;
}

const DaySelectionOptionGroup: React.FC<DaySelectionOptionGroupProps> = ({
  getSelectedId,
  selectedId,
}) => {
  return (
    <View style={{ flexDirection: 'column' }}>
      {DateRangeSelectionOptionsArray.map((value) => {
        return (
          <TouchableOpacity
            onPress={() => {
              getSelectedId(value.label);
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

export default DaySelectionOptionGroup;
