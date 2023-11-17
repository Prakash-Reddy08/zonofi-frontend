import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from '../Home/DateFilter/DateSelectionOption';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';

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
      {ReportsDateSelectionOptionsArray.map((value) => {
        return (
          <TouchableOpacity
            onPress={() => {
              getSelectedId(value.label);
            }}
            style={{ marginTop: 16, marginLeft: 2 }}
          >
            <DateSelectionOption label={value.label} selectedId={selectedId} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default DaySelectionOptionGroup;
