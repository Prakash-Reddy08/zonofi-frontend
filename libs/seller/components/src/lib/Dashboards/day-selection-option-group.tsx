import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from '../Home/DateFilter/DateSelectionOption';
import { DateFilterOption } from '@zonofi/commerce-design-system';

interface DaySelectionOptionGroupProps {
  getSelectedId: (selectedId: string) => void;
  selectedId: string;
}

const DaySelectionOptionGroup: React.FC<DaySelectionOptionGroupProps> = ({
  getSelectedId,
  selectedId,
}) => {
  const DateSelectionOptionsArray = [
    {
      label: DateFilterOption.Select_Date,
      dateTime: {
        startDate: null,
        endDate: null,
      },
    },
  ];
  return (
    <View style={{ flexDirection: 'column' }}>
      {DateSelectionOptionsArray.map((value) => {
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
