import React, { useContext } from 'react';
import { Text, ScrollView } from 'react-native';
import { Colors } from '../../colors';
import DaySelectionOptionGroup from '../DaySelectionOptionGroup/DaySelectionOptionGroup';
import { ThemeContext } from '@zonofi/shared';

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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <ScrollView
      style={{
        flex: 1,
        flexDirection: 'column',
        width: '11vw',
        backgroundColor: theme.datepicker.background,
        padding: 12,
        borderRadius: 10,
      }}
    >
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: theme.datepicker.text,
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
