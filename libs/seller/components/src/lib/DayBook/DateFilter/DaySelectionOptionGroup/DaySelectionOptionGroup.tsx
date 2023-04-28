import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateSelectionOption from '../DateSelectionOption/DateSelectionOpen';
import {
  DateRangeSelectionOptionsArray,
  DateSelctionOptionArray,
} from '../../helpers/helpers';
import { isUndefined } from 'lodash';

interface DaySelectionOptionGroupProps {
  getSelectedId: (selectedId: string) => void;
  selectedId: string;
  isDateRangeRequired?: boolean;
}

const DaySelectionOptionGroup: React.FC<DaySelectionOptionGroupProps> = ({
  getSelectedId,
  selectedId,
  isDateRangeRequired,
}) => {
  return (
    <View style={{ flexDirection: 'column' }}>
      {!isUndefined(isDateRangeRequired) && isDateRangeRequired
        ? DateSelctionOptionArray.map((value) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  getSelectedId(value.label);
                }}
                style={{ marginTop: 16 }}
              >
                <DateSelectionOption
                  label={value.label}
                  selectedId={selectedId}
                />
              </TouchableOpacity>
            );
          })
        : DateRangeSelectionOptionsArray.map((value) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  getSelectedId(value.label);
                }}
                style={{ marginTop: 16 }}
              >
                <DateSelectionOption
                  label={value.label}
                  selectedId={selectedId}
                />
              </TouchableOpacity>
            );
          })}
    </View>
  );
};

export default DaySelectionOptionGroup;
