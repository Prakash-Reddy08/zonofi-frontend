import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Colors } from '../../colors';
import DaySelectionOptionGroup from '../DaySelectionOptionGroup/DaySelectionOptionGroup';

interface DayFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  isDateRangeRequired?: boolean;
}

const DayFilterPickerModal: React.FC<DayFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
  isDateRangeRequired,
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
        isDateRangeRequired={isDateRangeRequired}
      />
    </ScrollView>
  );
};

export default DayFilterPickerModal;
