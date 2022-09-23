import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Colors } from '../../colors';
import DateSelectionOptionGroup from '../DateSelectionOptionGroup/DateSelectionOptionGroup';

interface DateFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
}

const DateFilterPickerModal: React.FC<DateFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
}) => {
  return (
    <ScrollView
      style={{
        flex: 1,
        flexDirection: 'column',
        width: '11vw',
        backgroundColor: Colors.zonoMidnightSkyBackground,
        padding: 12,
        borderRadius: 10,
      }}
    >
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: Colors.zonoDarkGrey,
        }}
      >
        Filters
      </Text>
      <DateSelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </ScrollView>
  );
};

export default DateFilterPickerModal;
