import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../colors';
import DateSelectionOptionGroup from '../DateSelectionOptionGroup/DateSelectionOptionGroup';
import { STRINGS } from '../strings';

interface DateFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
}

const DateFilterPickerModal: React.FC<DateFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
}) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        width: 203,
        backgroundColor: Colors.zonoMidnightSkyBackground,
        padding: 12,
        borderRadius: 10,
      }}>
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: Colors.zonoDarkGrey,
        }}>
        {STRINGS.FILTERS}
      </Text>
      <DateSelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </View>
  );
};

export default DateFilterPickerModal;
