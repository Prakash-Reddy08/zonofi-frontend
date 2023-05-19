import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Colors } from '../../colors';
import DaySelectionOptionGroup from '../day-selection-option-group/day-selection-option-group';

interface DayFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
}

export const DayFilterPickerModal: React.FC<DayFilterPickerModalProps> = ({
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
      <DaySelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </ScrollView>
  );
};

export default DayFilterPickerModal;
