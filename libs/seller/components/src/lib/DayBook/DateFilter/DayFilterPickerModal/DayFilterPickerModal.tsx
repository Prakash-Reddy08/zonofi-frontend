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
        width: 228,
        backgroundColor: theme.enableEdit
          ? 'rgb(52, 53, 62)'
          : theme.primary,
        padding: 12,
        borderWidth: 1,
        marginLeft: -5,
        borderColor: theme.enableEdit ? 'transperent' : '#C9CCD680',
        borderStyle: 'solid',
        shadowColor: '#0000000A',
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 20,
        borderRadius: 10,
      }}
    >
      {/* <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: theme.datepicker.text,
        }}
      >
        Filters
      </Text> */}
      <DaySelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
        isDateRangeRequired={isDateRangeRequired}
      />
    </ScrollView>
  );
};

export default DayFilterPickerModal;
